/* اللغتان: كل نص عربي ومقابله الإنجليزي، والتبديل بينهما أثناء اللعب */
/* لغتان في لعبة واحدة: كل نص له مقابل، والزر يبدل كل ما على الشاشة */
let LG = 0; /* 0 عربي، 1 إنجليزي */
const LKEY = 'aldor.lang',
  PAIR = new Map(),
  REG = [];
const tl = (a, e) => {
    PAIR.set(a, e);
    PAIR.set(e, a);
    return LG ? e : a;
  },
  swap = (t) => PAIR.get(t) || t;
const reg = (o, k, e) => {
  REG.push([o, k, o[k], e]);
  PAIR.set(o[k], e);
  PAIR.set(e, o[k]);
};
const EN = {
  SKILL: { calm: 'Calming people', ask: 'Finding the problem', limit: 'Saying no well', queue: 'Managing the queue' },
  TIP: {
    calm: 'Before any question, say in one sentence what the customer went through.',
    ask: 'Two short questions before any solution.',
    limit: 'Put the no and the other option in one sentence.',
    queue: 'Reassure the people waiting before they reach the red line.',
  },
  WHO: [
    ['Raises his voice', 'Make me wait one hour, and you’ll get to know me!'],
    ['Won’t explain', 'It doesn’t work. Why? How should I know!'],
    ['Wants an exception', 'Rules are for other people. I’m a loyal customer.'],
    ['All come at once', 'We’re all in a hurry, and we were here first!'],
  ],
  HOT: ['Questions? I’m angry right now!', 'Listen to me first, then ask!', 'Is this an interrogation?'],
  /* العميل: [الاسم، افتتاحه، [سؤالاك]، [إجابتاه]، [المعلومتان]، [تعاطفك، رده]، [[الحل، رده] ×3]] */
  C: {
    noha: [
      'Noha',
      'Hi. My new blender is really loud.',
      ['When did the noise start?', 'And when did you buy it?'],
      ['The very first day.', 'Three weeks ago. Here’s the receipt.'],
      ['Faulty from day one', 'Bought 3 weeks ago'],
      ['That noise must be annoying every morning.', 'Yes, it wakes up the whole house.'],
      [
        ['We’ll swap it now', 'That’s just what I hoped for. Thank you.'],
        ['Two-week repair', 'Repair a new blender? It was faulty from day one!'],
        ['Discount on another one', 'Buy another one? This one is three weeks old!'],
      ],
    ],
    munir: [
      'Munir',
      'A whole hour! My number went by and nobody called me!',
      ['What’s your number, please?', 'And what did you come in for?'],
      ['41. The screen jumped from 40 to 42.', 'To pick up my phone. I got a text that it’s ready.'],
      ['Screen skipped his number', 'His phone is ready'],
      ['You’re right. You waited an hour because of our mistake.', 'Finally, someone admits it.'],
      [
        ['Here’s your phone', 'Now that’s service. Thanks.'],
        ['Take a new number', 'A new number? I’ve been here an hour!'],
        ['File a complaint online', 'I don’t want a complaint form. I want my phone!'],
      ],
    ],
    umsara: [
      'Umm Sara',
      'A brand-new washer, and it arrived scratched! I paid full price!',
      ['Is the washer working well?', 'Would a replacement work for you?'],
      ['It works, but the scratch is right on the front.', 'And go ten days without one? I have four kids.'],
      ['Works fine, visible scratch', 'Can’t be without it'],
      ['You paid for a new washer. It should have arrived in perfect shape.', 'Exactly. That’s all I’m saying.'],
      [
        ['Keep it, and get money back', 'That’s fair. Thanks for listening.'],
        ['Replace it in 10 days', 'And how do I wash clothes for four kids?'],
        ['The scratch doesn’t matter', 'Would you accept that if it were yours?'],
      ],
    ],
    yousef: [
      'Yousef',
      'My order is a week late, and every day you say tomorrow!',
      ['When do you need it?', 'Which item did you order?'],
      ['Tonight. It’s a gift for my sister’s graduation.', 'The blue watch. I can see it on the shelf behind you!'],
      ['Needs it tonight', 'We have it in store'],
      ['A week late, and a new promise every day. You have every right to be upset.', 'Yes. I’m tired of hearing tomorrow.'],
      [
        ['Take it from the store now', 'Great. I’ll make it to the party.'],
        ['Two-day express shipping', 'Two days? The party is tonight!'],
        ['We’ll refund you', 'I don’t want money. I need a gift tonight!'],
      ],
    ],
    khaled: [
      'Khaled',
      'My bill went up this month, and I don’t know why.',
      ['Did you change your plan?', 'Did you get a message canceling the old one?'],
      ['I moved to a bigger plan a week ago.', 'No. I got a bill for both plans.'],
      ['Changed plans a week ago', 'Old plan is still active'],
      ['A higher bill with no explanation would worry anyone.', 'It does. Thanks for understanding.'],
      [
        ['Cancel the old plan and refund it', 'Clear and quick. Thank you.'],
        ['A smaller plan', 'But I need the bigger plan!'],
        ['Pay now, we’ll check later', 'Pay a bill I know is wrong?'],
      ],
    ],
    sami: [
      'Uncle Sami',
      'My phone won’t ring. My kids call and I don’t hear it.',
      ['Did you try turning up the volume?', 'Do you see a symbol on the screen?'],
      ['All the way up. No luck.', 'Yes, a little moon at the top.'],
      ['Volume is all the way up', 'Do Not Disturb is on'],
      ['It’s hard to miss calls from your kids.', 'They worry when I don’t answer.'],
      [
        ['Turn off Do Not Disturb', 'That’s it? Bless you.'],
        ['New speaker tomorrow', 'Leave my phone here? What if they call tonight?'],
        ['A newer phone', 'This was a gift from my daughter. I’m keeping it.'],
      ],
    ],
    layla: [
      'Layla',
      'My phone screen broke. Does the warranty cover it?',
      ['How did it break?', 'Did you add insurance when you bought it?'],
      ['I dropped it on the stairs.', 'Yes, and I forgot all about it!'],
      ['Broke in a fall', 'Has insurance she never used'],
      ['A broken screen is so frustrating.', 'Yes, especially on a new phone.'],
      [
        ['Fix it on your insurance', 'I didn’t know it was covered. Thanks.'],
        ['Fix it under warranty', 'But the warranty doesn’t cover drops, does it?'],
        ['Pay for a new screen', 'What about the insurance I paid for?'],
      ],
    ],
    rami: [
      'Rami',
      'I want to return these headphones and get my money back.',
      ['When did you buy them?', 'And what shape are they in?'],
      ['About a month and a half ago.', 'Like new, in the box. I just didn’t like them.'],
      ['45 days ago, the limit is 30', 'Like new, in the box'],
      ['It’s annoying to pay for something you don’t use.', 'Yes, and they weren’t cheap.'],
      [
        ['No refund, but an exchange', 'I didn’t know about the limit. An exchange works.'],
        ['That’s our policy', 'That’s it? No other option?'],
        ['A refund, just this once', 'You said yes, then the system said no! Are you wasting my time?'],
      ],
    ],
    huda: [
      'Huda',
      'I need my brother’s account balance. He’s traveling and asked me to check.',
      ['Do you have his written permission?', 'Why does he need it now?'],
      ['No, but I know his account number.', 'He has a bill to pay today.'],
      ['No written permission', 'A bill is due today'],
      ['I can see you’re trying to help him.', 'Yes, and he’s worried.'],
      [
        ['No, but he can pay in the app', 'We didn’t think of the app. I’ll call him.'],
        ['I’ll tell you, just between us', 'So you’d give my account to anyone who asks?'],
        ['Not allowed. Next!', 'I’m not a thief! Why talk to me like that?'],
      ],
    ],
    fahd: [
      'Fahd',
      'My friend got a discount last month. I want the same one now!',
      ['Do you know which offer it was?', 'And what would you like to buy?'],
      ['The back-to-school offer.', 'Two laptops, for my son and daughter.'],
      ['Offer ended 2 weeks ago', 'Buying two laptops'],
      ['Of course you want the price your friend got.', 'Exactly. Why him and not me?'],
      [
        ['No, but a deal on two laptops', 'That’s better than I expected.'],
        ['The price is the price', 'Then I’ll buy it somewhere else!'],
        ['The same old discount', 'You promised, then the system refused it!'],
      ],
    ],
  },
};
for (const k in SKILL) {
  reg(SKILL, k, EN.SKILL[k]);
  reg(TIP, k, EN.TIP[k]);
}
WHO.forEach((w, i) => {
  reg(w, 't', EN.WHO[i][0]);
  reg(w, 'say', EN.WHO[i][1]);
});
EN.HOT.forEach((t, i) => {
  reg(HOTASK, i, t);
  reg(HOTASKF, i, t);
});
for (const c of [WARM, ...POOL]) {
  const e = c.en || EN.C[c.id];
  c.nn = [c.n, e[0]];
  reg(c, 'n', e[0]);
  reg(c, 'open', e[1]);
  ['q', 'a', 'note', 'feel'].forEach((k, j) => e[j + 2].forEach((t, i) => reg(c[k], i, t)));
  e[6].forEach((f, i) => {
    reg(c.fix[i], 0, f[0]);
    reg(c.fix[i], 1, f[1]);
  });
}
function setLang(v, quiet) {
  LG = v ? 1 : 0;
  for (const [o, k, a, e] of REG) o[k] = LG ? e : a;
  const h = document.documentElement;
  h.lang = LG ? 'en' : 'ar';
  h.dir = LG ? 'ltr' : 'rtl';
  document.title = tl('الدور', 'The Queue');
  chromeUI();
  if (quiet) return;
  try {
    localStorage.setItem(LKEY, LG ? 'en' : 'ar');
  } catch (e) {}
  paintWall();
  paintShutter();
  relang();
}
/* ما يبقى على الشاشة طول الوقت: الشريط العلوي وأزراره */
function chromeUI() {
  for (const b of document.querySelectorAll('.lgb')) {
    b.textContent = b.id === 'lgc' ? tl('English', 'العربية') : tl('EN', 'ع');
    b.setAttribute('aria-label', tl('Switch to English', 'التبديل إلى العربية'));
    b.lang = LG ? 'ar' : 'en';
  }
  $('#nol').textContent = tl('الدور', 'Serving');
  $('#mute').setAttribute('aria-label', tl('كتم الصوت', 'Mute'));
  $('#stl').setAttribute('aria-label', tl('نجمة', 'stars'));
}
