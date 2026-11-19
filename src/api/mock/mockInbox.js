import { LIMITS } from '../../utils/constants';

/*
 * A simulated inbox for the "Scan demo inbox" page. Nothing here comes from a real email account:
 * senders use reserved example domains and the content is invented. `expected` is the label the
 * demo email was written to have, so the UI can show how often the model agrees.
 */

// Small seeded PRNG so the inbox is the same on every load.
const mulberry32 = (seed) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const rand = mulberry32(20261119);
const pick = (list) => list[Math.floor(rand() * list.length)];

const MONEY = ['£500', '£1,000', '£2,000', '$750', '£250', '$5,000'];
const PHONES = ['09061701461', '09050003311', '08712460324', '09066612345', '08000930705'];
const SHORTCODES = ['80086', '87121', '85023', '69669', '87131'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIMES = ['9 am', '11 am', '1 pm', '3 pm', '5 pm'];
const ROOMS = ['Room 204', 'Lab 3', 'Hall B', 'Room 118'];

const SPAM = [
  {
    from: ['Rewards Centre', 'winners@reward-centre.example'],
    subject: () => 'Congratulations! You have been selected',
    body: () =>
      `You have been selected as this week's WINNER. Claim your ${pick(MONEY)} cash prize now by calling ${pick(PHONES)}. Offer ends today!!`,
  },
  {
    from: ['Account Security', 'no-reply@secure-alerts.example'],
    subject: () => 'URGENT: Your account has been suspended',
    body: () =>
      'Your bank account has been suspended due to unusual activity. Click http://secure-login.example.net to verify your password now or lose access.',
  },
  {
    from: ['Mobile Upgrades', 'offers@mobile-deals.example'],
    subject: () => 'FREE camera mobile for you',
    body: () =>
      `You are entitled to a FREE camera mobile upgrade! Txt YES to ${pick(SHORTCODES)} now. Reply STOP to unsubscribe. £1.50/msg`,
  },
  {
    from: ['Gift Desk', 'gifts@voucher-desk.example'],
    subject: () => 'Claim your gift voucher',
    body: () =>
      `Claim your ${pick(MONEY)} gift voucher today. Limited offer, click www.claim-gift.example.com now!`,
  },
  {
    from: ['Quick Loans', 'apply@fastloan.example'],
    subject: () => 'Pre-approved: guaranteed loan',
    body: () =>
      `Guaranteed loan approval with no credit check. Call ${pick(PHONES)} now for exclusive low rates. Apply today!`,
  },
  {
    from: ['Prize Draw', 'draw@intl-lottery.example'],
    subject: () => 'You WON our international draw',
    body: () =>
      `WINNER!! Your email address won a ${pick(MONEY)} award in our international draw. Reply with your bank details to claim your cash prize.`,
  },
  {
    from: ['Members Club', 'bonus@members-club.example'],
    subject: () => 'Exclusive bonus waiting for you',
    body: () =>
      'Exclusive bonus cash for new members! Click the link to claim your FREE entry now. Limited places.',
  },
  {
    from: ['Tone Club', 'tones@ringtone-club.example'],
    subject: () => 'Your FREE ringtone',
    body: () =>
      `Get the latest ringtone FREE! Txt TONE to ${pick(SHORTCODES)}. £1.50/msg. Reply STOP to end.`,
  },
  {
    from: ['Chat Now', 'hello@date-chat.example'],
    subject: () => 'Someone wants to chat with you',
    body: () =>
      'Singles in your area want to chat now! Click www.date-now.example.com for FREE entry. Text CHAT to start.',
  },
  {
    from: ['Holiday Offers', 'travel@holiday-win.example'],
    subject: () => 'LAST CHANCE: win a FREE holiday',
    body: () =>
      `LAST CHANCE! Win a FREE holiday for two. Call ${pick(PHONES)} now to claim your entry!!!`,
  },
  {
    from: ['Card Services', 'service@credit-upgrade.example'],
    subject: () => 'Your credit limit has been increased',
    body: () =>
      'Your credit limit has been increased. Claim your bonus now at www.bonus-credit.example.net before this offer expires.',
  },
  {
    from: ['Parcel Delivery', 'track@parcel-fee.example'],
    subject: () => 'Your parcel is waiting',
    body: () =>
      'Customer service: your parcel is on hold. Pay the £1.99 delivery fee at http://parcel-fee.example.com to claim it today.',
  },
  {
    from: ['Crypto Profits', 'invest@crypto-gain.example'],
    subject: () => 'Guaranteed 300% returns',
    body: () =>
      'Guaranteed 300% returns in 7 days! Exclusive offer, click now to win cash. Limited spots available!!',
  },
  {
    from: ['Survey Rewards', 'survey@reward-survey.example'],
    subject: () => 'Complete a survey, get a reward',
    body: () =>
      `Answer 3 quick questions and claim a ${pick(MONEY)} shopping voucher. Click here now: www.quick-survey.example.org`,
  },
  {
    // Tricky: a polite scam with no typical spam words — a keyword model is likely to miss it.
    from: ['James Cole', 'j.cole@legal-office.example'],
    subject: () => 'Confidential business proposal',
    body: () =>
      'Dear friend, I am a lawyer handling the estate of a late client with no relatives. I need your help to transfer the funds and you will receive a share. Please keep this private.',
  },
];

const HAM = [
  {
    from: ['AI Course Instructor', 'instructor@university.example'],
    subject: () => `Class moved to ${pick(ROOMS)}`,
    body: () =>
      `Tomorrow's class is moved to ${pick(ROOMS)}. Please review the notes on Naive Bayes before we meet.`,
  },
  {
    from: ['Ali Hamza', 'ali.hamza@university.example'],
    subject: () => 'Dataset cleaned',
    body: () =>
      'Hey, I finished cleaning the dataset and removed the duplicates. Let me know if we can discuss it at the meeting tomorrow.',
  },
  {
    from: ['Mum', 'mum@family.example'],
    subject: () => 'Dinner tonight?',
    body: () => 'Are you coming home for dinner tonight? Let me know so I can cook. Love, Mum',
  },
  {
    from: ['Shahzaib Ali', 'shahzaib.ali@university.example'],
    subject: () => 'Model results',
    body: () =>
      'Thanks for the feedback. I will review the SVM and Naive Bayes results and send my notes later tonight.',
  },
  {
    from: ['Sara', 'sara@example.com'],
    subject: () => 'Lunch?',
    body: () => `Lunch tomorrow at ${pick(TIMES)}? Let me know if that works for you, ok?`,
  },
  {
    from: ['Abdullah Hasan', 'abdullah.hasan@university.example'],
    subject: () => 'Report draft ready',
    body: () =>
      'Sorry for the delay, the report draft is ready. Can we review it together after class?',
  },
  {
    from: ['University Library', 'library@university.example'],
    subject: () => 'Book due soon',
    body: () =>
      `Reminder: the book you borrowed is due on ${pick(DAYS)}. You can return it at the library desk.`,
  },
  {
    from: ['Hamid', 'hamid@example.com'],
    subject: () => 'Match later?',
    body: () => 'lol are you going to the match later? Come with us bro, see you at 6',
  },
  {
    from: ['Exam Office', 'exams@university.example'],
    subject: () => 'Final exam timetable',
    body: () =>
      'The final exam timetable has been published. Please check your class schedule and let us know about any clash.',
  },
  {
    from: ['Mansoor Ali', 'mansoor.ali@university.example'],
    subject: () => 'Testing plan shared',
    body: () =>
      'I have shared the testing plan for the project. Let me know your thoughts before the meeting.',
  },
  {
    from: ['Dad', 'dad@family.example'],
    subject: () => 'Call me',
    body: () =>
      'Call me when you get home, ok? Nothing urgent, just want to know how the exam went.',
  },
  {
    from: ['Hostel Office', 'hostel@university.example'],
    subject: () => 'Water supply notice',
    body: () => `Water supply will be off on ${pick(DAYS)} from 9 to 11. Sorry for the trouble.`,
  },
  {
    from: ['Usman', 'usman@example.com'],
    subject: () => 'Notes from class',
    body: () => "Can you send me the notes from today's class? I missed it, sorry. Thanks a lot!",
  },
  {
    from: ['Course Portal', 'portal@university.example'],
    subject: () => 'Assignment graded',
    body: () =>
      'Your assignment has been graded. Log in to the course portal to see the feedback from your teacher.',
  },
  {
    from: ['Aunt Rubina', 'rubina@family.example'],
    subject: () => 'Wedding photos',
    body: () => 'Haha, see the wedding photos I sent! Love you all, come visit soon.',
  },
  {
    from: ['Project Group', 'group@university.example'],
    subject: () => 'Meeting moved',
    body: () =>
      `Meeting moved to ${pick(TIMES)} tomorrow. Please bring your laptop and the project notes.`,
  },
  {
    from: ['Lab Assistant', 'lab.assistant@university.example'],
    subject: () => 'Good work in the lab',
    body: () => `Good work on the lab today. Please submit your code by ${pick(DAYS)} night.`,
  },
  {
    from: ['Online Store', 'orders@shop.example'],
    subject: () => 'Your order has shipped',
    body: () => 'Your order has shipped and will arrive tomorrow. Thanks for shopping with us.',
  },
  {
    from: ['Sports Society', 'sports@university.example'],
    subject: () => 'Practice tonight',
    body: () => 'Cricket practice is on tonight at 7. See you there, bring water!',
  },
  {
    from: ['Zainab', 'zainab@example.com'],
    subject: () => 'Thanks!',
    body: () => 'Thanks for helping me with the project yesterday. I owe you lunch!',
  },
  {
    from: ['Student Affairs', 'affairs@university.example'],
    subject: () => 'Society fair next week',
    body: () =>
      `The society fair is on ${pick(DAYS)} in the main hall. Come and see what clubs you can join.`,
  },
  {
    from: ['Bilal', 'bilal@example.com'],
    subject: () => 'Running late',
    body: () => "Sorry, I'm running a bit late. Will be there in 15 minutes, start without me.",
  },
  {
    // Tricky: a genuine email that uses spam-like words — likely a false positive.
    from: ['Student Society', 'events@university.example'],
    subject: () => 'FREE pizza at the society fair',
    body: () =>
      'FREE pizza for all members at the society fair! Claim your ticket at the desk, limited to the first 50 students.',
  },
];

const SPAM_COUNT = 28;

const build = () => {
  const items = [];
  for (let i = 0; i < LIMITS.INBOX_SIZE; i += 1) {
    const isSpam = i < SPAM_COUNT;
    const list = isSpam ? SPAM : HAM;
    const t = list[(isSpam ? i : i - SPAM_COUNT) % list.length];
    items.push({ t, expected: isSpam ? 'spam' : 'ham' });
  }

  // Fisher–Yates shuffle with the seeded RNG so spam is spread through the inbox.
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  let time = Date.now() - 20 * 60 * 1000;
  return items.map(({ t, expected }, index) => {
    const body = t.body();
    const email = {
      id: `demo-email-${String(index + 1).padStart(3, '0')}`,
      from: { name: t.from[0], email: t.from[1] },
      subject: t.subject(),
      body,
      snippet: body.length > 110 ? `${body.slice(0, 109).trimEnd()}…` : body,
      receivedAt: new Date(time).toISOString(),
      isRead: index >= 8,
      expected,
    };
    time -= Math.round((0.5 + rand() * 6) * 60 * 60 * 1000); // 30 min – 6.5 h apart
    return email;
  });
};

export const DEMO_EMAILS = Object.freeze(build());

/** The text sent to the classifier: subject + body (sender details are not used). */
export const emailToText = (email) => `${email.subject}\n${email.body}`;
