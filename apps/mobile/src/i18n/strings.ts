import type { Language } from '@devora/shared';

/**
 * UI string dictionary. Bangla is authored naturally, not word-for-word (Section 4).
 * Content (lessons/quizzes) is localized separately via LocalizedText from @devora/shared.
 */
export const strings = {
  'app.name': { bn: 'Devora AI', en: 'Devora AI' },
  'app.tagline': {
    bn: 'তোমার ব্যক্তিগত AI Full-Stack মেন্টর',
    en: 'Your personal AI Full-Stack mentor',
  },

  // Tabs
  'tab.home': { bn: 'হোম', en: 'Home' },
  'tab.learn': { bn: 'শেখো', en: 'Learn' },
  'tab.practice': { bn: 'অনুশীলন', en: 'Practice' },
  'tab.projects': { bn: 'প্রজেক্ট', en: 'Projects' },
  'tab.mentor': { bn: 'মেন্টর', en: 'Mentor' },

  // Home
  'home.greeting.morning': { bn: 'শুভ সকাল', en: 'Good morning' },
  'home.greeting.afternoon': { bn: 'শুভ অপরাহ্ন', en: 'Good afternoon' },
  'home.greeting.evening': { bn: 'শুভ সন্ধ্যা', en: 'Good evening' },
  'home.continueLearning': { bn: 'শেখা চালিয়ে যাও', en: 'Continue learning' },
  'home.todaysGoal': { bn: 'আজকের লক্ষ্য', en: "Today's goal" },
  'home.streak': { bn: 'ডেইলি স্ট্রিক', en: 'Daily streak' },
  'home.days': { bn: 'দিন', en: 'days' },
  'home.recommended': { bn: 'সুপারিশকৃত', en: 'Recommended' },
  'home.weakArea': { bn: 'দুর্বল জায়গা', en: 'Weak area' },
  'home.plan.title': { bn: 'আজকের প্ল্যান', en: "Today's plan" },
  'home.plan.allDone': { bn: 'আজকের সব কাজ শেষ! 🎉', en: "You've finished today's plan! 🎉" },
  'home.plan.review': { bn: 'রিভিউ করো', en: 'Review due concepts' },
  'home.plan.reviewCount': { bn: 'টি রিভিউ বাকি', en: 'due' },
  'home.plan.reviewDone': { bn: 'কোনো রিভিউ বাকি নেই', en: 'No reviews due' },
  'home.plan.continue': { bn: 'পরের পাঠ শুরু করো', en: 'Continue to the next lesson' },
  'home.plan.continueDone': { bn: 'সব পাঠ শেষ', en: 'All lessons complete' },
  'home.plan.goal': { bn: 'আজকের লক্ষ্য পূরণ করো', en: "Reach today's goal" },
  'home.plan.practice': { bn: 'একটি চ্যালেঞ্জ অনুশীলন করো', en: 'Practice a challenge' },
  'home.plan.practiceDone': { bn: 'সব চ্যালেঞ্জ শেষ', en: 'All challenges solved' },

  // Review (spaced repetition)
  'review.title': { bn: 'রিভিউ', en: 'Review' },
  'review.subtitle': { bn: 'স্পেসড রিপিটিশন — ভুলে যাওয়ার আগে ঝালিয়ে নাও', en: 'Spaced repetition — refresh before you forget' },
  'review.allDone': { bn: 'দারুণ! এখন কোনো রিভিউ বাকি নেই। 🎉', en: 'All caught up — no reviews due. 🎉' },
  'review.open': { bn: 'পাঠ আবার দেখো', en: 'Reopen lesson' },
  'review.howWell': { bn: 'কতটা মনে ছিল?', en: 'How well did you recall it?' },
  'review.again': { bn: 'আবার', en: 'Again' },
  'review.hard': { bn: 'কঠিন', en: 'Hard' },
  'review.good': { bn: 'ভালো', en: 'Good' },
  'review.easy': { bn: 'সহজ', en: 'Easy' },
  'home.currentProject': { bn: 'চলমান প্রজেক্ট', en: 'Current project' },

  // Learn
  'learn.roadmap': { bn: 'রোডম্যাপ', en: 'Roadmap' },
  'learn.level': { bn: 'লেভেল', en: 'Level' },
  'learn.estimatedTime': { bn: 'আনুমানিক সময়', en: 'Estimated time' },
  'learn.minutes': { bn: 'মিনিট', en: 'min' },
  'learn.locked': { bn: 'লক', en: 'Locked' },
  'learn.start': { bn: 'শুরু করো', en: 'Start' },
  'learn.continue': { bn: 'চালিয়ে যাও', en: 'Continue' },
  'learn.completed': { bn: 'সম্পন্ন', en: 'Completed' },
  'learn.soon': { bn: 'কনটেন্ট শীঘ্রই', en: 'Content soon' },
  'learn.lessons': { bn: 'পাঠ', en: 'lessons' },

  // Lesson engine
  'lesson.markComplete': { bn: 'সম্পন্ন চিহ্নিত করো', en: 'Mark complete' },
  'lesson.completedBadge': { bn: 'সম্পন্ন ✓', en: 'Completed ✓' },
  'lesson.next': { bn: 'পরবর্তী পাঠ', en: 'Next lesson' },
  'lesson.finishModule': { bn: 'মডিউল শেষ', en: 'Finish module' },
  'lesson.xpEarned': { bn: 'XP অর্জন!', en: 'XP earned!' },
  'lesson.takeQuiz': { bn: 'কুইজ দাও', en: 'Take quiz' },
  'lesson.retakeQuiz': { bn: 'আবার কুইজ দাও', en: 'Retake quiz' },
  'lesson.quizPassed': { bn: 'কুইজ পাস ✓', en: 'Quiz passed ✓' },

  // Quiz engine
  'quiz.title': { bn: 'কুইজ', en: 'Quiz' },
  'quiz.question': { bn: 'প্রশ্ন', en: 'Question' },
  'quiz.of': { bn: '/', en: 'of' },
  'quiz.check': { bn: 'উত্তর যাচাই করো', en: 'Check answer' },
  'quiz.next': { bn: 'পরবর্তী', en: 'Next' },
  'quiz.seeResults': { bn: 'ফলাফল দেখো', en: 'See results' },
  'quiz.correct': { bn: 'সঠিক! 🎉', en: 'Correct! 🎉' },
  'quiz.incorrect': { bn: 'ঠিক হয়নি', en: 'Not quite' },
  'quiz.explanation': { bn: 'ব্যাখ্যা', en: 'Explanation' },
  'quiz.true': { bn: 'সত্য', en: 'True' },
  'quiz.false': { bn: 'মিথ্যা', en: 'False' },
  'quiz.answerPlaceholder': { bn: 'উত্তর লিখো…', en: 'Type your answer…' },
  'quiz.result': { bn: 'ফলাফল', en: 'Result' },
  'quiz.passed': { bn: 'অভিনন্দন, পাস! 🎉', en: 'Passed! 🎉' },
  'quiz.failed': { bn: 'আরেকবার চেষ্টা করো', en: 'Keep practicing' },
  'quiz.scoreLabel': { bn: 'স্কোর', en: 'Score' },
  'quiz.review': { bn: 'যেগুলো রিভিউ করা দরকার', en: 'To review' },
  'quiz.retry': { bn: 'আবার চেষ্টা করো', en: 'Try again' },
  'quiz.backToLesson': { bn: 'পাঠে ফেরো', en: 'Back to lesson' },
  'quiz.empty': { bn: 'এই পাঠে কোনো কুইজ নেই।', en: 'This lesson has no quiz.' },

  // Progress
  'progress.title': { bn: 'অগ্রগতি', en: 'Progress' },
  'progress.level': { bn: 'লেভেল', en: 'Level' },
  'progress.xp': { bn: 'XP', en: 'XP' },
  'progress.mastery': { bn: 'স্কিল মাস্টারি', en: 'Skill mastery' },
  'progress.lessonsDone': { bn: 'সম্পন্ন পাঠ', en: 'Lessons done' },
  'progress.longestStreak': { bn: 'দীর্ঘতম স্ট্রিক', en: 'Longest streak' },

  // Practice
  'practice.title': { bn: 'অনুশীলন', en: 'Practice' },
  'practice.quiz': { bn: 'কুইজ', en: 'Quiz' },
  'practice.coding': { bn: 'কোডিং', en: 'Coding' },
  'practice.debugging': { bn: 'ডিবাগিং', en: 'Debugging' },
  'practice.output': { bn: 'আউটপুট অনুমান', en: 'Output Prediction' },
  'practice.interview': { bn: 'ইন্টারভিউ', en: 'Interview' },
  'practice.flashcards': { bn: 'ফ্ল্যাশকার্ড', en: 'Flashcards' },
  'practice.subtitle': { bn: 'হাতে-কলমে চর্চা করো', en: 'Sharpen your skills hands-on' },
  'practice.challenges': { bn: 'চ্যালেঞ্জ', en: 'challenges' },
  'practice.quizzes': { bn: 'কুইজ', en: 'quizzes' },
  'practice.done': { bn: 'সম্পন্ন', en: 'done' },
  'practice.comingSoon': { bn: 'শীঘ্রই আসছে', en: 'Coming soon' },

  // Exercise engine
  'exercise.title': { bn: 'অনুশীলন', en: 'Exercise' },
  'exercise.yourCode': { bn: 'তোমার কোড', en: 'Your code' },
  'exercise.yourAnswer': { bn: 'তোমার উত্তর', en: 'Your answer' },
  'exercise.check': { bn: 'যাচাই করো', en: 'Check' },
  'exercise.hint': { bn: 'একটা হিন্ট দাও', en: 'Give me a hint' },
  'exercise.hintLabel': { bn: 'হিন্ট', en: 'Hint' },
  'exercise.noMoreHints': { bn: 'আর হিন্ট নেই', en: 'No more hints' },
  'exercise.showSolution': { bn: 'সমাধান দেখাও', en: 'Show solution' },
  'exercise.solution': { bn: 'সমাধান', en: 'Solution' },
  'exercise.correct': { bn: 'দারুণ! সঠিক ✅', en: 'Great! Correct ✅' },
  'exercise.incorrect': { bn: 'এখনো মেলেনি — হিন্ট নাও বা আবার চেষ্টা করো', en: "Not matching yet — try a hint or adjust" },
  'exercise.solved': { bn: 'সমাধান হয়েছে ✓', en: 'Solved ✓' },
  'exercise.reset': { bn: 'রিসেট', en: 'Reset' },
  'exercise.empty': { bn: 'কোনো অনুশীলন পাওয়া যায়নি।', en: 'No exercise found.' },
  'exercise.noExercises': { bn: 'এই ধরনের কোনো অনুশীলন নেই।', en: 'No exercises of this type yet.' },
  'exercise.openLesson': { bn: 'সংশ্লিষ্ট পাঠ', en: 'Related lesson' },

  // Projects
  'projects.title': { bn: 'প্রজেক্ট', en: 'Projects' },
  'projects.subtitle': { bn: 'শিখে যা বানাও', en: 'Build what you learn' },
  'projects.steps': { bn: 'ধাপ', en: 'steps' },
  'projects.locked': { bn: 'লক', en: 'Locked' },
  'projects.start': { bn: 'শুরু করো', en: 'Start building' },
  'projects.continue': { bn: 'চালিয়ে যাও', en: 'Continue' },
  'projects.completed': { bn: 'সম্পন্ন ✓', en: 'Completed ✓' },
  'projects.unlockHint': { bn: 'আনলক করতে আগের লেভেল শেষ করো', en: 'Finish the earlier levels to unlock' },
  'projects.goal': { bn: 'লক্ষ্য', en: 'Goal' },
  'projects.requirements': { bn: 'যা যা থাকতে হবে', en: 'Requirements' },
  'projects.tech': { bn: 'টেকনোলজি', en: 'Tech' },
  'projects.milestones': { bn: 'ধাপসমূহ', en: 'Milestones' },
  'projects.tips': { bn: 'মেন্টরের টিপস', en: 'Mentor tips' },
  'projects.done': { bn: 'সম্পন্ন', en: 'done' },
  'projects.celebrate': { bn: 'অভিনন্দন! প্রজেক্ট শেষ 🎉', en: 'Congrats! Project complete 🎉' },
  'projects.estimated': { bn: 'আনুমানিক সময়', en: 'Estimated' },
  'projects.empty': { bn: 'প্রজেক্ট পাওয়া যায়নি।', en: 'Project not found.' },

  // Mentor
  'mentor.title': { bn: 'AI মেন্টর', en: 'AI Mentor' },
  'mentor.askAnything': { bn: 'যেকোনো কিছু জিজ্ঞেস করো', en: 'Ask anything' },
  'mentor.explain': { bn: 'ব্যাখ্যা করো', en: 'Explain' },
  'mentor.debug': { bn: 'ডিবাগ করো', en: 'Debug' },
  'mentor.reviewCode': { bn: 'কোড রিভিউ', en: 'Review code' },
  'mentor.giveHint': { bn: 'হিন্ট দাও', en: 'Give hint' },
  'mentor.mockInterview': { bn: 'মক ইন্টারভিউ', en: 'Mock interview' },
  'mentor.subtitle': { bn: 'তোমার ব্যক্তিগত ফুল-স্ট্যাক মেন্টর', en: 'Your personal full-stack mentor' },
  'mentor.send': { bn: 'পাঠাও', en: 'Send' },
  'mentor.placeholder': { bn: 'মেন্টরকে জিজ্ঞেস করো…', en: 'Ask your mentor…' },
  'mentor.clear': { bn: 'কথোপকথন মুছো', en: 'Clear chat' },
  'mentor.thinking': { bn: 'মেন্টর ভাবছে…', en: 'Mentor is thinking…' },
  'mentor.emptyChat': {
    bn: 'একটি মোড বেছে নাও আর প্রশ্ন করো — আমি তোমার অগ্রগতি দেখে উত্তর দেব।',
    en: 'Pick a mode and ask — I answer based on your progress.',
  },
  'mentor.devNote': {
    bn: 'অফলাইন ডেমো মেন্টর — আসল AI backend যুক্ত হলে স্বয়ংক্রিয়ভাবে উন্নত হবে।',
    en: 'Offline demo mentor — upgrades automatically once the AI backend is connected.',
  },
  'mentor.anotherHint': { bn: 'আরেকটা হিন্ট', en: 'Another hint' },

  // Mentor — error states (shown when a request fails; never silent)
  'mentor.error.auth': {
    bn: 'তোমার সেশন শেষ হয়ে গেছে। মেন্টরকে প্রশ্ন করতে আবার সাইন ইন করো।',
    en: 'Your session has expired. Please sign in again to ask the mentor.',
  },
  'mentor.error.rateLimit': {
    bn: 'অনেক দ্রুত প্রশ্ন করছ। একটু পরে আবার চেষ্টা করো।',
    en: "You're sending questions too fast. Please try again shortly.",
  },
  'mentor.error.rateLimitWait': {
    bn: 'আবার চেষ্টা করা যাবে প্রায়',
    en: 'You can retry in about',
  },
  'mentor.error.seconds': { bn: 'সেকেন্ড', en: 'seconds' },
  'mentor.error.network': {
    bn: 'ইন্টারনেট সংযোগে সমস্যা। সংযোগ দেখে আবার চেষ্টা করো।',
    en: 'Network problem. Check your connection and try again.',
  },
  'mentor.error.provider': {
    bn: 'মেন্টর এই মুহূর্তে সাড়া দিতে পারছে না। আবার চেষ্টা করো।',
    en: 'The mentor could not respond right now. Please try again.',
  },
  'mentor.error.retry': { bn: 'আবার চেষ্টা করো', en: 'Retry' },
  'mentor.error.reauth': { bn: 'আবার সাইন ইন করো', en: 'Sign in again' },
  'mentor.error.dismiss': { bn: 'বন্ধ করো', en: 'Dismiss' },

  // Mentor — context card
  'mentor.context.title': { bn: 'মেন্টর যা জানে', en: 'What your mentor knows' },
  'mentor.context.lesson': { bn: 'বর্তমান পাঠ', en: 'Current lesson' },
  'mentor.context.project': { bn: 'বর্তমান প্রজেক্ট', en: 'Current project' },
  'mentor.context.weak': { bn: 'দুর্বল জায়গা', en: 'Weak areas' },
  'mentor.context.strong': { bn: 'শক্তিশালী জায়গা', en: 'Strong areas' },
  'mentor.context.mistakes': { bn: 'সাম্প্রতিক ভুল', en: 'Recent mistakes' },
  'mentor.context.level': { bn: 'লেভেল', en: 'Level' },
  'mentor.context.none': { bn: 'কিছু নেই', en: 'none' },

  // Mentor — modes
  'mentor.mode.teacher': { bn: 'শিক্ষক', en: 'Teacher' },
  'mentor.mode.socratic': { bn: 'সক্রেটিক', en: 'Socratic' },
  'mentor.mode.code_reviewer': { bn: 'কোড রিভিউয়ার', en: 'Code Reviewer' },
  'mentor.mode.debugger': { bn: 'ডিবাগার', en: 'Debugger' },
  'mentor.mode.project_mentor': { bn: 'প্রজেক্ট মেন্টর', en: 'Project Mentor' },
  'mentor.mode.interviewer': { bn: 'ইন্টারভিউয়ার', en: 'Interviewer' },
  'mentor.mode.career_mentor': { bn: 'ক্যারিয়ার মেন্টর', en: 'Career Mentor' },

  // Mentor — response section labels
  'mentor.resp.example': { bn: 'উদাহরণ', en: 'Example' },
  'mentor.resp.hint': { bn: 'হিন্ট', en: 'Hint' },
  'mentor.resp.nextStep': { bn: 'পরবর্তী ধাপ', en: 'Next step' },
  'mentor.resp.score': { bn: 'স্কোর', en: 'Score' },
  'mentor.resp.strengths': { bn: 'ভালো দিক', en: 'Strengths' },
  'mentor.resp.problems': { bn: 'সমস্যা', en: 'Problems' },
  'mentor.resp.improved': { bn: 'উন্নত সংস্করণ', en: 'Improved version' },
  'mentor.resp.why': { bn: 'কেন', en: 'Why' },
  'mentor.resp.suggestion': { bn: 'পরামর্শ', en: 'Suggestion' },
  'mentor.resp.followUps': { bn: 'ফলো-আপ', en: 'Follow-ups' },
  'mentor.resp.encouragement': { bn: 'উৎসাহ', en: 'Encouragement' },

  // Mentor — deep-link CTAs
  'mentor.askAboutLesson': { bn: 'এই পাঠ নিয়ে মেন্টরকে জিজ্ঞেস করো', en: 'Ask mentor about this lesson' },
  'mentor.reviewMyCode': { bn: 'আমার কোড রিভিউ করাও', en: 'Have mentor review my code' },

  // Offline / connectivity
  'offline.banner': { bn: 'তুমি অফলাইন — শেখা চালিয়ে যাও, সব লোকালি সেভ থাকছে', en: "You're offline — keep learning, everything is saved locally" },
  'offline.title': { bn: 'অফলাইন অ্যাক্সেস', en: 'Offline access' },
  'offline.contentReady': { bn: 'সব পাঠ ও অনুশীলন অফলাইনে পাওয়া যায়', en: 'All lessons and exercises are available offline' },
  'offline.status': { bn: 'সংযোগের অবস্থা', en: 'Connection status' },
  'offline.online': { bn: 'অনলাইন', en: 'Online' },
  'offline.offlineLabel': { bn: 'অফলাইন', en: 'Offline' },
  'offline.mentorNote': { bn: 'অন-ডিভাইস মেন্টর — অফলাইনেও কাজ করে', en: 'On-device mentor — works offline too' },

  // Common states (Section 33)
  'state.loading': { bn: 'লোড হচ্ছে…', en: 'Loading…' },
  'state.empty': { bn: 'এখানে এখনো কিছু নেই', en: 'Nothing here yet' },
  'state.error': { bn: 'কিছু একটা সমস্যা হয়েছে', en: 'Something went wrong' },
  'state.retry': { bn: 'আবার চেষ্টা করো', en: 'Retry' },
  'state.offline': { bn: 'তুমি অফলাইনে আছো', en: 'You are offline' },

  // Settings / language
  'settings.title': { bn: 'সেটিংস', en: 'Settings' },
  'settings.language': { bn: 'ভাষা', en: 'Language' },
  'settings.theme': { bn: 'থিম', en: 'Theme' },
  'settings.theme.light': { bn: 'লাইট', en: 'Light' },
  'settings.theme.dark': { bn: 'ডার্ক', en: 'Dark' },
  'settings.theme.system': { bn: 'সিস্টেম', en: 'System' },

  // Notifications / reminders
  'settings.reminders': { bn: 'দৈনিক রিমাইন্ডার', en: 'Daily reminder' },
  'settings.reminders.desc': {
    bn: 'প্রতিদিন শেখার কথা মনে করিয়ে দিতে একটি নোটিফিকেশন পাঠাই — পুরোটাই তোমার ডিভাইসে।',
    en: 'Get a daily nudge to keep your streak alive — scheduled right on your device.',
  },
  'settings.reminders.enable': { bn: 'রিমাইন্ডার চালু করো', en: 'Enable reminder' },
  'settings.reminders.time': { bn: 'রিমাইন্ডারের সময়', en: 'Reminder time' },
  'settings.reminders.denied': {
    bn: 'নোটিফিকেশনের অনুমতি দেওয়া হয়নি। ফোনের সেটিংস থেকে অনুমতি দাও।',
    en: 'Notification permission was denied. Enable it from your phone settings.',
  },
  'reminder.title': { bn: 'শেখার সময় হয়েছে! 📚', en: 'Time to learn! 📚' },
  'reminder.body': {
    bn: 'আজকের পাঠ শেষ করে স্ট্রিক ধরে রাখো। চলো শুরু করি!',
    en: "Finish today's lesson and keep your streak going. Let's go!",
  },

  // Admin / content management (internal)
  'admin.title': { bn: 'অ্যাডমিন টুলস', en: 'Admin tools' },
  'admin.open': { bn: 'কনটেন্ট টুলস খোলো', en: 'Open content tools' },
  'admin.internal': { bn: 'ইন্টারনাল', en: 'Internal' },
  'admin.subtitle': {
    bn: 'কারিকুলাম কনটেন্ট যাচাই ও ইনভেন্টরি (রিড-অনলি)।',
    en: 'Curriculum content validation & inventory (read-only).',
  },
  'admin.notAuthorized': {
    bn: 'এই পেজ শুধু অ্যাডমিনদের জন্য।',
    en: 'This page is for admins only.',
  },
  'admin.inventory': { bn: 'কনটেন্ট ইনভেন্টরি', en: 'Content inventory' },
  'admin.stat.modules': { bn: 'মডিউল', en: 'Modules' },
  'admin.stat.lessons': { bn: 'পাঠ', en: 'Lessons' },
  'admin.stat.exercises': { bn: 'অনুশীলন', en: 'Exercises' },
  'admin.stat.quizzes': { bn: 'কুইজ', en: 'Quizzes' },
  'admin.stat.questions': { bn: 'প্রশ্ন', en: 'Questions' },
  'admin.stat.projects': { bn: 'প্রজেক্ট', en: 'Projects' },
  'admin.byLevel': { bn: 'লেভেল অনুযায়ী', en: 'By level' },
  'admin.level': { bn: 'লেভেল', en: 'Level' },
  'admin.validation': { bn: 'কনটেন্ট যাচাই', en: 'Content validation' },
  'admin.revalidate': { bn: 'আবার যাচাই করো', en: 'Re-run validation' },
  'admin.healthy': { bn: 'সব কনটেন্ট ঠিক আছে ✅', en: 'All content looks healthy ✅' },
  'admin.errors': { bn: 'এরর', en: 'Errors' },
  'admin.warnings': { bn: 'ওয়ার্নিং', en: 'Warnings' },

  // Global error boundary
  'error.title': { bn: 'কিছু একটা সমস্যা হয়েছে', en: 'Something went wrong' },
  'error.message': {
    bn: 'অ্যাপে একটি অপ্রত্যাশিত সমস্যা হয়েছে। তোমার শেখার অগ্রগতি নিরাপদে সেভ আছে।',
    en: 'The app hit an unexpected problem. Your learning progress is safely saved.',
  },
  'error.retry': { bn: 'আবার চেষ্টা করো', en: 'Try again' },

  // Auth
  'auth.login': { bn: 'লগইন', en: 'Log in' },
  'auth.register': { bn: 'রেজিস্টার', en: 'Sign up' },
  'auth.logout': { bn: 'লগআউট', en: 'Log out' },
  'auth.name': { bn: 'নাম', en: 'Name' },
  'auth.email': { bn: 'ইমেইল', en: 'Email' },
  'auth.password': { bn: 'পাসওয়ার্ড', en: 'Password' },
  'auth.confirmPassword': { bn: 'পাসওয়ার্ড নিশ্চিত করো', en: 'Confirm password' },
  'auth.loginTitle': { bn: 'আবার স্বাগতম 👋', en: 'Welcome back 👋' },
  'auth.loginSubtitle': {
    bn: 'শেখা চালিয়ে যেতে লগইন করো।',
    en: 'Log in to keep learning.',
  },
  'auth.registerTitle': { bn: 'অ্যাকাউন্ট তৈরি করো', en: 'Create your account' },
  'auth.registerSubtitle': {
    bn: 'আজই তোমার full-stack যাত্রা শুরু করো।',
    en: 'Start your full-stack journey today.',
  },
  'auth.noAccount': { bn: 'অ্যাকাউন্ট নেই?', en: "Don't have an account?" },
  'auth.haveAccount': { bn: 'অ্যাকাউন্ট আছে?', en: 'Already have an account?' },
  'auth.forgotPassword': { bn: 'পাসওয়ার্ড ভুলে গেছ?', en: 'Forgot password?' },
  'auth.forgotTitle': { bn: 'পাসওয়ার্ড রিসেট', en: 'Reset password' },
  'auth.forgotSubtitle': {
    bn: 'তোমার ইমেইল দাও, রিসেট নির্দেশনা পাঠানো হবে।',
    en: "Enter your email and we'll send reset instructions.",
  },
  'auth.sendResetLink': { bn: 'রিসেট লিংক পাঠাও', en: 'Send reset link' },
  'auth.resetSent': {
    bn: 'যদি অ্যাকাউন্ট থাকে, রিসেট নির্দেশনা পাঠানো হয়েছে।',
    en: 'If an account exists, reset instructions have been sent.',
  },
  'auth.devNotice': {
    bn: 'ডেভ মোড: অ্যাকাউন্ট আপাতত শুধু এই ডিভাইসে সংরক্ষিত হয়।',
    en: 'Dev mode: accounts are stored on this device only for now.',
  },

  // Validation / auth errors
  'error.email': { bn: 'সঠিক ইমেইল দাও।', en: 'Enter a valid email.' },
  'error.password.min': {
    bn: 'পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।',
    en: 'Password must be at least 8 characters.',
  },
  'error.name.min': { bn: 'নাম কমপক্ষে ২ অক্ষরের হতে হবে।', en: 'Name must be at least 2 characters.' },
  'error.password.mismatch': { bn: 'পাসওয়ার্ড মিলছে না।', en: 'Passwords do not match.' },
  'error.invalidCredentials': {
    bn: 'ইমেইল বা পাসওয়ার্ড ভুল।',
    en: 'Invalid email or password.',
  },
  'error.emailTaken': { bn: 'এই ইমেইল আগে থেকেই ব্যবহৃত।', en: 'This email is already in use.' },
  'error.userNotFound': { bn: 'এই ইমেইলে কোনো অ্যাকাউন্ট নেই।', en: 'No account found for this email.' },
  'error.unknown': { bn: 'কিছু একটা সমস্যা হয়েছে।', en: 'Something went wrong.' },

  // Onboarding
  'onboarding.welcome': { bn: 'Devora AI-তে স্বাগতম', en: 'Welcome to Devora AI' },
  'onboarding.start': { bn: 'শুরু করো', en: 'Get started' },
  'onboarding.intro': {
    bn: 'শুরুতে ১২টি ছোট প্রশ্ন — এর ভিত্তিতে তোমার জন্য ব্যক্তিগত রোডম্যাপ তৈরি হবে।',
    en: '12 quick questions first — then we build a personalized roadmap just for you.',
  },
  'onboarding.next': { bn: 'পরবর্তী', en: 'Next' },
  'onboarding.back': { bn: 'পেছনে', en: 'Back' },
  'onboarding.finish': { bn: 'রোডম্যাপ তৈরি করো', en: 'Build my roadmap' },
  'onboarding.step': { bn: 'ধাপ', en: 'Step' },
  'onboarding.of': { bn: 'এর', en: 'of' },
  'onboarding.planTitle': { bn: 'তোমার ব্যক্তিগত রোডম্যাপ', en: 'Your personalized roadmap' },
  'onboarding.planSubtitle': {
    bn: 'তোমার উত্তরের ভিত্তিতে আমরা এখান থেকে শুরু করার পরামর্শ দিচ্ছি।',
    en: 'Based on your answers, here is where we recommend you start.',
  },
  'onboarding.startHere': { bn: 'এখান থেকে শুরু', en: 'Start here' },
  'onboarding.review': { bn: 'রিভিউ (ঐচ্ছিক)', en: 'Review (optional)' },
  'onboarding.levelsToLearn': { bn: 'যে লেভেলগুলো শিখবে', en: 'Levels to learn' },
  'onboarding.startLearning': { bn: 'শেখা শুরু করো', en: 'Start learning' },
} as const;

export type StringKey = keyof typeof strings;

export function translate(key: StringKey, language: Language): string {
  return strings[key][language];
}
