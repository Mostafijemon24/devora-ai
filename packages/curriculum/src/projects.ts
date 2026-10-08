import type { Project } from '@devora/shared';

/**
 * Guided, project-based builds for Levels 0–5 (Section 9).
 * Every step is actionable with a concrete checklist so progress is real,
 * not cosmetic. Content is authored naturally in bn + en.
 */
export const PROJECTS: Project[] = [
  {
    id: 'profile-card',
    slug: 'profile-card',
    skillId: 'frontend',
    level: 1,
    title: { bn: 'পার্সোনাল প্রোফাইল কার্ড', en: 'Personal Profile Card' },
    summary: {
      bn: 'শুধু HTML দিয়ে নিজের একটি পরিচয় কার্ড বানাও — ছবি, নাম, ছোট বায়ো আর স্কিলের তালিকা।',
      en: 'Build your own profile card with pure HTML — photo, name, a short bio and a skills list.',
    },
    difficulty: 'easy',
    estimatedMinutes: 45,
    prerequisites: ['html'],
    techTags: ['HTML', 'Semantic Tags', 'Accessibility'],
    requirements: [
      { bn: 'একটি সঠিক HTML ডকুমেন্ট কাঠামো থাকবে।', en: 'Has a valid HTML document structure.' },
      { bn: 'একটি ছবি থাকবে যার অর্থপূর্ণ alt লেখা আছে।', en: 'Includes an image with meaningful alt text.' },
      { bn: 'নাম, এক লাইনের পরিচয় ও অন্তত ৩টি স্কিলের তালিকা থাকবে।', en: 'Shows a name, a one-line intro and a list of at least 3 skills.' },
      { bn: 'একটি যোগাযোগ লিঙ্ক (email/GitHub) থাকবে।', en: 'Has a contact link (email or GitHub).' },
    ],
    steps: [
      {
        id: 'scaffold',
        title: { bn: 'পেজের কাঠামো তৈরি করো', en: 'Scaffold the page' },
        description: {
          bn: 'একটি নতুন index.html ফাইল বানিয়ে মৌলিক HTML boilerplate লেখো।',
          en: 'Create a new index.html file and write the basic HTML boilerplate.',
        },
        checklist: [
          { bn: '<!DOCTYPE html> ও <html lang="…"> যোগ করেছ', en: 'Added <!DOCTYPE html> and <html lang="…">' },
          { bn: '<head>-এ <title> ও meta charset দিয়েছ', en: 'Set <title> and meta charset in <head>' },
        ],
        snippet: '<!DOCTYPE html>\n<html lang="bn">\n  <head>\n    <meta charset="UTF-8" />\n    <title>My Profile</title>\n  </head>\n  <body></body>\n</html>',
      },
      {
        id: 'semantics',
        title: { bn: 'সেম্যান্টিক কাঠামো দাও', en: 'Add semantic structure' },
        description: {
          bn: 'কনটেন্টকে <main> আর <section>-এ গুছিয়ে রাখো — div দিয়ে সব না করে।',
          en: 'Organize the content inside <main> and <section> instead of only divs.',
        },
        checklist: [
          { bn: 'একটি <main> ব্যবহার করেছ', en: 'Used a single <main>' },
          { bn: 'প্রোফাইলের জন্য একটি <section> রেখেছ', en: 'Wrapped the profile in a <section>' },
        ],
      },
      {
        id: 'content',
        title: { bn: 'ছবি, নাম ও বায়ো যোগ করো', en: 'Add photo, name and bio' },
        description: {
          bn: 'একটি <img> (alt সহ), একটি <h1> নাম আর একটি <p> বায়ো লেখো।',
          en: 'Add an <img> with alt, an <h1> name and a <p> bio.',
        },
        checklist: [
          { bn: '<img>-এ অর্থপূর্ণ alt আছে', en: '<img> has meaningful alt text' },
          { bn: '<h1>-এ তোমার নাম আছে', en: '<h1> contains your name' },
          { bn: 'এক লাইনের পরিচয় <p>-তে আছে', en: 'A one-line intro is in a <p>' },
        ],
      },
      {
        id: 'skills-contact',
        title: { bn: 'স্কিল তালিকা ও যোগাযোগ লিঙ্ক', en: 'Skills list and contact link' },
        description: {
          bn: 'একটি <ul>-এ স্কিলগুলো আর একটি <a>-তে email/GitHub লিঙ্ক দাও।',
          en: 'Add your skills in a <ul> and a contact <a> for email/GitHub.',
        },
        checklist: [
          { bn: '<ul> + <li> দিয়ে অন্তত ৩টি স্কিল দিয়েছ', en: 'Listed at least 3 skills with <ul> + <li>' },
          { bn: 'একটি কাজ করা <a href> লিঙ্ক আছে', en: 'Added one working <a href> link' },
        ],
      },
    ],
    tips: [
      { bn: 'div দিয়ে সব না মুড়ে অর্থপূর্ণ ট্যাগ ব্যবহার করলে accessibility ও SEO দুটোই ভালো হয়।', en: 'Using meaningful tags instead of wrapping everything in divs helps both accessibility and SEO.' },
      { bn: 'alt লেখা মানে "ছবিতে কী আছে" — সাজসজ্জার ছবিতে খালি alt="" দাও।', en: 'alt describes "what the image shows" — use alt="" for purely decorative images.' },
    ],
  },
  {
    id: 'responsive-landing',
    slug: 'responsive-landing',
    skillId: 'frontend',
    level: 4,
    title: { bn: 'রেসপনসিভ ল্যান্ডিং পেজ', en: 'Responsive Landing Page' },
    summary: {
      bn: 'Tailwind দিয়ে একটি প্রোডাক্ট ল্যান্ডিং পেজ বানাও যা মোবাইল থেকে ডেস্কটপ — সব জায়গায় সুন্দর দেখায়।',
      en: 'Build a product landing page with Tailwind that looks great from mobile to desktop.',
    },
    difficulty: 'medium',
    estimatedMinutes: 90,
    prerequisites: ['tailwind-css'],
    techTags: ['Tailwind', 'Flexbox', 'Responsive', 'Mobile-first'],
    requirements: [
      { bn: 'একটি hero সেকশন (headline, sub-text, button) থাকবে।', en: 'Has a hero section (headline, sub-text, button).' },
      { bn: 'একটি responsive nav bar থাকবে।', en: 'Has a responsive nav bar.' },
      { bn: 'অন্তত ৩টি ফিচার কার্ড grid/flex-এ সাজানো থাকবে।', en: 'Shows at least 3 feature cards in a grid/flex layout.' },
      { bn: 'মোবাইল ও ডেস্কটপ — দুই আকারেই পরিষ্কার দেখাবে।', en: 'Reads cleanly on both mobile and desktop widths.' },
    ],
    steps: [
      {
        id: 'nav',
        title: { bn: 'নেভিগেশন বার', en: 'Navigation bar' },
        description: {
          bn: 'লোগো ও কিছু লিঙ্ক দিয়ে একটি top nav বানাও; ছোট পর্দায় লিঙ্কগুলো লুকানোর কথা ভাবো।',
          en: 'Create a top nav with a logo and a few links; plan to collapse links on small screens.',
        },
        checklist: [
          { bn: 'flex দিয়ে logo ও links পাশাপাশি রেখেছ', en: 'Placed logo and links side by side with flex' },
          { bn: 'md: breakpoint-এ layout বদলেছ', en: 'Adjusted layout at the md: breakpoint' },
        ],
      },
      {
        id: 'hero',
        title: { bn: 'হিরো সেকশন', en: 'Hero section' },
        description: {
          bn: 'বড় headline, এক-দুই লাইন বর্ণনা আর একটি call-to-action button দাও।',
          en: 'Add a bold headline, a one-or-two-line description and a call-to-action button.',
        },
        checklist: [
          { bn: 'responsive font-size ব্যবহার করেছ (যেমন text-3xl md:text-5xl)', en: 'Used responsive font sizes (e.g. text-3xl md:text-5xl)' },
          { bn: 'একটি স্পষ্ট CTA button আছে', en: 'Added a clear CTA button' },
        ],
      },
      {
        id: 'features',
        title: { bn: 'ফিচার কার্ড grid', en: 'Feature cards grid' },
        description: {
          bn: 'অন্তত ৩টি কার্ড বানাও — মোবাইলে এক কলাম, বড় পর্দায় তিন কলাম।',
          en: 'Build at least 3 cards — one column on mobile, three columns on larger screens.',
        },
        checklist: [
          { bn: 'grid-cols-1 md:grid-cols-3 ব্যবহার করেছ', en: 'Used grid-cols-1 md:grid-cols-3' },
          { bn: 'কার্ডে padding ও gap দিয়েছ', en: 'Gave the cards padding and gap' },
        ],
      },
      {
        id: 'polish',
        title: { bn: 'স্পেসিং ও পালিশ', en: 'Spacing and polish' },
        description: {
          bn: 'consistent spacing, rounded corners আর (ঐচ্ছিক) dark mode দিয়ে শেষ পালিশ দাও।',
          en: 'Finish with consistent spacing, rounded corners and (optionally) dark mode.',
        },
        checklist: [
          { bn: 'section-গুলোর মধ্যে consistent spacing আছে', en: 'Spacing between sections is consistent' },
          { bn: 'মোবাইল ও ডেস্কটপ দুটোই যাচাই করেছ', en: 'Checked both mobile and desktop widths' },
        ],
      },
    ],
    tips: [
      { bn: 'Tailwind mobile-first: আগে ছোট পর্দার style, তারপর md:/lg: দিয়ে বড় পর্দা সাজাও।', en: 'Tailwind is mobile-first: style the small screen first, then layer md:/lg: for larger screens.' },
    ],
  },
  {
    id: 'tip-calculator',
    slug: 'tip-calculator',
    skillId: 'javascript',
    level: 5,
    title: { bn: 'টিপ ক্যালকুলেটর', en: 'Tip Calculator' },
    summary: {
      bn: 'JavaScript দিয়ে একটি ইন্টারেক্টিভ টিপ ক্যালকুলেটর — বিল আর টিপ শতাংশ দিলে মাথাপিছু খরচ দেখাবে।',
      en: 'Build an interactive tip calculator in JavaScript — enter a bill and tip % to get the per-person total.',
    },
    difficulty: 'medium',
    estimatedMinutes: 75,
    prerequisites: ['javascript'],
    techTags: ['JavaScript', 'Functions', 'DOM-lite', 'Numbers'],
    requirements: [
      { bn: 'বিলের পরিমাণ ও টিপ শতাংশ ইনপুট নেবে।', en: 'Takes a bill amount and a tip percentage as input.' },
      { bn: 'মোট টিপ ও সর্বমোট হিসাব করবে।', en: 'Computes the total tip and grand total.' },
      { bn: 'ব্যক্তি সংখ্যা দিয়ে মাথাপিছু ভাগ করবে।', en: 'Splits the total per person by a people count.' },
      { bn: 'ভুল/খালি ইনপুট নিরাপদভাবে সামলাবে।', en: 'Handles invalid or empty input safely.' },
    ],
    steps: [
      {
        id: 'inputs',
        title: { bn: 'ইনপুট মানগুলো ঠিক করো', en: 'Model the inputs' },
        description: {
          bn: 'bill, tipPercent আর people — তিনটি মানকে ভ্যারিয়েবলে রাখো (const/let বুঝে)।',
          en: 'Hold bill, tipPercent and people in variables (choose const/let wisely).',
        },
        checklist: [
          { bn: 'তিনটি ইনপুট মানের নাম ঠিক করেছ', en: 'Named the three input values' },
          { bn: 'সংখ্যায় রূপান্তর (Number/parseFloat) করেছ', en: 'Converted inputs to numbers (Number/parseFloat)' },
        ],
        snippet: 'const bill = Number(billInput);\nconst tipPercent = Number(tipInput);\nconst people = Number(peopleInput) || 1;',
      },
      {
        id: 'calc',
        title: { bn: 'হিসাবের ফাংশন', en: 'Calculation function' },
        description: {
          bn: 'একটি function লেখো যা টিপ ও সর্বমোট ফেরত দেয়।',
          en: 'Write a function that returns the tip and the grand total.',
        },
        checklist: [
          { bn: 'tip = bill * tipPercent / 100 হিসাব করেছ', en: 'Computed tip = bill * tipPercent / 100' },
          { bn: 'একটি function থেকে ফল return করেছ', en: 'Returned the result from a function' },
        ],
      },
      {
        id: 'split',
        title: { bn: 'মাথাপিছু ভাগ', en: 'Split per person' },
        description: {
          bn: 'সর্বমোটকে people দিয়ে ভাগ করে মাথাপিছু খরচ বের করো।',
          en: 'Divide the grand total by people to get the per-person amount.',
        },
        checklist: [
          { bn: 'people = 0 হলে crash এড়িয়েছ', en: 'Avoided a crash when people = 0' },
          { bn: 'ফলাফল ২ দশমিকে দেখিয়েছ (toFixed(2))', en: 'Displayed the result to 2 decimals (toFixed(2))' },
        ],
      },
      {
        id: 'validate',
        title: { bn: 'ইনপুট যাচাই', en: 'Validate input' },
        description: {
          bn: 'খালি বা ঋণাত্মক মান এলে ব্যবহারকারীকে বোধগম্য বার্তা দাও।',
          en: 'Give the user a clear message for empty or negative values.',
        },
        checklist: [
          { bn: 'NaN / negative ইনপুট ধরেছ', en: 'Caught NaN / negative input' },
          { bn: 'একটি বন্ধুসুলভ error বার্তা দেখিয়েছ', en: 'Showed a friendly error message' },
        ],
      },
    ],
    tips: [
      { bn: 'হিসাবের লজিক একটি pure function-এ রাখলে পরে সহজে টেস্ট করা যায়।', en: 'Keeping the calculation in a pure function makes it easy to test later.' },
      { bn: '0 একটি বৈধ bill হতে পারে — তাই "খালি" আর "শূন্য" আলাদা করে ভাবো।', en: '0 can be a valid bill — so treat "empty" and "zero" as different cases.' },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
