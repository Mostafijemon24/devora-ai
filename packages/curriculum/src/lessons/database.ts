import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'database';

/**
 * Level 21 — Database (skill: database).
 *
 * Prerequisites: Levels 20 (Backend). Covers what a database is and why,
 * relational modeling (tables + relationships), constraints/data integrity,
 * querying with SQL, indexes and query performance, transactions (ACID),
 * schema migrations, and tenant isolation (scoping every query by owner).
 *
 * Accuracy notes: SQL examples target PostgreSQL. Where an ORM is shown, it is
 * Prisma (this project uses Prisma 5.22 + PostgreSQL, with Json columns for
 * localized {bn,en} text), labelled as Prisma. Concepts (ACID, indexes,
 * migrations) are standard relational-database theory.
 *
 * Natural Bangla; technical terms (database, table, row, column, primary key,
 * foreign key, constraint, index, transaction, ACID, migration, tenant) stay in
 * English.
 */
export const databaseLessons: Lesson[] = [
  {
    id: 'db.whatis',
    moduleId: MODULE,
    slug: 'what-a-database-is-and-why',
    title: { bn: 'Database কী এবং কেন', en: 'What a Database Is and Why' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'database হলো একটি সিস্টেম যা ডেটা স্থায়ীভাবে (persistently) সংরক্ষণ করে, দ্রুত খোঁজা/আপডেট করতে দেয়, এবং একসঙ্গে বহু user নিরাপদে (concurrency) কাজ করতে দেয়। relational database ডেটাকে table-এ (সারি ও কলাম) রাখে এবং ডেটার মধ্যে সম্পর্ক ও নিয়ম (constraint) জোরদার করে।',
        en: 'A database is a system that stores data persistently, lets you search/update it quickly, and lets many users work safely at once (concurrency). A relational database keeps data in tables (rows and columns) and enforces relationships and rules (constraints) between the data.',
      },
      motivation: {
        bn: 'সার্ভার রিস্টার্ট হলে in-memory ডেটা হারিয়ে যায়; ফাইলে রাখলে একসঙ্গে বহু user, খোঁজা ও integrity সামলানো কঠিন। database এই সব সমস্যা পেশাদারভাবে সমাধান করে — তাই backend-এর আসল, স্থায়ী সত্য এখানে থাকে। (এই নীতি: configured production database থেকে নীরবে in-memory-তে fall back করা যাবে না।)',
        en: 'In-memory data is lost when the server restarts; storing in files makes concurrency, searching and integrity hard. A database solves all this professionally — so the backend’s real, durable truth lives here. (Principle: never silently fall back from a configured production database to in-memory persistence.)',
      },
      analogy: {
        bn: 'database হলো একটি সুসংগঠিত লাইব্রেরি: বই (row) তাকগুলোতে (table) সাজানো, একটি ক্যাটালগ (index) দিয়ে দ্রুত খুঁজে পাওয়া যায়, আর নিয়ম (constraint) নিশ্চিত করে একই বইয়ের দুটি ভিন্ন রেকর্ড থাকবে না। অনেকে একসঙ্গে বই নিতে/ফেরত দিতে পারে।',
        en: 'A database is like a well-organised library: books (rows) are arranged on shelves (tables), a catalogue (index) finds them quickly, and rules (constraints) ensure there are not two conflicting records of the same book. Many people can borrow/return at once.',
      },
      syntax: [
        '-- relational database: table = সারি (row) + কলাম (column)',
        'users',
        '  id    | email            | created_at',
        '  ------+------------------+-----------',
        '  1     | ava@example.com  | 2026-01-01',
        '  2     | bo@example.com   | 2026-01-02',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'production-এ স্থায়ী ডেটাবেজের বদলে নীরবে in-memory/ফাইল fallback ব্যবহার করা। রিস্টার্টে ডেটা হারায়; configured DB fail হলে স্পষ্টভাবে error দিন, নীরবে fallback নয়।',
          en: 'Silently using an in-memory/file fallback instead of a durable database in production. Data is lost on restart; if the configured DB fails, error clearly rather than falling back silently.',
        },
        {
          bn: 'ডেটার integrity সম্পূর্ণভাবে application কোডের ওপর ছেড়ে দেওয়া। database নিজেই constraint দিয়ে নিয়ম জোরদার করতে পারে ও করা উচিত।',
          en: 'Leaving data integrity entirely to application code. The database itself can and should enforce rules with constraints.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'db.whatis.quiz',
  },
  {
    id: 'db.relational',
    moduleId: MODULE,
    slug: 'relational-modeling-and-relationships',
    title: { bn: 'Relational Modeling ও সম্পর্ক', en: 'Relational Modeling and Relationships' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'relational modeling মানে ডেটাকে সম্পর্কিত table-এ ভাগ করা এবং তাদের মধ্যে সম্পর্ক স্থাপন করা: one-to-one, one-to-many (এক user-এর অনেক order), এবং many-to-many (student ↔ course, একটি join/pivot table দিয়ে)। সম্পর্ক তৈরি হয় foreign key দিয়ে — এক table-এর কলাম যা অন্য table-এর primary key-কে নির্দেশ করে।',
        en: 'Relational modeling means splitting data into related tables and establishing relationships between them: one-to-one, one-to-many (one user has many orders), and many-to-many (students ↔ courses, via a join/pivot table). Relationships are made with foreign keys — a column in one table that points to another table’s primary key.',
      },
      motivation: {
        bn: 'সব ডেটা এক বিশাল table-এ রাখলে একই তথ্য বারবার (duplication) জমে, আপডেট অসঙ্গত হয়ে যায়, আর সম্পর্ক বোঝা কঠিন হয়। সঠিক মডেলিং duplication কমায় (normalization), integrity রক্ষা করে, এবং প্রশ্নকে স্পষ্ট ও দক্ষ করে।',
        en: 'Putting all data in one giant table piles up duplicated information, makes updates inconsistent, and makes relationships hard to grasp. Good modeling reduces duplication (normalization), preserves integrity, and makes queries clear and efficient.',
      },
      analogy: {
        bn: 'relational modeling হলো একটি স্কুলের ফাইল ব্যবস্থাপনা: ছাত্রদের তথ্য এক ফোল্ডারে, কোর্স আরেক ফোল্ডারে, আর "কোন ছাত্র কোন কোর্সে" তা একটি আলাদা তালিকায় (join table)। একই ছাত্রের ঠিকানা প্রতিটি কোর্সে আলাদা করে লেখা থাকে না।',
        en: 'Relational modeling is like a school’s filing: students in one folder, courses in another, and "which student is in which course" in a separate list (a join table). A student’s address is not rewritten in every course record.',
      },
      syntax: [
        '-- one-to-many: এক user, অনেক order (orders-এ foreign key)',
        'CREATE TABLE users (',
        '  id    SERIAL PRIMARY KEY,',
        '  email TEXT NOT NULL UNIQUE',
        ');',
        'CREATE TABLE orders (',
        '  id      SERIAL PRIMARY KEY,',
        '  user_id INT NOT NULL REFERENCES users(id), -- foreign key',
        '  total   NUMERIC NOT NULL',
        ');',
      ].join('\n'),
      basicExample: [
        '-- many-to-many: একটি join (pivot) table দিয়ে',
        'CREATE TABLE enrollments (',
        '  student_id INT NOT NULL REFERENCES students(id),',
        '  course_id  INT NOT NULL REFERENCES courses(id),',
        '  PRIMARY KEY (student_id, course_id) -- জোড়া অনন্য',
        ');',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছু এক table-এ রেখে একই তথ্য বারবার duplicate করা। এতে আপডেট অসঙ্গত হয়; সম্পর্কিত ডেটা আলাদা table-এ foreign key দিয়ে যুক্ত করুন।',
          en: 'Keeping everything in one table and duplicating the same information. Updates become inconsistent; split related data into separate tables linked by foreign keys.',
        },
        {
          bn: 'many-to-many সম্পর্ককে join table ছাড়া মডেল করার চেষ্টা (যেমন comma-separated id কলামে)। many-to-many-র জন্য একটি pivot table দরকার।',
          en: 'Trying to model a many-to-many relationship without a join table (e.g. a comma-separated id column). Many-to-many needs a pivot table.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'db.relational.quiz',
  },
  {
    id: 'db.constraints',
    moduleId: MODULE,
    slug: 'constraints-and-data-integrity',
    title: { bn: 'Constraint ও Data Integrity', en: 'Constraints and Data Integrity' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'constraint হলো database-এ জোরদার করা নিয়ম যা অবৈধ ডেটা ঢুকতে দেয় না: PRIMARY KEY (প্রতিটি row অনন্যভাবে শনাক্ত), FOREIGN KEY (সম্পর্কের বৈধতা — অস্তিত্বহীন user-এর order নয়), UNIQUE (ডুপ্লিকেট email নয়), NOT NULL (অবশ্যই মান থাকবে), এবং CHECK (যেমন price ≥ 0)। এগুলো integrity-কে database স্তরেই নিশ্চিত করে।',
        en: 'A constraint is a rule enforced by the database that blocks invalid data: PRIMARY KEY (uniquely identifies each row), FOREIGN KEY (relationship validity — no order for a non-existent user), UNIQUE (no duplicate emails), NOT NULL (a value must exist), and CHECK (e.g. price ≥ 0). These guarantee integrity at the database level itself.',
      },
      motivation: {
        bn: 'শুধু application কোডে নিয়ম রাখলে একটি bug, অন্য একটি script, বা parallel request সহজেই অবৈধ ডেটা ঢুকিয়ে দিতে পারে। database-level constraint শেষ ও নির্ভরযোগ্য প্রতিরক্ষা — তা একটি ভুল code path থাকলেও ডেটাকে সঠিক রাখে।',
        en: 'Keeping rules only in application code lets a single bug, another script, or a parallel request easily insert invalid data. Database-level constraints are the final, reliable line of defence — they keep data correct even if one code path is wrong.',
      },
      analogy: {
        bn: 'constraint হলো কারখানার গুণমান-যাচাই যন্ত্র: যতই মানুষের ভুল হোক, যন্ত্রটি ত্রুটিপূর্ণ পণ্য (অবৈধ row) লাইনের শেষে আটকে দেয়। একটি ভুল হাতে তৈরি হলেও সেটি বেরোতে পারে না।',
        en: 'A constraint is like a factory quality-check machine: no matter the human error, the machine stops a defective product (an invalid row) at the end of the line. Even if one is mishandled, it cannot get out.',
      },
      syntax: [
        'CREATE TABLE products (',
        '  id       SERIAL PRIMARY KEY,          -- অনন্য শনাক্ত',
        '  sku      TEXT NOT NULL UNIQUE,        -- ডুপ্লিকেট নয়, খালি নয়',
        '  owner_id INT  NOT NULL REFERENCES users(id), -- বৈধ সম্পর্ক',
        '  price    NUMERIC NOT NULL CHECK (price >= 0)  -- negative দাম নয়',
        ');',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব validation শুধু application কোডে রেখে database-এ constraint না দেওয়া। code-এ এক ভুল থাকলেই অবৈধ ডেটা ঢুকে যাবে; database-level constraint রাখুন।',
          en: 'Keeping all validation only in application code and adding no database constraints. One bug in code lets invalid data in; add database-level constraints.',
        },
        {
          bn: 'foreign key বাদ দেওয়া, ফলে orphan row (অস্তিত্বহীন parent-এর দিকে নির্দেশ) তৈরি হয়। সম্পর্ক foreign key দিয়ে জোরদার করুন।',
          en: 'Omitting foreign keys, which allows orphan rows (pointing at a non-existent parent). Enforce relationships with foreign keys.',
        },
      ],
    },
    exerciseIds: ['db.constraints.ex1'],
    quizId: 'db.constraints.quiz',
  },
  {
    id: 'db.sql',
    moduleId: MODULE,
    slug: 'querying-with-sql',
    title: { bn: 'SQL দিয়ে Query করা', en: 'Querying with SQL' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'SQL হলো relational database-এর সঙ্গে কথা বলার ভাষা: SELECT (পড়া), INSERT (যোগ), UPDATE (বদল), DELETE (মুছে ফেলা)। WHERE দিয়ে row ফিল্টার করা হয়, JOIN দিয়ে সম্পর্কিত table একত্রে আনা হয়, আর ORDER BY/LIMIT দিয়ে ফলাফল সাজানো/সীমিত করা হয়।',
        en: 'SQL is the language for talking to a relational database: SELECT (read), INSERT (add), UPDATE (change), DELETE (remove). WHERE filters rows, JOIN brings related tables together, and ORDER BY/LIMIT sort/limit the result.',
      },
      motivation: {
        bn: 'UPDATE বা DELETE-এ WHERE ভুলে গেলে পুরো table বদলে/মুছে যেতে পারে — মারাত্মক। আর JOIN-এ শর্ত ভুল হলে ভুল/ডুপ্লিকেট ফলাফল আসে। SQL সঠিকভাবে বুঝলে ডেটা নিরাপদে ও দক্ষভাবে আনা-নেওয়া যায়।',
        en: 'Forgetting WHERE on an UPDATE or DELETE can change/delete the entire table — catastrophic. A wrong JOIN condition yields wrong/duplicate results. Understanding SQL correctly lets you move data safely and efficiently.',
      },
      analogy: {
        bn: 'SQL হলো লাইব্রেরিয়ানকে দেওয়া নির্দেশ: "এই তাকের (table) লাল মলাটের (WHERE) বইগুলো এনে দাও, লেখকের তালিকার (JOIN) সঙ্গে মিলিয়ে, নাম অনুসারে সাজিয়ে (ORDER BY), প্রথম ১০টি (LIMIT)।" নির্দেশ যত স্পষ্ট, ফলাফল তত সঠিক।',
        en: 'SQL is like instructions to a librarian: "bring the red-cover books (WHERE) from this shelf (table), matched with the authors list (JOIN), sorted by title (ORDER BY), the first 10 (LIMIT)." The clearer the instruction, the more correct the result.',
      },
      syntax: [
        '-- এক user-এর সাম্প্রতিক order (JOIN + WHERE + ORDER + LIMIT)',
        'SELECT o.id, o.total, u.email',
        'FROM orders o',
        'JOIN users u ON u.id = o.user_id',
        'WHERE u.id = $1',
        'ORDER BY o.created_at DESC',
        'LIMIT 10;',
      ].join('\n'),
      basicExample: [
        '-- WHERE ছাড়া UPDATE = সর্বনাশ (সব row বদলে যায়)',
        'UPDATE orders SET status = \'shipped\';           -- ❌ সব order!',
        'UPDATE orders SET status = \'shipped\' WHERE id = $1; -- ✅ শুধু একটি',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'UPDATE/DELETE-এ WHERE ভুলে যাওয়া — এতে পুরো table প্রভাবিত হয়। লেখার আগে WHERE নিশ্চিত করুন।',
          en: 'Forgetting WHERE on UPDATE/DELETE — this affects the whole table. Make sure of the WHERE before writing.',
        },
        {
          bn: 'user input সরাসরি SQL string-এ জুড়ে দেওয়া (SQL injection)। সবসময় parameterized query/placeholder ($1) ব্যবহার করুন।',
          en: 'Concatenating user input straight into the SQL string (SQL injection). Always use parameterized queries/placeholders ($1).',
        },
      ],
    },
    exerciseIds: ['db.sql.ex1'],
    quizId: 'db.sql.quiz',
  },
  {
    id: 'db.indexes',
    moduleId: MODULE,
    slug: 'indexes-and-query-performance',
    title: { bn: 'Index ও Query Performance', en: 'Indexes and Query Performance' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'index হলো একটি table-এর এক বা একাধিক কলামের উপর তৈরি একটি বিশেষ ডেটা-কাঠামো, যা ঐ কলাম দিয়ে খোঁজা (WHERE, JOIN, ORDER BY) নাটকীয়ভাবে দ্রুত করে — পুরো table স্ক্যান না করে। কিন্তু index লেখার (INSERT/UPDATE) সময় কিছুটা খরচ বাড়ায় ও জায়গা নেয়, তাই পরিমিতভাবে সঠিক কলামে দিতে হয়।',
        en: 'An index is a special data structure built on one or more columns of a table that makes searching by those columns (WHERE, JOIN, ORDER BY) dramatically faster — avoiding a full table scan. But an index adds some cost on writes (INSERT/UPDATE) and takes space, so add them judiciously on the right columns.',
      },
      motivation: {
        bn: 'index ছাড়া database প্রতিটি query-তে সব row পরীক্ষা (full scan) করে, যা ছোট table-এ ঠিক থাকলেও বড় table-এ ভয়াবহ ধীর। যে কলামে বারবার খোঁজা/join/sort হয় (যেমন foreign key, email) সেখানে index দিলে performance হাজার গুণ ভালো হতে পারে।',
        en: 'Without an index the database checks every row (a full scan) on each query — fine on a small table but terribly slow on a large one. Indexing columns you repeatedly search/join/sort by (such as foreign keys, email) can make performance thousands of times better.',
      },
      analogy: {
        bn: 'index হলো বইয়ের শেষের নির্ঘণ্ট (alphabetical index): কোনো শব্দ খুঁজতে পুরো বই পড়তে হয় না, নির্ঘণ্ট থেকে সরাসরি পৃষ্ঠায় যাওয়া যায়। তবে নির্ঘণ্ট বানাতে ও হালনাগাদ রাখতে কিছু পরিশ্রম লাগে।',
        en: 'An index is like the alphabetical index at the back of a book: to find a word you need not read the whole book, you jump straight to the page via the index. But building and keeping the index up to date takes some effort.',
      },
      syntax: [
        '-- যে কলামে বারবার খোঁজা/join হয়, সেখানে index',
        'CREATE INDEX idx_orders_user_id ON orders (user_id);',
        '',
        '-- মাপুন আগে: কোন query ধীর, index আসলে ব্যবহার হচ্ছে কি না',
        'EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = $1;',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রতিটি কলামে নির্বিচারে index দেওয়া। অতিরিক্ত index লেখা ধীর করে ও জায়গা নষ্ট করে; মেপে শুধু দরকারি কলামে দিন।',
          en: 'Indexing every column indiscriminately. Excess indexes slow writes and waste space; measure and index only the columns that need it.',
        },
        {
          bn: 'মাপার আগেই "index দিলেই দ্রুত হবে" ধরে নেওয়া। আগে EXPLAIN ANALYZE দিয়ে ধীর query ও আসল কারণ চিহ্নিত করুন, তারপর index দিন।',
          en: 'Assuming "an index will make it faster" before measuring. First use EXPLAIN ANALYZE to find the slow query and the real cause, then index.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'db.indexes.quiz',
  },
  {
    id: 'db.transactions',
    moduleId: MODULE,
    slug: 'transactions-and-acid',
    title: { bn: 'Transaction ও ACID', en: 'Transactions and ACID' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'transaction হলো একাধিক database অপারেশনকে একটি অবিভাজ্য একক হিসেবে চালানো: হয় সবগুলো সফল হবে (COMMIT), নয়তো একটিও না (ROLLBACK)। এটি ACID নিশ্চিত করে — Atomicity (সব-অথবা-কিছুই-না), Consistency (নিয়ম বজায়), Isolation (parallel transaction একে অপরকে নষ্ট করে না), Durability (commit হলে স্থায়ী)।',
        en: 'A transaction runs several database operations as one indivisible unit: either all succeed (COMMIT) or none do (ROLLBACK). It guarantees ACID — Atomicity (all-or-nothing), Consistency (rules stay intact), Isolation (parallel transactions do not corrupt each other), Durability (once committed, permanent).',
      },
      motivation: {
        bn: 'অর্থ স্থানান্তরের মতো কাজে দুটি ধাপ থাকে: এক অ্যাকাউন্ট থেকে কমানো, আরেকটিতে যোগ। মাঝপথে crash হলে transaction ছাড়া টাকা "হাওয়া" হয়ে যেতে পারে। transaction নিশ্চিত করে হয় দুটিই ঘটবে, নয়তো কিছুই না — ডেটা কখনো অর্ধেক-সম্পন্ন অবস্থায় থাকবে না।',
        en: 'A task like a money transfer has two steps: subtract from one account, add to another. If it crashes midway, without a transaction the money can "vanish". A transaction ensures either both happen or neither — the data is never left half-done.',
      },
      analogy: {
        bn: 'transaction হলো বিয়ের শপথ: "দুজনেই রাজি" হলে তবেই সম্পন্ন; একজন "না" বললে পুরোটা বাতিল (rollback)। অর্ধেক-বিবাহিত অবস্থা বলে কিছু নেই।',
        en: 'A transaction is like wedding vows: it completes only if "both say yes"; if one says "no" the whole thing is cancelled (rollback). There is no such thing as a half-married state.',
      },
      syntax: [
        '-- দুটি write এক transaction-এ: সব-অথবা-কিছুই-না',
        'BEGIN;',
        '  UPDATE accounts SET balance = balance - 100 WHERE id = $1;',
        '  UPDATE accounts SET balance = balance + 100 WHERE id = $2;',
        'COMMIT;  -- মাঝে সমস্যা হলে ROLLBACK, কোনো টাকা হারাবে না',
      ].join('\n'),
      basicExample: [
        '// Prisma: $transaction দিয়ে একাধিক write একসাথে',
        'await prisma.$transaction([',
        '  prisma.account.update({ where: { id: from }, data: { balance: { decrement: 100 } } }),',
        '  prisma.account.update({ where: { id: to },   data: { balance: { increment: 100 } } }),',
        ']);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'পরস্পর-নির্ভর একাধিক write আলাদা আলাদা চালানো (transaction ছাড়া)। মাঝপথে ব্যর্থ হলে ডেটা অসঙ্গত/অর্ধেক-সম্পন্ন থাকে।',
          en: 'Running multiple interdependent writes separately (without a transaction). If it fails midway the data is left inconsistent/half-done.',
        },
        {
          bn: 'ধরে নেওয়া parallel request একে অপরকে কখনো প্রভাবিত করবে না। isolation ছাড়া race condition-এ ভুল ফল আসতে পারে; গুরুত্বপূর্ণ ক্ষেত্রে transaction ব্যবহার করুন।',
          en: 'Assuming parallel requests never affect each other. Without isolation, race conditions can produce wrong results; use transactions for critical cases.',
        },
      ],
    },
    exerciseIds: ['db.transactions.ex1'],
    quizId: 'db.transactions.quiz',
  },
  {
    id: 'db.migrations',
    moduleId: MODULE,
    slug: 'schema-migrations',
    title: { bn: 'Schema Migration', en: 'Schema Migrations' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'migration হলো database schema-র (table, কলাম, constraint, index) পরিবর্তনকে version-নিয়ন্ত্রিত, পুনরাবৃত্তিযোগ্য ধাপে রাখা। প্রতিটি migration একটি নির্দিষ্ট পরিবর্তন বর্ণনা করে (যেমন "orders-এ status কলাম যোগ") এবং ক্রমানুসারে চালিয়ে যেকোনো পরিবেশের database-কে একই কাঙ্ক্ষিত অবস্থায় আনা যায়।',
        en: 'A migration captures a change to the database schema (tables, columns, constraints, indexes) as a version-controlled, repeatable step. Each migration describes one specific change (e.g. "add a status column to orders") and, run in order, brings a database in any environment to the same desired state.',
      },
      motivation: {
        bn: 'হাতে হাতে production database-এ কলাম যোগ/বদল করা বিপজ্জনক ও অপুনরাবৃত্তিযোগ্য — কে, কবে, কী বদলেছে কেউ জানে না, আর dev/staging/production আলাদা হয়ে যায়। migration পরিবর্তনকে কোডের মতো review, version ও নিরাপদে প্রয়োগ করতে দেয়।',
        en: 'Changing columns by hand on a production database is dangerous and non-repeatable — nobody knows who changed what and when, and dev/staging/production drift apart. Migrations let changes be reviewed, versioned and applied safely like code.',
      },
      analogy: {
        bn: 'migration হলো ভবনের সংস্কারের অনুমোদিত নকশা-পরিবর্তন: প্রতিটি পরিবর্তন লিখিত, ক্রমানুসারে অনুমোদিত ও নথিভুক্ত। কেউ হঠাৎ দেয়াল ভাঙে না; সবাই একই, হালনাগাদ নকশা অনুসরণ করে।',
        en: 'A migration is like an approved blueprint change in a building renovation: each change is written down, approved in order and documented. Nobody knocks down a wall on a whim; everyone follows the same, up-to-date blueprint.',
      },
      syntax: [
        '// Prisma: schema.prisma বদলে migration তৈরি ও প্রয়োগ',
        '// 1) model-এ field যোগ করুন (schema.prisma)',
        'model Order { id Int @id @default(autoincrement())  status String @default("pending") }',
        '',
        '// 2) migration তৈরি (dev)       3) production-এ নিরাপদে প্রয়োগ',
        '// prisma migrate dev            prisma migrate deploy',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'production database-এ হাতে হাতে schema বদলানো, migration ছাড়া। এটি অপুনরাবৃত্তিযোগ্য ও পরিবেশগুলোকে আলাদা করে ফেলে।',
          en: 'Changing the schema by hand on the production database, without migrations. This is non-repeatable and makes environments drift apart.',
        },
        {
          bn: 'ডেটা-হানিকর migration (কলাম মুছে ফেলা/নাম বদল) backup ও সতর্কতা ছাড়া চালানো। destructive পরিবর্তনের আগে ঝুঁকি বুঝুন ও backup রাখুন।',
          en: 'Running a data-destructive migration (dropping/renaming a column) without a backup and care. Understand the risk and keep a backup before destructive changes.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'db.migrations.quiz',
  },
  {
    id: 'db.isolation',
    moduleId: MODULE,
    slug: 'tenant-isolation-and-scoping',
    title: { bn: 'Tenant Isolation ও Scoping', en: 'Tenant Isolation and Scoping' },
    order: 7,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'অনেক user/organization-এর ডেটা একই database-এ থাকলে প্রতিটি query অবশ্যই বর্তমান user/tenant-এর ডেটায় সীমাবদ্ধ (scoped) করতে হয় — সাধারণত একটি owner_id/tenant_id কলাম দিয়ে। শুধু id দিয়ে row আনলে একজন user অন্যের ডেটা (id পাল্টে) দেখে ফেলতে পারে; এটি একটি গুরুতর authorization বাগ (IDOR)।',
        en: 'When many users/organizations share one database, every query must be scoped to the current user/tenant’s data — usually via an owner_id/tenant_id column. Fetching a row by id alone lets one user read another’s data by changing the id; this is a serious authorization bug (IDOR).',
      },
      motivation: {
        bn: 'এটি Level 19-এর authorization-কে ডেটা স্তরে প্রয়োগ করে: "user কি এই resource-এর মালিক?" প্রতিটি query-তে নিশ্চিত করতে হয়। একটিমাত্র unscoped query পুরো অ্যাপে data leak ঘটাতে পারে — তাই এটি নিরাপত্তা-সমালোচনামূলক।',
        en: 'This applies Level 19’s authorization at the data layer: "does the user own this resource?" must be ensured on every query. A single unscoped query can leak data across the whole app — so this is security-critical.',
      },
      analogy: {
        bn: 'tenant isolation হলো একটি apartment ভবন: প্রতিটি ফ্ল্যাটের চাবি শুধু নিজের দরজা খোলে। "দরজা নম্বর ৫" চাইলেই যে কেউ ঢুকতে পারবে না — প্রথমে যাচাই হয় এই চাবি (user) সেই ফ্ল্যাটের (owner) কি না।',
        en: 'Tenant isolation is like an apartment building: each flat’s key opens only its own door. You cannot enter just by asking for "door number 5" — it is first checked whether this key (user) belongs to that flat (owner).',
      },
      syntax: [
        '// ❌ শুধু id দিয়ে — যে কেউ অন্যের order দেখতে পারে (IDOR)',
        'prisma.order.findUnique({ where: { id } });',
        '',
        '// ✅ current user দিয়ে scoped — নিজের order ছাড়া কিছু নয়',
        'prisma.order.findFirst({ where: { id, userId: currentUser.id } });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'শুধু id দিয়ে resource আনা, owner/tenant যাচাই ছাড়া। id অনুমানযোগ্য/পরিবর্তনযোগ্য; প্রতিটি query current user-এ scoped করুন (IDOR এড়ান)।',
          en: 'Fetching a resource by id alone, without checking owner/tenant. The id is guessable/changeable; scope every query to the current user (avoid IDOR).',
        },
        {
          bn: 'tenant scoping-কে শুধু frontend-এ ফিল্টার করা। scoping অবশ্যই server-এর query-তেই হতে হবে, কারণ client বাইপাস করা যায়।',
          en: 'Doing tenant scoping only as a frontend filter. Scoping must be in the server’s query itself, because the client can be bypassed.',
        },
      ],
    },
    exerciseIds: ['db.isolation.ex1'],
    quizId: 'db.isolation.quiz',
  },
];

export const databaseExercises: Exercise[] = [
  {
    id: 'db.constraints.ex1',
    lessonId: 'db.constraints',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই orders table কোনো constraint জোরদার করছে না — user_id অস্তিত্বহীন user-কে নির্দেশ করতে পারে, total খালি বা negative হতে পারে। foreign key, NOT NULL ও CHECK যোগ করে integrity নিশ্চিত করুন।',
      en: 'This orders table enforces no constraints — user_id may point to a non-existent user, and total may be empty or negative. Add a foreign key, NOT NULL and a CHECK to guarantee integrity.',
    },
    starterCode: [
      'CREATE TABLE orders (',
      '  id      SERIAL PRIMARY KEY,',
      '  user_id INT,',
      '  total   NUMERIC',
      ');',
    ].join('\n'),
    solution: [
      'CREATE TABLE orders (',
      '  id      SERIAL PRIMARY KEY,',
      '  user_id INT NOT NULL REFERENCES users(id),',
      '  total   NUMERIC NOT NULL CHECK (total >= 0)',
      ');',
    ].join('\n'),
    hints: [
      { bn: 'user_id একটি বৈধ user-কে নির্দেশ করা উচিত — REFERENCES users(id) দিয়ে foreign key দিন।', en: 'user_id should point to a valid user — add a foreign key with REFERENCES users(id).' },
      { bn: 'NOT NULL দিয়ে খালি মান ঠেকান এবং CHECK (total >= 0) দিয়ে negative দাম ঠেকান।', en: 'Use NOT NULL to block empty values and CHECK (total >= 0) to block negative totals.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'db.sql.ex1',
    lessonId: 'db.sql',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই UPDATE-এ WHERE নেই — এটি প্রতিটি order-এর status বদলে দেবে, শুধু কাঙ্ক্ষিতটি নয়। নির্দিষ্ট order-এ সীমাবদ্ধ করতে WHERE যোগ করুন (এবং parameterized placeholder ব্যবহার করুন)।',
      en: 'This UPDATE has no WHERE — it will change the status of every order, not just the intended one. Add a WHERE to limit it to the specific order (and use a parameterized placeholder).',
    },
    starterCode: [
      "UPDATE orders SET status = 'shipped';",
    ].join('\n'),
    solution: [
      "UPDATE orders SET status = 'shipped' WHERE id = $1;",
    ].join('\n'),
    hints: [
      { bn: 'WHERE ছাড়া UPDATE পুরো table প্রভাবিত করে; কোন row বদলাবে তা WHERE দিয়ে বলুন।', en: 'An UPDATE with no WHERE affects the whole table; say which row to change with WHERE.' },
      { bn: 'id সরাসরি জুড়বেন না; placeholder ($1) দিয়ে parameterized query করুন।', en: 'Do not concatenate the id; use a placeholder ($1) for a parameterized query.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'db.transactions.ex1',
    lessonId: 'db.transactions',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই দুটি Prisma write আলাদাভাবে চলছে — প্রথমটির পর crash হলে টাকা কমে কিন্তু যোগ হয় না (অসঙ্গত অবস্থা)। দুটিকে একটি transaction-এ মুড়ে সব-অথবা-কিছুই-না নিশ্চিত করুন।',
      en: 'These two Prisma writes run separately — if it crashes after the first, money is subtracted but not added (an inconsistent state). Wrap both in one transaction to ensure all-or-nothing.',
    },
    starterCode: [
      'await prisma.account.update({ where: { id: from }, data: { balance: { decrement: 100 } } });',
      'await prisma.account.update({ where: { id: to },   data: { balance: { increment: 100 } } });',
    ].join('\n'),
    solution: [
      'await prisma.$transaction([',
      '  prisma.account.update({ where: { id: from }, data: { balance: { decrement: 100 } } }),',
      '  prisma.account.update({ where: { id: to },   data: { balance: { increment: 100 } } }),',
      ']);',
    ].join('\n'),
    hints: [
      { bn: 'পরস্পর-নির্ভর write একসাথে সফল বা একসাথে বাতিল হওয়া উচিত।', en: 'Interdependent writes should succeed together or be cancelled together.' },
      { bn: 'prisma.$transaction([...]) দিয়ে দুটি update একটি অবিভাজ্য একক করুন।', en: 'Use prisma.$transaction([...]) to make the two updates one indivisible unit.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'db.isolation.ex1',
    lessonId: 'db.isolation',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই query শুধু id দিয়ে order আনছে — একজন user অন্যের id দিয়ে অন্যের order দেখে ফেলতে পারে (IDOR)। query-টি current user-এ scoped করে ঠিক করুন।',
      en: 'This query fetches an order by id alone — a user could read someone else’s order by passing another id (IDOR). Fix it by scoping the query to the current user.',
    },
    starterCode: [
      'function getOrder(id, currentUser) {',
      '  return prisma.order.findUnique({ where: { id } });',
      '}',
    ].join('\n'),
    solution: [
      'function getOrder(id, currentUser) {',
      '  return prisma.order.findFirst({ where: { id, userId: currentUser.id } });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'id অনুমানযোগ্য; owner যাচাই ছাড়া resource আনবেন না।', en: 'The id is guessable; do not fetch a resource without checking the owner.' },
      { bn: 'where-এ userId: currentUser.id যোগ করে query-কে current user-এ scoped করুন।', en: 'Add userId: currentUser.id to where to scope the query to the current user.' },
    ],
    difficulty: 'hard',
  },
];

export const databaseQuizzes: Quiz[] = [
  {
    id: 'db.whatis.quiz',
    lessonId: 'db.whatis',
    questions: [
      {
        id: 'db.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'relational database মূলত কী সমস্যা সমাধান করে?', en: 'What problems does a relational database primarily solve?' },
        options: [
          { bn: 'শুধু রঙ পরিবর্তন', en: 'Only changing colours' },
          { bn: 'স্থায়ী সংরক্ষণ, দ্রুত খোঁজা, নিরাপদ concurrency ও data integrity', en: 'Durable storage, fast searching, safe concurrency and data integrity' },
          { bn: 'CSS animation', en: 'CSS animation' },
          { bn: 'ছবি সম্পাদনা', en: 'Image editing' },
        ],
        answer: 1,
        explanation: {
          bn: 'database ডেটা স্থায়ীভাবে রাখে, দ্রুত খোঁজে, বহু user একসাথে সামলায় এবং constraint দিয়ে integrity রক্ষা করে।',
          en: 'A database stores data durably, searches fast, handles many users at once, and preserves integrity with constraints.',
        },
        difficulty: 'medium',
      },
      {
        id: 'db.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'production-এ configured database fail করলে নীরবে in-memory storage-এ fall back করা গ্রহণযোগ্য।', en: 'If the configured database fails in production, silently falling back to in-memory storage is acceptable.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'in-memory রিস্টার্টে হারায়; configured DB fail হলে নীরবে fallback নয়, স্পষ্ট error দিন।',
          en: 'In-memory is lost on restart; on a configured DB failure, error clearly rather than falling back silently.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'db.relational.quiz',
    lessonId: 'db.relational',
    questions: [
      {
        id: 'db.relational.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'এক table-এর row অন্য table-এর row-এর সঙ্গে কীভাবে সম্পর্কিত হয়?', en: 'How is a row in one table related to a row in another table?' },
        options: [
          { bn: 'একটি CSS class দিয়ে', en: 'With a CSS class' },
          { bn: 'একটি foreign key দিয়ে, যা অন্য table-এর primary key-কে নির্দেশ করে', en: 'With a foreign key that points to the other table’s primary key' },
          { bn: 'রঙ মিলিয়ে', en: 'By matching colours' },
          { bn: 'সম্পর্ক সম্ভব নয়', en: 'Relationships are not possible' },
        ],
        answer: 1,
        explanation: {
          bn: 'foreign key এক table-কে অন্য table-এর primary key-এর সঙ্গে যুক্ত করে সম্পর্ক তৈরি করে।',
          en: 'A foreign key links one table to another’s primary key, forming the relationship.',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.relational.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'student ও course-এর মতো many-to-many সম্পর্ক কীভাবে মডেল করা হয়?', en: 'How is a many-to-many relationship like students and courses modeled?' },
        options: [
          { bn: 'একটি comma-separated কলামে সব id রেখে', en: 'By keeping all ids in one comma-separated column' },
          { bn: 'একটি join/pivot table দিয়ে যা দুই দিকের foreign key রাখে', en: 'With a join/pivot table holding foreign keys to both sides' },
          { bn: 'সম্ভব নয়', en: 'It is not possible' },
          { bn: 'দুটি table মুছে ফেলে', en: 'By deleting both tables' },
        ],
        answer: 1,
        explanation: {
          bn: 'many-to-many-র জন্য একটি pivot table লাগে যা উভয় table-এর foreign key ধারণ করে।',
          en: 'Many-to-many needs a pivot table holding foreign keys to both tables.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'db.constraints.quiz',
    lessonId: 'db.constraints',
    questions: [
      {
        id: 'db.constraints.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একই email দিয়ে দুটি user row ঠেকাতে কোন constraint ব্যবহার করবেন?', en: 'Which constraint prevents two user rows with the same email?' },
        options: [
          { bn: 'CHECK', en: 'CHECK' },
          { bn: 'UNIQUE', en: 'UNIQUE' },
          { bn: 'DEFAULT', en: 'DEFAULT' },
          { bn: 'INDEX', en: 'INDEX' },
        ],
        answer: 1,
        explanation: {
          bn: 'UNIQUE constraint ঐ কলামে ডুপ্লিকেট মান ঠেকায়।',
          en: 'A UNIQUE constraint blocks duplicate values in that column.',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.constraints.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'শুধু application কোডে validation রাখাই যথেষ্ট; database-level constraint অপ্রয়োজনীয়।', en: 'Validation in application code alone is enough; database-level constraints are unnecessary.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'code-এ এক ভুল বা অন্য script অবৈধ ডেটা ঢোকাতে পারে; database constraint শেষ নির্ভরযোগ্য প্রতিরক্ষা।',
          en: 'A bug in code or another script can insert invalid data; database constraints are the final reliable defence.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'db.sql.quiz',
    lessonId: 'db.sql',
    questions: [
      {
        id: 'db.sql.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'WHERE ছাড়া "UPDATE orders SET status = \'shipped\';" কী করবে?', en: 'What does "UPDATE orders SET status = \'shipped\';" without WHERE do?' },
        options: [
          { bn: 'কিছুই করবে না', en: 'Nothing' },
          { bn: 'শুধু একটি row বদলাবে', en: 'Changes only one row' },
          { bn: 'orders table-এর প্রতিটি row-এর status বদলে দেবে', en: 'Changes the status of every row in the orders table' },
          { bn: 'table মুছে ফেলবে', en: 'Deletes the table' },
        ],
        answer: 2,
        explanation: {
          bn: 'WHERE ছাড়া UPDATE পুরো table-এর সব row প্রভাবিত করে — তাই WHERE অত্যন্ত গুরুত্বপূর্ণ।',
          en: 'Without WHERE an UPDATE affects every row in the table — so WHERE is critical.',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.sql.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'SQL injection ঠেকাতে query-তে user input কীভাবে দিতে হয়?', en: 'How should user input be put into a query to prevent SQL injection?' },
        options: [
          { bn: 'সরাসরি string-এ জুড়ে দিয়ে', en: 'By concatenating directly into the string' },
          { bn: 'parameterized query/placeholder ($1) দিয়ে', en: 'With a parameterized query/placeholder ($1)' },
          { bn: 'input বড় হাতের করে', en: 'By uppercasing the input' },
          { bn: 'কোনো ব্যবস্থা দরকার নেই', en: 'No measure is needed' },
        ],
        answer: 1,
        explanation: {
          bn: 'parameterized query input-কে কোড নয়, নিছক মান হিসেবে পাঠায় — তাই injection ঠেকে।',
          en: 'A parameterized query sends input as a value, not code — so injection is prevented.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'db.indexes.quiz',
    lessonId: 'db.indexes',
    questions: [
      {
        id: 'db.indexes.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'index মূলত কী উন্নত করে, এবং এর বিনিময়ে খরচ কী?', en: 'What does an index mainly improve, and what is the trade-off?' },
        options: [
          { bn: 'লেখা দ্রুত করে, কিন্তু পড়া ধীর করে', en: 'Speeds up writes, but slows reads' },
          { bn: 'ঐ কলামে খোঁজা/sort দ্রুত করে, বিনিময়ে write-এ কিছু খরচ ও জায়গা', en: 'Speeds searching/sorting by that column, at the cost of some write overhead and space' },
          { bn: 'ডেটা এনক্রিপ্ট করে', en: 'Encrypts the data' },
          { bn: 'কিছুই বদলায় না', en: 'Changes nothing' },
        ],
        answer: 1,
        explanation: {
          bn: 'index full scan এড়িয়ে পড়া দ্রুত করে, কিন্তু write-এ খরচ বাড়ায় ও জায়গা নেয়।',
          en: 'An index avoids full scans to speed reads, but adds write overhead and takes space.',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.indexes.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'index যোগ করার আগে মেপে (যেমন EXPLAIN ANALYZE) কোন query ধীর তা বোঝা উচিত।', en: 'Before adding an index you should measure (e.g. EXPLAIN ANALYZE) to find which query is slow.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'আগে মাপলে সঠিক কলামে index দেওয়া যায় এবং অপ্রয়োজনীয় index এড়ানো যায়।',
          en: 'Measuring first lets you index the right column and avoid unnecessary indexes.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'db.transactions.quiz',
    lessonId: 'db.transactions',
    questions: [
      {
        id: 'db.transactions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'transaction-এর মূল গ্যারান্টি কী?', en: 'What is the core guarantee of a transaction?' },
        options: [
          { bn: 'কিছু অপারেশন সফল হবে, বাকিগুলো হয়তো হবে', en: 'Some operations succeed, the rest maybe do' },
          { bn: 'সব অপারেশন সফল (COMMIT) অথবা একটিও না (ROLLBACK) — সব-অথবা-কিছুই-না', en: 'All operations succeed (COMMIT) or none do (ROLLBACK) — all-or-nothing' },
          { bn: 'query দ্রুত হয়', en: 'Queries become faster' },
          { bn: 'ডেটা এনক্রিপ্ট হয়', en: 'Data gets encrypted' },
        ],
        answer: 1,
        explanation: {
          bn: 'transaction atomicity দেয়: মাঝপথে ব্যর্থ হলে সব rollback হয়, অর্ধেক-সম্পন্ন অবস্থা থাকে না।',
          en: 'A transaction gives atomicity: if it fails midway everything rolls back, leaving no half-done state.',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.transactions.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'পরস্পর-নির্ভর একাধিক write (যেমন অর্থ স্থানান্তর) একটি transaction-এ রাখা উচিত।', en: 'Multiple interdependent writes (like a money transfer) should be put in one transaction.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'transaction ছাড়া মাঝপথে crash হলে ডেটা অসঙ্গত থাকে; transaction সব-অথবা-কিছুই-না নিশ্চিত করে।',
          en: 'Without a transaction a mid-way crash leaves data inconsistent; a transaction ensures all-or-nothing.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'db.migrations.quiz',
    lessonId: 'db.migrations',
    questions: [
      {
        id: 'db.migrations.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'schema migration ব্যবহারের মূল সুবিধা কী?', en: 'What is the main benefit of using schema migrations?' },
        options: [
          { bn: 'query দ্রুত হয়', en: 'Queries run faster' },
          { bn: 'schema পরিবর্তন version-নিয়ন্ত্রিত, পুনরাবৃত্তিযোগ্য ও সব পরিবেশে সঙ্গতিপূর্ণ হয়', en: 'Schema changes become version-controlled, repeatable and consistent across environments' },
          { bn: 'ডেটা এনক্রিপ্ট হয়', en: 'Data gets encrypted' },
          { bn: 'index অপ্রয়োজনীয় হয়', en: 'Indexes become unnecessary' },
        ],
        answer: 1,
        explanation: {
          bn: 'migration পরিবর্তনকে কোডের মতো review/version করে এবং dev/staging/production-কে একই অবস্থায় রাখে।',
          en: 'Migrations let changes be reviewed/versioned like code and keep dev/staging/production in the same state.',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.migrations.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'production database-এ হাতে হাতে কলাম যোগ/বদল করা migration ব্যবহারের চেয়ে ভালো অভ্যাস।', en: 'Changing columns by hand on the production database is better practice than using migrations.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'হাতে বদল অপুনরাবৃত্তিযোগ্য ও ঝুঁকিপূর্ণ; migration নিরাপদ, নথিভুক্ত ও পুনরাবৃত্তিযোগ্য।',
          en: 'Manual changes are non-repeatable and risky; migrations are safe, documented and repeatable.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'db.isolation.quiz',
    lessonId: 'db.isolation',
    questions: [
      {
        id: 'db.isolation.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'multi-user অ্যাপে কোনো resource শুধু id দিয়ে আনলে প্রধান ঝুঁকি কী?', en: 'In a multi-user app, what is the main risk of fetching a resource by id alone?' },
        options: [
          { bn: 'query ধীর হয়', en: 'The query gets slower' },
          { bn: 'একজন user অন্যের id দিয়ে অন্যের ডেটা দেখে ফেলতে পারে (IDOR)', en: 'A user can read another’s data by passing another id (IDOR)' },
          { bn: 'ডেটা এনক্রিপ্ট হয়ে যায়', en: 'The data gets encrypted' },
          { bn: 'কোনো ঝুঁকি নেই', en: 'There is no risk' },
        ],
        answer: 1,
        explanation: {
          bn: 'id পরিবর্তনযোগ্য; owner যাচাই ছাড়া আনলে cross-tenant data leak (IDOR) হয়।',
          en: 'The id is changeable; fetching without an owner check causes a cross-tenant data leak (IDOR).',
        },
        difficulty: 'hard',
      },
      {
        id: 'db.isolation.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'tenant scoping শুধু frontend-এ ফিল্টার করলেই যথেষ্ট নিরাপদ।', en: 'Doing tenant scoping only as a frontend filter is secure enough.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'client বাইপাস করা যায়; scoping অবশ্যই server-এর query-তে (যেমন userId ফিল্টার) থাকতে হবে।',
          en: 'The client can be bypassed; scoping must live in the server’s query (e.g. a userId filter).',
        },
        difficulty: 'hard',
      },
    ],
  },
];
