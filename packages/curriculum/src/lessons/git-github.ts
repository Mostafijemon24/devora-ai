import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'git-github';

/**
 * Level 10 — Git & GitHub (skill: tooling).
 *
 * Prerequisites: Level 9 (Debugging). Both Git (local version control) and
 * GitHub (collaboration platform) live in this one canonical level, but are
 * kept as two clear lesson groups: `git.*` fundamentals first, then `gh.*`
 * collaboration. Destructive commands (reset --hard, push --force) are always
 * taught WITH their risks and a safe inspection step first. Natural Bangla;
 * technical terms (commit, branch, merge, remote, pull request, conflict,
 * staging area) stay in English.
 */
export const gitGithubLessons: Lesson[] = [
  // ----------------------------- Git group -------------------------------
  {
    id: 'git.whatis',
    moduleId: MODULE,
    slug: 'what-is-git',
    title: { bn: 'Git কী ও কীভাবে ভাবে', en: 'What Git Is & How It Thinks' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Git হলো একটি version control system — আপনার প্রজেক্টের প্রতিটি পরিবর্তনের ইতিহাস রাখে, যাতে আগের যেকোনো অবস্থায় ফিরে যাওয়া যায়। Git তিনটি জায়গা নিয়ে ভাবে: working tree (আপনি যে ফাইল সম্পাদনা করছেন), staging area (পরবর্তী commit-এ কী কী যাবে তার তালিকা), এবং repository (স্থায়ীভাবে সংরক্ষিত commit-এর ইতিহাস)। git init দিয়ে একটি ফোল্ডারকে repository বানানো যায় আর git status দিয়ে এই তিন জায়গার অবস্থা দেখা যায়।',
        en: 'Git is a version control system — it records the history of every change in your project so you can return to any earlier state. Git thinks in three places: the working tree (the files you edit), the staging area (the list of what will go into the next commit), and the repository (the permanently stored history of commits). You turn a folder into a repository with git init, and git status shows the state of these three places.',
      },
      motivation: {
        bn: 'কোড হারানো, "আগে তো কাজ করছিল" বলে ঘণ্টা নষ্ট করা, বা দলে একসাথে কাজ করতে না পারা — এই সব সমস্যার সমাধান Git। এটি ছাড়া কোনো পেশাদার দল চলে না; তাই developer হিসেবে Git শেখা ঐচ্ছিক নয়, বাধ্যতামূলক।',
        en: 'Lost code, hours wasted saying "but it worked before", or not being able to work together as a team — Git solves all of these. No professional team runs without it, so for a developer learning Git is not optional, it is mandatory.',
      },
      analogy: {
        bn: 'Git হলো একটি গেমের "save point" ব্যবস্থা: যখনই নিরাপদ অবস্থায় থাকেন তখন save (commit) করেন, আর কিছু ভেঙে গেলে আগের save-এ ফিরে যান। staging area হলো save করার ঠিক আগের মুহূর্তে "কোন অংশটুকু এই save-এ রাখব" বেছে নেওয়া।',
        en: 'Git is like a game’s save-point system: whenever you are in a safe state you save (commit), and if something breaks you return to an earlier save. The staging area is choosing "which part goes into this save" right before you save.',
      },
      syntax: [
        'git init                 # ফোল্ডারকে repository বানায় / create a repo',
        'git status               # working tree + staging-এর অবস্থা',
        'git add <file>           # ফাইলকে staging area-তে আনে',
        'git commit -m "message"  # staged পরিবর্তন স্থায়ীভাবে সংরক্ষণ',
        '',
        '# তিন জায়গা / three places:',
        '# working tree  -> staging area  -> repository',
        '#   (edit)          (git add)       (git commit)',
      ].join('\n'),
      basicExample: [
        '$ git init',
        'Initialized empty Git repository in /app/.git/',
        '',
        '$ git status',
        'On branch main',
        'No commits yet',
        'Untracked files:',
        '  index.html',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'git add করার পর আবার ফাইল সম্পাদনা করে ভাবা যে নতুন পরিবর্তনও staged আছে। staging area হলো একটি snapshot — add-এর পর নতুন সম্পাদনা আবার add করতে হয়।',
          en: 'Editing a file again after git add and assuming the new change is also staged. The staging area is a snapshot — edits made after add must be added again.',
        },
        {
          bn: 'commit না করে দিনের পর দিন কাজ জমানো। ছোট ছোট অর্থপূর্ণ commit করুন, যাতে ইতিহাস পড়া ও ভুল খুঁজে বের করা সহজ হয়।',
          en: 'Hoarding work for days without committing. Make small, meaningful commits so the history is readable and bugs are easy to trace.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'git.whatis.quiz',
  },
  {
    id: 'git.commits',
    moduleId: MODULE,
    slug: 'staging-committing-and-inspecting',
    title: { bn: 'Staging, Commit ও পরিদর্শন', en: 'Staging, Committing & Inspecting' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'commit তৈরির আগে আপনি staging area-তে ঠিক কোন পরিবর্তনগুলো রাখবেন তা বেছে নেন (git add)। তিনটি পরিদর্শন কমান্ড দিন-রাত কাজে লাগে: git status (কী বদলেছে/staged কিনা), git diff (ঠিক কোন লাইন বদলেছে), এবং git log (এ পর্যন্ত কী কী commit হয়েছে)। একটি ভালো commit message সংক্ষিপ্ত ও বর্তমান কালে লেখা হয় (যেমন "add login form")।',
        en: 'Before making a commit you choose exactly which changes go into the staging area (git add). Three inspection commands are used all day long: git status (what changed / is it staged), git diff (exactly which lines changed), and git log (what has been committed so far). A good commit message is short and written in the present tense (e.g. "add login form").',
      },
      motivation: {
        bn: 'অনেকে অন্ধভাবে git add . আর git commit করে — কিন্তু আসলে কী commit হচ্ছে জানে না। git diff ও git status দিয়ে আগে দেখে নিলে ভুল ফাইল বা গোপন তথ্য (যেমন .env) commit হওয়া আটকানো যায়। এটি পেশাদার অভ্যাস।',
        en: 'Many people blindly run git add . and git commit without knowing what is actually being committed. Checking git diff and git status first prevents committing the wrong file or secrets (like .env). This is a professional habit.',
      },
      analogy: {
        bn: 'commit করা হলো চিঠি পাঠানোর মতো: git add হলো খামে কোন কাগজগুলো ঢোকাবেন তা বেছে নেওয়া, git diff হলো সিল করার আগে শেষবার পড়ে নেওয়া, আর git commit হলো খাম সিল করে ইতিহাসে পাঠিয়ে দেওয়া।',
        en: 'Committing is like sending a letter: git add is choosing which papers go into the envelope, git diff is reading them one last time before sealing, and git commit is sealing the envelope and sending it into history.',
      },
      syntax: [
        'git add index.html          # একটি নির্দিষ্ট ফাইল / one file',
        'git add .                   # সব পরিবর্তন (সাবধানে) / all (carefully)',
        'git status                  # কী staged, কী নয়',
        'git diff                    # unstaged পরিবর্তনের লাইন',
        'git diff --staged           # staged পরিবর্তনের লাইন',
        'git commit -m "add login form"',
        'git log --oneline           # সংক্ষিপ্ত ইতিহাস / compact history',
      ].join('\n'),
      basicExample: [
        '$ git add index.html',
        '$ git status',
        'Changes to be committed:',
        '  modified: index.html',
        '',
        '$ git commit -m "add page heading"',
        '[main 3f9a1c2] add page heading',
        ' 1 file changed, 2 insertions(+)',
      ].join('\n'),
      practicalExample: [
        '$ git log --oneline',
        '3f9a1c2 add page heading',
        '8b2d4e1 add index.html',
        '// প্রতিটি লাইন একটি commit: ছোট hash + message।',
        '// --oneline দিলে ইতিহাস এক নজরে পড়া যায়।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'অর্থহীন commit message যেমন "update", "fix", "asdf"। ছয় মাস পরে এগুলো কিছুই বোঝায় না — কী করা হলো তা স্পষ্ট লিখুন।',
          en: 'Meaningless commit messages like "update", "fix", "asdf". Six months later they mean nothing — write clearly what was done.',
        },
        {
          bn: 'git add . করার আগে git status না দেখা, ফলে অনিচ্ছাকৃত ফাইল (build output, .env) commit হয়ে যায়।',
          en: 'Running git add . without checking git status first, so unintended files (build output, .env) get committed.',
        },
      ],
    },
    exerciseIds: ['git.commits.ex1'],
    quizId: 'git.commits.quiz',
  },
  {
    id: 'git.branching',
    moduleId: MODULE,
    slug: 'branching-and-merging',
    title: { bn: 'Branch ও Merge', en: 'Branching & Merging' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'branch হলো মূল কোড (সাধারণত main) থেকে আলাদা একটি স্বাধীন লাইন, যেখানে আপনি নিরাপদে নতুন feature বানাতে পারেন — main অক্ষত থাকে। কাজ শেষ হলে git merge দিয়ে সেই branch-এর পরিবর্তন main-এ মিশিয়ে দেওয়া হয়। নতুন branch তৈরি ও সেখানে যাওয়ার আধুনিক কমান্ড git switch -c <name>; শুধু যেতে git switch <name>।',
        en: 'A branch is an independent line separate from the main code (usually main) where you can safely build a new feature while main stays intact. When the work is done, git merge blends that branch’s changes back into main. The modern command to create and move to a branch is git switch -c <name>; to just move, git switch <name>.',
      },
      motivation: {
        bn: 'branch ছাড়া সবাই একই কোডে একসাথে কাজ করলে প্রতিনিয়ত একে অপরের কাজ ভাঙবে। প্রতিটি feature বা bugfix আলাদা branch-এ করলে main সবসময় কাজ-করা অবস্থায় থাকে — এটাই দলগত উন্নয়নের ভিত্তি।',
        en: 'Without branches, everyone working on the same code constantly breaks each other’s work. Doing each feature or bugfix on its own branch keeps main always in a working state — this is the foundation of team development.',
      },
      analogy: {
        bn: 'branch হলো একটি বইয়ের খসড়া অধ্যায়ের আলাদা কপি: আপনি নিশ্চিন্তে পরীক্ষা-নিরীক্ষা করেন, মূল বই বদলায় না। সন্তুষ্ট হলে (merge) পরিবর্তনগুলো মূল বইয়ে যোগ করেন।',
        en: 'A branch is like a separate copy of a draft chapter of a book: you experiment freely while the main book stays unchanged. When satisfied (merge) you fold the changes back into the main book.',
      },
      syntax: [
        'git branch                   # branch তালিকা / list branches',
        'git switch -c feature/login  # নতুন branch বানিয়ে সেখানে যাওয়া',
        'git switch main              # main-এ ফিরে যাওয়া',
        '',
        '# feature branch-এ কাজ + commit করার পর:',
        'git switch main',
        'git merge feature/login      # main-এ পরিবর্তন মেশানো',
        '',
        '# পুরোনো সমতুল্য / older equivalent: git checkout -b <name>',
      ].join('\n'),
      basicExample: [
        '$ git switch -c feature/login',
        "Switched to a new branch 'feature/login'",
        '# ...কাজ ও commit...',
        '$ git switch main',
        '$ git merge feature/login',
        'Updating 8b2d4e1..a17c930',
        'Fast-forward',
        ' login.html | 20 ++++++++++++',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সরাসরি main-এ feature লেখা। main-কে সবসময় স্থিতিশীল রাখুন; নতুন কাজ আলাদা branch-এ করুন।',
          en: 'Writing features directly on main. Keep main always stable; do new work on a separate branch.',
        },
        {
          bn: 'merge করার আগে main-এ ফিরে যাওয়া ভুলে যাওয়া। git merge সবসময় আপনি যে branch-এ আছেন তার ভেতরে অন্য branch-কে টেনে আনে।',
          en: 'Forgetting to switch back to main before merging. git merge always pulls the other branch into the branch you are currently on.',
        },
      ],
    },
    exerciseIds: ['git.branching.ex1'],
    quizId: 'git.branching.quiz',
  },
  {
    id: 'git.conflicts',
    moduleId: MODULE,
    slug: 'resolving-merge-conflicts',
    title: { bn: 'Merge Conflict সমাধান', en: 'Resolving Merge Conflicts' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'merge conflict তখন হয় যখন দুটি branch একই ফাইলের একই লাইন ভিন্নভাবে বদলায় — Git নিজে সিদ্ধান্ত নিতে পারে না কোনটি রাখবে, তাই আপনাকে বলে। Git তখন ফাইলে চিহ্ন বসায়: <<<<<<< HEAD (আপনার দিক), ======= (বিভাজক), >>>>>>> branch (অন্য দিক)। সমাধান হলো: ফাইল খুলে সঠিক কোড রাখা, সব চিহ্ন মুছে ফেলা, তারপর git add + git commit।',
        en: 'A merge conflict happens when two branches change the same line of the same file differently — Git cannot decide which to keep, so it asks you. Git then puts markers in the file: <<<<<<< HEAD (your side), ======= (separator), >>>>>>> branch (the other side). Resolving means: open the file, keep the correct code, delete all the markers, then git add + git commit.',
      },
      motivation: {
        bn: 'নতুনরা conflict দেখে ভয় পায় এবং প্রায়ই পুরো ফাইল নষ্ট করে ফেলে। কিন্তু conflict স্বাভাবিক ও নিরাপদ — Git কিছু হারায়নি, শুধু আপনার সিদ্ধান্ত চাইছে। শান্তভাবে চিহ্ন পড়তে শিখলে এটি সহজ।',
        en: 'Beginners panic at a conflict and often wreck the whole file. But a conflict is normal and safe — Git has lost nothing, it is just asking for your decision. Once you learn to read the markers calmly, it is easy.',
      },
      analogy: {
        bn: 'দুজন লেখক একই বাক্য ভিন্নভাবে লিখলে সম্পাদক দুটো সংস্করণ পাশাপাশি রেখে বলে "কোনটা রাখব বলুন"। conflict marker ঠিক সেই দুই সংস্করণ, আর আপনি সম্পাদক।',
        en: 'When two writers rewrite the same sentence differently, the editor places both versions side by side and asks "tell me which to keep". The conflict markers are exactly those two versions, and you are the editor.',
      },
      syntax: [
        '<<<<<<< HEAD',
        'const title = "Login";        // আপনার branch / your side',
        '=======',
        'const title = "Sign in";      // যে branch merge করছেন / other side',
        '>>>>>>> feature/login',
        '',
        '# সমাধানের পর (একটি রেখে চিহ্ন মুছে):',
        'git add <file>',
        'git commit        # merge সম্পূর্ণ / completes the merge',
      ].join('\n'),
      practicalExample: [
        '$ git merge feature/login',
        'Auto-merging login.js',
        'CONFLICT (content): Merge conflict in login.js',
        'Automatic merge failed; fix conflicts and then commit the result.',
        '',
        '$ git status',
        'Unmerged paths:',
        '  both modified: login.js',
        '// login.js খুলে সঠিক লাইন রাখুন, চিহ্ন মুছুন, add + commit।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'conflict marker (<<<<<<<, =======, >>>>>>>) এর কোনো একটি ফাইলে রেখে দেওয়া। একটিও থেকে গেলে কোড ভেঙে যায়; সব মুছতে হবে।',
          en: 'Leaving any conflict marker (<<<<<<<, =======, >>>>>>>) in the file. Even one left behind breaks the code; all must be removed.',
        },
        {
          bn: 'না বুঝে এক দিক বেছে নেওয়া। দুই দিকই পড়ুন — অনেক সময় সঠিক উত্তর দুটির সমন্বয়, একটিকে মুছে ফেলা নয়।',
          en: 'Picking one side without understanding it. Read both sides — often the correct answer is a combination of the two, not deleting one.',
        },
      ],
    },
    exerciseIds: ['git.conflicts.ex1'],
    quizId: 'git.conflicts.quiz',
  },
  {
    id: 'git.undoing',
    moduleId: MODULE,
    slug: 'undoing-changes-safely',
    title: { bn: 'নিরাপদে পরিবর্তন বাতিল করা', en: 'Undoing Changes Safely' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Git-এ ভুল শোধরানোর অনেক উপায় আছে, কোনটি কী হারায় তা জানা জরুরি: git restore <file> — commit না-হওয়া পরিবর্তন বাতিল (ফাইল শেষ commit-এ ফিরে যায়); git stash — চলমান কাজ সাময়িকভাবে সরিয়ে রাখা, পরে git stash pop দিয়ে ফেরানো; git reset --soft — commit খোলে কিন্তু পরিবর্তন staged রাখে; git reset --mixed (ডিফল্ট) — পরিবর্তন রাখে কিন্তু unstaged করে; git reset --hard — ⚠️ commit না-হওয়া সব কাজ স্থায়ীভাবে মুছে দেয়।',
        en: 'Git has many ways to fix mistakes, and knowing what each one loses is essential: git restore <file> — discards uncommitted changes (the file returns to the last commit); git stash — temporarily sets aside in-progress work, restored later with git stash pop; git reset --soft — undoes a commit but keeps changes staged; git reset --mixed (default) — keeps changes but unstages them; git reset --hard — ⚠️ permanently deletes all uncommitted work.',
      },
      motivation: {
        bn: 'এই level-এর সবচেয়ে বিপজ্জনক কমান্ডগুলো এখানেই। git reset --hard বা git push --force না বুঝে চালালে ঘণ্টার কাজ বা দলের কাজ মুছে যেতে পারে। তাই প্রতিটি "undo" কমান্ড ঠিক কী হারায় তা আগে বোঝা, এবং চালানোর আগে git status / git log দিয়ে অবস্থা দেখা — এটাই নিরাপদ অভ্যাস।',
        en: 'The most dangerous commands of this level live here. Running git reset --hard or git push --force without understanding can erase hours of your work or your team’s work. So understanding exactly what each "undo" command loses, and checking the state with git status / git log before running it, is the safe habit.',
      },
      analogy: {
        bn: 'git stash হলো অসমাপ্ত রান্না ঢাকনা দিয়ে ঢেকে ফ্রিজে রাখা — পরে বের করে চালিয়ে যাওয়া যায়। git reset --hard হলো পুরো প্লেট ডাস্টবিনে ফেলে দেওয়া — একবার ফেললে সাধারণত আর ফেরানো যায় না। তাই হাত দেওয়ার আগে ভাবুন।',
        en: 'git stash is like covering an unfinished dish and putting it in the fridge — you can take it out and continue later. git reset --hard is like throwing the whole plate in the bin — once thrown, it usually cannot be recovered. So think before you touch it.',
      },
      syntax: [
        'git restore index.html        # index.html-এর unstaged পরিবর্তন বাতিল',
        'git restore --staged file     # staging থেকে সরাও (পরিবর্তন থাকে)',
        'git stash                     # চলমান কাজ সরিয়ে রাখা',
        'git stash pop                 # সরিয়ে রাখা কাজ ফেরানো',
        '',
        'git reset --soft HEAD~1       # শেষ commit খোলে, পরিবর্তন staged',
        'git reset --mixed HEAD~1      # (ডিফল্ট) পরিবর্তন unstaged থাকে',
        'git reset --hard HEAD~1       # ⚠️ commit না-হওয়া কাজ চিরতরে মুছে যায়',
        '',
        '# চালানোর আগে সবসময়: git status ও git log --oneline দেখুন',
      ].join('\n'),
      practicalExample: [
        '// নিরাপদ পথ: সন্দেহ হলে hard reset-এর বদলে stash করুন।',
        '$ git stash           # কাজ হারাবে না, সরিয়ে রাখবে',
        '$ git switch main     # অন্য কিছু দেখা',
        '$ git switch feature',
        '$ git stash pop       # কাজ অবিকল ফিরে এলো',
        '',
        '// ভুল commit undo করে কিন্তু কাজ রাখতে:',
        '$ git reset --soft HEAD~1   # commit খুলল, পরিবর্তন staged রইল',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সমস্যা হলেই অভ্যাসবশত git reset --hard চালানো। এটি commit না-হওয়া কাজ স্থায়ীভাবে মুছে দেয় — আগে git stash করুন বা git status দেখে নিশ্চিত হন।',
          en: 'Reflexively running git reset --hard whenever something goes wrong. It permanently deletes uncommitted work — stash first or check git status to be sure.',
        },
        {
          bn: 'ভাগ-করা (shared) branch-এ git push --force ব্যবহার করা, যা সহকর্মীদের commit মুছে দিতে পারে। প্রয়োজন হলে নিরাপদ --force-with-lease ব্যবহার করুন এবং দলকে জানান।',
          en: 'Using git push --force on a shared branch, which can erase teammates’ commits. If needed, use the safer --force-with-lease and tell the team.',
        },
      ],
    },
    exerciseIds: ['git.undoing.ex1'],
    quizId: 'git.undoing.quiz',
  },

  // ----------------------------- GitHub group ----------------------------
  {
    id: 'gh.remotes',
    moduleId: MODULE,
    slug: 'github-remotes-push-and-pull',
    title: { bn: 'GitHub: Remote, Push ও Pull', en: 'GitHub: Remotes, Push & Pull' },
    order: 5,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'GitHub হলো একটি অনলাইন platform যেখানে আপনার Git repository-র একটি কপি (remote) রাখা হয়, যাতে অন্যরা দেখতে ও সহযোগিতা করতে পারে। remote হলো সেই দূরবর্তী কপির নাম (সাধারণত origin)। মূল প্রবাহ: git clone (প্রথমবার কপি নামানো), git push (আপনার local commit remote-এ পাঠানো), git pull (remote-এর নতুন commit নিজের কাছে আনা)। একটি ভালো repo-তে থাকে README (প্রজেক্ট কী) ও .gitignore (কোন ফাইল Git উপেক্ষা করবে, যেমন node_modules ও .env)।',
        en: 'GitHub is an online platform that stores a copy (a remote) of your Git repository so others can view it and collaborate. A remote is the name of that distant copy (usually origin). The core flow: git clone (download a copy the first time), git push (send your local commits to the remote), git pull (bring the remote’s new commits down to you). A good repo has a README (what the project is) and a .gitignore (which files Git should ignore, like node_modules and .env).',
      },
      motivation: {
        bn: 'local Git আপনার কম্পিউটারেই সীমাবদ্ধ — কম্পিউটার নষ্ট হলে সব শেষ, আর দল কাজ ভাগ করতে পারে না। GitHub সেই কোডকে নিরাপদে অনলাইনে রাখে, backup দেয়, এবং সারা পৃথিবীর developer-দের সাথে একসাথে কাজ করা সম্ভব করে। আপনার portfolio-ও এখানে।',
        en: 'Local Git is confined to your computer — if the computer dies everything is gone, and a team cannot share work. GitHub keeps that code safely online, provides a backup, and makes it possible to work together with developers worldwide. Your portfolio also lives here.',
      },
      analogy: {
        bn: 'local repo হলো আপনার ফোনের ছবি, GitHub হলো cloud backup: push মানে ছবি cloud-এ তোলা, pull মানে অন্য ডিভাইসে তোলা নতুন ছবি নামানো। .gitignore হলো "এই ব্যক্তিগত ছবিগুলো cloud-এ যাবে না" তালিকা।',
        en: 'A local repo is like the photos on your phone and GitHub is the cloud backup: push means uploading photos to the cloud, pull means downloading new photos uploaded from another device. .gitignore is the "do not sync these private photos" list.',
      },
      syntax: [
        'git clone https://github.com/user/repo.git   # প্রথমবার কপি',
        'git remote -v                                # remote তালিকা',
        'git remote add origin <url>                  # remote যুক্ত করা',
        '',
        'git push -u origin main    # প্রথমবার push (upstream সেট)',
        'git push                   # পরবর্তী push',
        'git pull                   # remote-এর নতুন commit আনা',
        '',
        '# .gitignore উদাহরণ / example:',
        'node_modules/',
        '.env',
        'dist/',
      ].join('\n'),
      basicExample: [
        '$ git remote add origin https://github.com/rahim/todo.git',
        '$ git push -u origin main',
        "Enumerating objects: 6, done.",
        "To https://github.com/rahim/todo.git",
        ' * [new branch]  main -> main',
        "branch 'main' set up to track 'origin/main'.",
      ].join('\n'),
      commonMistakes: [
        {
          bn: '.gitignore ছাড়া কাজ করা, ফলে node_modules বা গোপন .env ফাইল GitHub-এ push হয়ে যায় — এটি নিরাপত্তা ঝুঁকি। শুরুতেই .gitignore বানান।',
          en: 'Working without a .gitignore, so node_modules or a secret .env file gets pushed to GitHub — a security risk. Create a .gitignore from the start.',
        },
        {
          bn: 'pull না করেই push করার চেষ্টা, ফলে "rejected (non-fast-forward)" error। আগে git pull দিয়ে remote-এর পরিবর্তন মিশিয়ে নিন।',
          en: 'Trying to push without pulling first, causing a "rejected (non-fast-forward)" error. Run git pull first to merge the remote’s changes.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'gh.remotes.quiz',
  },
  {
    id: 'gh.pullrequests',
    moduleId: MODULE,
    slug: 'pull-requests-issues-and-review',
    title: { bn: 'Pull Request, Issue ও Code Review', en: 'Pull Requests, Issues & Code Review' },
    order: 6,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'pull request (PR) হলো GitHub-এ একটি অনুরোধ: "আমার এই branch-এর পরিবর্তন main-এ merge করুন"। PR খোলার পর সহকর্মীরা পরিবর্তন লাইন-বাই-লাইন দেখে মন্তব্য করে (code review), পরিবর্তন চাইতে পারে, এবং সব ঠিক হলে approve করে merge হয়। issue হলো কাজ/বাগ ট্র্যাক করার টিকিট — "এই জিনিসটা ঠিক করতে হবে" বা "এই feature দরকার"। PR-কে issue-র সাথে যুক্ত করা যায় (যেমন "Closes #12")।',
        en: 'A pull request (PR) is a request on GitHub: "please merge the changes on my branch into main". After opening a PR, teammates review the changes line by line (code review), leave comments, can request changes, and once everything is fine they approve and it is merged. An issue is a ticket to track work/bugs — "this needs fixing" or "this feature is needed". A PR can be linked to an issue (e.g. "Closes #12").',
      },
      motivation: {
        bn: 'PR ছাড়া সরাসরি main-এ push করলে পর্যালোচনা ছাড়াই ভুল কোড ঢুকে যেতে পারে। PR একটি নিরাপত্তা গেট: অন্তত আরেকজন কোড দেখে, তাই bug আগেই ধরা পড়ে এবং সবাই শেখে। প্রায় প্রতিটি পেশাদার দল এই workflow মানে।',
        en: 'Without a PR, pushing straight to main can let broken code in without review. A PR is a safety gate: at least one more person reads the code, so bugs are caught early and everyone learns. Nearly every professional team follows this workflow.',
      },
      analogy: {
        bn: 'PR হলো একটি গবেষণাপত্র জমা দেওয়া: আপনি লেখা জমা দেন (open PR), সম্পাদক-রিভিউয়াররা মন্তব্য করেন (review), আপনি সংশোধন করেন, তারপর গৃহীত হলে প্রকাশিত হয় (merge)। issue হলো "এই বিষয়ে একটি লেখা দরকার" — কাজের অনুরোধ।',
        en: 'A PR is like submitting a research paper: you submit your writing (open PR), editor-reviewers leave comments (review), you revise, and once accepted it is published (merged). An issue is "we need a paper on this topic" — a request for work.',
      },
      syntax: [
        '# সাধারণ PR প্রবাহ / typical PR flow:',
        '1. git switch -c feature/x        # feature branch',
        '2. ...কাজ + commit...',
        '3. git push -u origin feature/x   # branch GitHub-এ পাঠানো',
        '4. GitHub-এ "Compare & pull request" ক্লিক',
        '5. বর্ণনা লিখুন + reviewer যোগ করুন',
        '6. review -> প্রয়োজনে commit যোগ -> approve',
        '7. "Merge pull request" -> branch মুছুন',
        '',
        '# PR বর্ণনায় issue যুক্ত করা: "Closes #12"',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'বিশাল PR খোলা (শত শত ফাইল একসাথে)। রিভিউ করা কঠিন ও ভুল ধরা পড়ে না। ছোট, কেন্দ্রীভূত PR করুন।',
          en: 'Opening a huge PR (hundreds of files at once). It is hard to review and bugs slip through. Make small, focused PRs.',
        },
        {
          bn: 'PR বর্ণনা ফাঁকা রাখা। রিভিউয়ার কী, কেন ও কীভাবে পরীক্ষা করবেন তা জানে না। সংক্ষেপে উদ্দেশ্য ও পরীক্ষার ধাপ লিখুন।',
          en: 'Leaving the PR description empty. The reviewer does not know what, why and how to test. Briefly write the purpose and testing steps.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'gh.pullrequests.quiz',
  },
  {
    id: 'gh.workflow',
    moduleId: MODULE,
    slug: 'the-feature-branch-workflow',
    title: { bn: 'পূর্ণাঙ্গ Feature-Branch Workflow', en: 'The Full Feature-Branch Workflow' },
    order: 7,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'feature-branch workflow হলো সব টুকরো একসাথে জুড়ে দেওয়া একটি পূর্ণ চক্র: (১) main-কে হালনাগাদ করুন (git pull), (২) নতুন branch বানান (git switch -c), (৩) ছোট ছোট commit করুন, (৪) branch push করুন, (৫) PR খুলুন, (৬) review ও conflict সমাধান করুন, (৭) merge করে branch মুছুন, (৮) local main আবার pull করুন। এই চক্রই দিনের পর দিন পেশাদার developer-রা অনুসরণ করে।',
        en: 'The feature-branch workflow is the full cycle that ties all the pieces together: (1) update main (git pull), (2) create a new branch (git switch -c), (3) make small commits, (4) push the branch, (5) open a PR, (6) review and resolve conflicts, (7) merge and delete the branch, (8) pull local main again. This cycle is what professional developers follow day after day.',
      },
      motivation: {
        bn: 'আলাদা আলাদা কমান্ড জানা আর সেগুলোকে একটি নির্ভরযোগ্য অভ্যাসে রূপ দেওয়া আলাদা জিনিস। এই নির্দিষ্ট ক্রম মুখস্থ হয়ে গেলে আপনি দ্বিধা ছাড়াই যেকোনো দলে কাজ করতে পারবেন এবং main কখনো ভাঙবে না।',
        en: 'Knowing individual commands and turning them into a reliable habit are two different things. Once this specific order becomes muscle memory, you can work in any team without hesitation and main will never break.',
      },
      analogy: {
        bn: 'এটি রান্নাঘরের একটি recipe-র মতো নির্দিষ্ট ধাপ: উপকরণ নিন (pull), আলাদা পাত্রে রাঁধুন (branch), স্বাদ দেখুন (review), তারপর মূল হাঁড়িতে ঢালুন (merge)। ক্রম ঠিক রাখলে প্রতিবার ফল ভালো হয়।',
        en: 'It is like a kitchen recipe with set steps: gather ingredients (pull), cook in a separate pot (branch), taste-test (review), then pour into the main pot (merge). Keep the order and the result is good every time.',
      },
      syntax: [
        'git switch main && git pull        # 1. সর্বশেষ main',
        'git switch -c feature/profile      # 2. branch',
        '# 3. ...কাজ...',
        'git add . && git commit -m "add profile card"',
        'git push -u origin feature/profile # 4. push',
        '# 5. GitHub-এ PR খুলুন',
        '# 6. review + conflict থাকলে সমাধান',
        '# 7. Merge + Delete branch',
        'git switch main && git pull        # 8. local main হালনাগাদ',
      ].join('\n'),
      practicalExample: [
        '// একটি feature শেষ হওয়ার পর পরিষ্কার-পরিচ্ছন্নতা:',
        '$ git switch main',
        '$ git pull                 # merge-করা কাজ এখন local-এ',
        '$ git branch -d feature/profile   # merge হওয়া branch মুছুন',
        "Deleted branch feature/profile (was a17c930).",
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'পুরোনো main থেকে branch বানানো (আগে pull না করে)। এতে অপ্রয়োজনীয় conflict বাড়ে। branch বানানোর আগে সবসময় main pull করুন।',
          en: 'Branching off an outdated main (without pulling first). This causes needless conflicts. Always pull main before creating a branch.',
        },
        {
          bn: 'merge হয়ে যাওয়া branch জমিয়ে রাখা, ফলে branch তালিকা অগোছালো হয়। কাজ শেষে branch মুছে ফেলুন।',
          en: 'Hoarding merged branches, cluttering the branch list. Delete branches once their work is merged.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'gh.workflow.quiz',
  },
];

export const gitGithubExercises: Exercise[] = [
  {
    id: 'git.commits.ex1',
    lessonId: 'git.commits',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'শুধু index.html ফাইলটি staging area-তে আনুন, তারপর "add homepage" message দিয়ে commit করুন। দুটি কমান্ড লিখুন (প্রতি লাইনে একটি)।',
      en: 'Stage only the index.html file, then commit it with the message "add homepage". Write the two commands (one per line).',
    },
    starterCode: '# line 1: index.html stage করুন\n# line 2: "add homepage" message দিয়ে commit করুন',
    solution: 'git add index.html\ngit commit -m "add homepage"',
    hints: [
      { bn: 'একটি নির্দিষ্ট ফাইল stage করতে git add <file>।', en: 'Stage a specific file with git add <file>.' },
      { bn: 'message সহ commit করতে git commit -m "..."।', en: 'Commit with a message using git commit -m "...".' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'git.branching.ex1',
    lessonId: 'git.branching',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'একটি কমান্ডে "feature/login" নামে একটি নতুন branch তৈরি করুন এবং সেখানেই চলে যান (আধুনিক git switch ব্যবহার করুন)।',
      en: 'In a single command, create a new branch named "feature/login" and switch to it (use the modern git switch).',
    },
    starterCode: '# এক কমান্ডে branch বানিয়ে সেখানে যান / create + switch in one command',
    solution: 'git switch -c feature/login',
    hints: [
      { bn: 'git switch-এর সাথে একটি flag দিলে branch তৈরি + switch একসাথে হয়।', en: 'A flag on git switch creates and switches at once.' },
      { bn: '-c মানে "create"।', en: '-c means "create".' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'git.conflicts.ex1',
    lessonId: 'git.conflicts',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই ফাইলে একটি অসমাধানকৃত merge conflict আছে। সঠিক শিরোনাম "Sign in" রাখুন, সব conflict marker (<<<<<<<, =======, >>>>>>>) মুছে দিয়ে ফাইলটি ঠিক করুন।',
      en: 'This file has an unresolved merge conflict. Keep the correct heading "Sign in" and fix the file by removing all conflict markers (<<<<<<<, =======, >>>>>>>).',
    },
    starterCode: [
      'function LoginButton() {',
      '<<<<<<< HEAD',
      '  const label = "Login";',
      '=======',
      '  const label = "Sign in";',
      '>>>>>>> feature/login',
      '  return label;',
      '}',
    ].join('\n'),
    solution: ['function LoginButton() {', '  const label = "Sign in";', '  return label;', '}'].join('\n'),
    hints: [
      { bn: 'সঠিক লাইনটি (const label = "Sign in") রাখুন, বাকিটা মুছুন।', en: 'Keep the correct line (const label = "Sign in") and delete the rest.' },
      { bn: 'তিন ধরনের চিহ্নের একটিও ফাইলে থাকা যাবে না।', en: 'None of the three kinds of markers may remain in the file.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'git.undoing.ex1',
    lessonId: 'git.undoing',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'index.html-এ commit না-হওয়া পরিবর্তন ভুল হয়েছে, আপনি সেগুলো বাতিল করে ফাইলটিকে শেষ commit-এর অবস্থায় ফেরাতে চান — কোনো কিছু স্থায়ীভাবে মুছে না ফেলে নিরাপদ উপায়ে। সঠিক কমান্ডটি লিখুন।',
      en: 'Uncommitted changes in index.html are wrong and you want to discard them, returning the file to its last committed state — the safe way, without a destructive wipe of everything. Write the correct command.',
    },
    starterCode: '# index.html-এর unstaged পরিবর্তন বাতিল করুন / discard unstaged changes to index.html',
    solution: 'git restore index.html',
    hints: [
      { bn: 'একটি ফাইলের unstaged পরিবর্তন ফেরাতে আধুনিক কমান্ড git restore।', en: 'The modern command to revert a single file’s unstaged changes is git restore.' },
      { bn: 'reset --hard নয় — এটি একটি নির্দিষ্ট ফাইলের জন্য, নিরাপদ।', en: 'Not reset --hard — this targets one file and is safe.' },
    ],
    difficulty: 'medium',
  },
];

export const gitGithubQuizzes: Quiz[] = [
  {
    id: 'git.whatis.quiz',
    lessonId: 'git.whatis',
    questions: [
      {
        id: 'git.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'git add একটি পরিবর্তনকে কোথায় নিয়ে যায়?', en: 'Where does git add move a change to?' },
        options: [
          { bn: 'সরাসরি repository-তে (ইতিহাসে)', en: 'Directly into the repository (history)' },
          { bn: 'staging area-তে (পরবর্তী commit-এর জন্য)', en: 'Into the staging area (for the next commit)' },
          { bn: 'GitHub remote-এ', en: 'To the GitHub remote' },
          { bn: 'কোথাও না, শুধু মুছে দেয়', en: 'Nowhere, it just deletes it' },
        ],
        answer: 1,
        explanation: {
          bn: 'git add working tree-র পরিবর্তনকে staging area-তে আনে; commit তারপর সেটিকে repository-তে সংরক্ষণ করে।',
          en: 'git add moves a working-tree change into the staging area; commit then stores it in the repository.',
        },
        difficulty: 'easy',
      },
      {
        id: 'git.whatis.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'তিন জায়গার সঠিক ক্রম কোনটি?', en: 'What is the correct order of the three places?' },
        options: [
          { bn: 'repository → staging area → working tree', en: 'repository → staging area → working tree' },
          { bn: 'working tree → staging area → repository', en: 'working tree → staging area → repository' },
          { bn: 'staging area → working tree → repository', en: 'staging area → working tree → repository' },
          { bn: 'working tree → repository → staging area', en: 'working tree → repository → staging area' },
        ],
        answer: 1,
        explanation: {
          bn: 'আপনি working tree-তে edit করেন, git add দিয়ে staging area-তে আনেন, git commit দিয়ে repository-তে সংরক্ষণ করেন।',
          en: 'You edit in the working tree, git add to the staging area, and git commit into the repository.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'git.commits.quiz',
    lessonId: 'git.commits',
    questions: [
      {
        id: 'git.commits.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'commit করার আগে ঠিক কোন লাইনগুলো বদলেছে তা দেখতে কোন কমান্ড?', en: 'Which command shows exactly which lines changed before committing?' },
        options: [
          { bn: 'git log', en: 'git log' },
          { bn: 'git diff', en: 'git diff' },
          { bn: 'git clone', en: 'git clone' },
          { bn: 'git branch', en: 'git branch' },
        ],
        answer: 1,
        explanation: {
          bn: 'git diff লাইন-পর্যায়ে পরিবর্তন দেখায়; git log শুধু commit-এর তালিকা দেখায়।',
          en: 'git diff shows line-level changes; git log only lists commits.',
        },
        difficulty: 'easy',
      },
      {
        id: 'git.commits.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'git add . চালানোর আগে git status দেখা একটি ভালো অভ্যাস, যাতে ভুল ফাইল commit না হয়।', en: 'Checking git status before running git add . is a good habit so wrong files are not committed.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'git status আগে দেখলে .env বা build output-এর মতো অনিচ্ছাকৃত ফাইল commit হওয়া আটকানো যায়।',
          en: 'Checking git status first prevents accidentally committing unintended files like .env or build output.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'git.branching.quiz',
    lessonId: 'git.branching',
    questions: [
      {
        id: 'git.branching.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি নতুন branch বানিয়ে সঙ্গে সঙ্গে সেখানে যাওয়ার আধুনিক কমান্ড কোনটি?', en: 'Which is the modern command to create a new branch and switch to it at once?' },
        options: [
          { bn: 'git branch new-feature', en: 'git branch new-feature' },
          { bn: 'git switch -c new-feature', en: 'git switch -c new-feature' },
          { bn: 'git merge new-feature', en: 'git merge new-feature' },
          { bn: 'git push new-feature', en: 'git push new-feature' },
        ],
        answer: 1,
        explanation: {
          bn: 'git switch -c <name> branch তৈরি করে এবং সেখানে চলে যায়; git branch শুধু তৈরি করে, switch করে না।',
          en: 'git switch -c <name> creates the branch and switches to it; git branch only creates it without switching.',
        },
        difficulty: 'medium',
      },
      {
        id: 'git.branching.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'feature/login-কে main-এ merge করতে চাইলে আগে কোন branch-এ থাকা উচিত?', en: 'To merge feature/login into main, which branch should you be on first?' },
        options: [
          { bn: 'feature/login', en: 'feature/login' },
          { bn: 'main', en: 'main' },
          { bn: 'যেকোনো branch, কিছু যায় আসে না', en: 'Any branch, it does not matter' },
          { bn: 'একটি নতুন branch', en: 'A brand new branch' },
        ],
        answer: 1,
        explanation: {
          bn: 'git merge আপনি যে branch-এ আছেন তার ভেতরে অন্য branch টেনে আনে, তাই আগে main-এ switch করতে হয়।',
          en: 'git merge pulls the other branch into the one you are on, so you must switch to main first.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'git.conflicts.quiz',
    lessonId: 'git.conflicts',
    questions: [
      {
        id: 'git.conflicts.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি merge conflict কখন হয়?', en: 'When does a merge conflict happen?' },
        options: [
          { bn: 'যখন দুটি branch একই ফাইলের একই লাইন ভিন্নভাবে বদলায়', en: 'When two branches change the same line of the same file differently' },
          { bn: 'যখনই আপনি push করেন', en: 'Every time you push' },
          { bn: 'যখন একটি commit message ফাঁকা থাকে', en: 'When a commit message is empty' },
          { bn: 'যখন ইন্টারনেট সংযোগ নেই', en: 'When there is no internet connection' },
        ],
        answer: 0,
        explanation: {
          bn: 'একই লাইনে দুই রকম পরিবর্তন হলে Git নিজে সিদ্ধান্ত নিতে পারে না, তখন conflict দেখায়।',
          en: 'When the same line has two different changes, Git cannot decide, so it raises a conflict.',
        },
        difficulty: 'medium',
      },
      {
        id: 'git.conflicts.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'conflict সমাধানের পর ফাইলে একটি conflict marker (=======) রেখে দিলেও কোড ঠিকমতো চলবে।', en: 'After resolving a conflict, the code will still run fine even if one conflict marker (=======) is left in the file.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'একটিও marker থেকে গেলে তা বৈধ কোড নয় — সব marker (<<<<<<<, =======, >>>>>>>) মুছতে হবে।',
          en: 'Even one leftover marker is not valid code — all markers (<<<<<<<, =======, >>>>>>>) must be removed.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'git.undoing.quiz',
    lessonId: 'git.undoing',
    questions: [
      {
        id: 'git.undoing.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'কোন কমান্ড commit না-হওয়া সব কাজ স্থায়ীভাবে মুছে ফেলতে পারে (তাই সবচেয়ে বিপজ্জনক)?', en: 'Which command can permanently delete all uncommitted work (and is therefore the most dangerous)?' },
        options: [
          { bn: 'git stash', en: 'git stash' },
          { bn: 'git restore <file>', en: 'git restore <file>' },
          { bn: 'git reset --hard', en: 'git reset --hard' },
          { bn: 'git status', en: 'git status' },
        ],
        answer: 2,
        explanation: {
          bn: 'git reset --hard commit না-হওয়া পরিবর্তন মুছে দেয়; চালানোর আগে stash বা git status দিয়ে নিশ্চিত হওয়া উচিত।',
          en: 'git reset --hard discards uncommitted changes; before running it you should stash or confirm with git status.',
        },
        difficulty: 'hard',
      },
      {
        id: 'git.undoing.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'চলমান অসমাপ্ত কাজ না হারিয়ে সাময়িকভাবে সরিয়ে রাখতে কোন কমান্ড?', en: 'Which command temporarily sets aside in-progress work without losing it?' },
        options: [
          { bn: 'git stash', en: 'git stash' },
          { bn: 'git reset --hard', en: 'git reset --hard' },
          { bn: 'git commit', en: 'git commit' },
          { bn: 'git clone', en: 'git clone' },
        ],
        answer: 0,
        explanation: {
          bn: 'git stash কাজ নিরাপদে সরিয়ে রাখে; পরে git stash pop দিয়ে ফেরানো যায়।',
          en: 'git stash safely sets work aside; it can be restored later with git stash pop.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'gh.remotes.quiz',
    lessonId: 'gh.remotes',
    questions: [
      {
        id: 'gh.remotes.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'আপনার local commit-গুলো GitHub remote-এ পাঠাতে কোন কমান্ড?', en: 'Which command sends your local commits to the GitHub remote?' },
        options: [
          { bn: 'git pull', en: 'git pull' },
          { bn: 'git push', en: 'git push' },
          { bn: 'git add', en: 'git add' },
          { bn: 'git status', en: 'git status' },
        ],
        answer: 1,
        explanation: {
          bn: 'git push local commit remote-এ পাঠায়; git pull উল্টোটা করে (remote → local)।',
          en: 'git push sends local commits to the remote; git pull does the opposite (remote → local).',
        },
        difficulty: 'easy',
      },
      {
        id: 'gh.remotes.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'node_modules ও .env GitHub-এ push হওয়া আটকাতে কোন ফাইল ব্যবহার করবেন?', en: 'Which file do you use to keep node_modules and .env from being pushed to GitHub?' },
        options: [
          { bn: 'README.md', en: 'README.md' },
          { bn: 'package.json', en: 'package.json' },
          { bn: '.gitignore', en: '.gitignore' },
          { bn: 'index.html', en: 'index.html' },
        ],
        answer: 2,
        explanation: {
          bn: '.gitignore-এ তালিকাভুক্ত ফাইল/ফোল্ডার Git ট্র্যাক বা push করে না — গোপন তথ্য সুরক্ষিত থাকে।',
          en: 'Files/folders listed in .gitignore are not tracked or pushed by Git — keeping secrets safe.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'gh.pullrequests.quiz',
    lessonId: 'gh.pullrequests',
    questions: [
      {
        id: 'gh.pullrequests.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি pull request মূলত কী অনুরোধ করে?', en: 'What does a pull request essentially request?' },
        options: [
          { bn: 'একটি নতুন repository তৈরি করতে', en: 'To create a new repository' },
          { bn: 'একটি branch-এর পরিবর্তন অন্য branch-এ (যেমন main) merge করতে', en: 'To merge a branch’s changes into another branch (e.g. main)' },
          { bn: 'local ফাইল মুছে ফেলতে', en: 'To delete local files' },
          { bn: 'ইন্টারনেট ছাড়া কাজ করতে', en: 'To work without internet' },
        ],
        answer: 1,
        explanation: {
          bn: 'PR হলো "আমার branch-এর পরিবর্তন merge করুন" অনুরোধ, যা review-এর সুযোগ তৈরি করে।',
          en: 'A PR is a "please merge my branch’s changes" request that opens the door to review.',
        },
        difficulty: 'medium',
      },
      {
        id: 'gh.pullrequests.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'কাজ বা bug ট্র্যাক করার জন্য GitHub-এ যে টিকিট ব্যবহার করা হয় তার নাম কী? (এক শব্দ, ইংরেজিতে)', en: 'What is the GitHub ticket used to track work or bugs called? (one word, in English)' },
        options: [],
        answer: 'issue',
        explanation: {
          bn: 'issue হলো কাজ/বাগের টিকিট; PR-এ "Closes #<number>" লিখে এটিকে স্বয়ংক্রিয়ভাবে বন্ধ করা যায়।',
          en: 'An issue is a work/bug ticket; a PR can auto-close it by writing "Closes #<number>".',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'gh.workflow.quiz',
    lessonId: 'gh.workflow',
    questions: [
      {
        id: 'gh.workflow.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'feature-branch workflow-এ একটি নতুন branch বানানোর ঠিক আগে কোন ধাপটি সবচেয়ে ভালো অভ্যাস?', en: 'In the feature-branch workflow, which step is the best habit right before creating a new branch?' },
        options: [
          { bn: 'git reset --hard চালানো', en: 'Running git reset --hard' },
          { bn: 'main-এ গিয়ে git pull দিয়ে হালনাগাদ করা', en: 'Switching to main and updating it with git pull' },
          { bn: 'পুরোনো সব branch merge করা', en: 'Merging all old branches' },
          { bn: 'README মুছে ফেলা', en: 'Deleting the README' },
        ],
        answer: 1,
        explanation: {
          bn: 'হালনাগাদ main থেকে branch বানালে অপ্রয়োজনীয় conflict কমে এবং কাজ সর্বশেষ কোডের উপর দাঁড়ায়।',
          en: 'Branching from an up-to-date main reduces needless conflicts and builds on the latest code.',
        },
        difficulty: 'medium',
      },
      {
        id: 'gh.workflow.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'ছোট, কেন্দ্রীভূত pull request বড় PR-এর চেয়ে review করা সহজ এবং এতে bug কম লুকায়।', en: 'Small, focused pull requests are easier to review than large PRs, and bugs hide less in them.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'ছোট PR দ্রুত ও মনোযোগ দিয়ে review করা যায়, তাই ভুল আগেই ধরা পড়ে।',
          en: 'Small PRs can be reviewed quickly and carefully, so mistakes are caught earlier.',
        },
        difficulty: 'easy',
      },
    ],
  },
];
