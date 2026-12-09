// app/tools/whatsapp-link-generator/wa.ts — link building, number checks and message suggestions.
// Pure functions, no network. The "AI" step is honest: suggestions come from tested templates in four
// languages, and "Improve with AI" hands a ready prompt to ChatGPT or Claude (the user's own account).
// Nothing typed here is stored or sent anywhere by Bizgenix AI.

export type Lang = 'en' | 'hi' | 'hinglish' | 'gu';
export type Purpose = 'enquiry' | 'order' | 'booking' | 'support' | 'payment';
export type Tone = 'friendly' | 'formal';

export const LANGS: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी (Hindi)' },
  { id: 'hinglish', label: 'Hinglish' },
  { id: 'gu', label: 'ગુજરાતી (Gujarati)' },
];
export const PURPOSES: { id: Purpose; label: string }[] = [
  { id: 'enquiry', label: 'Enquiries' },
  { id: 'order', label: 'Orders' },
  { id: 'booking', label: 'Appointments or bookings' },
  { id: 'support', label: 'Customer support' },
  { id: 'payment', label: 'Payments' },
];
export const BUSINESS_TYPES = ['Shop or showroom', 'Restaurant or cafe', 'Clinic or doctor', 'Real estate', 'Manufacturer or supplier', 'Coaching or school', 'Agency or services', 'CA or professional firm', 'Other'] as const;

/* ---------- number and link ---------- */

export type NumberCheck = { ok: true; digits: string } | { ok: false; error: string };

/** Country code without "+", local number in any format. Returns E.164 digits without "+". */
export function checkNumber(countryCode: string, local: string): NumberCheck {
  const cc = countryCode.replace(/\D/g, '');
  let n = local.replace(/\D/g, '');
  if (!cc) return { ok: false, error: 'Choose a country code.' };
  if (n.startsWith(cc) && n.length > 10) n = n.slice(cc.length); // pasted with country code
  n = n.replace(/^0+/, '');                                        // trunk zero
  if (cc === '91') {
    if (!/^[6-9]\d{9}$/.test(n)) return { ok: false, error: 'An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9.' };
  } else if (n.length < 6 || cc.length + n.length > 15) {
    return { ok: false, error: 'That number looks too short or too long. Check it and the country code.' };
  }
  return { ok: true, digits: cc + n };
}

/** https://wa.me/<digits>?text=<message>. With no number, wa.me/?text= lets the sender pick a contact. */
export function waLink(digits: string | null, message: string): string {
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  const text = message.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** A small floating "Chat on WhatsApp" button for any website. Text only, no logo. */
export function buttonSnippet(link: string, label = 'Chat on WhatsApp'): string {
  const safe = link.replace(/"/g, '&quot;');
  return `<a href="${safe}" target="_blank" rel="noopener" style="position:fixed;right:20px;bottom:20px;z-index:9999;background:#25D366;color:#073b1f;font:600 15px/1 system-ui,sans-serif;padding:14px 18px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.18)">${label}</a>`;
}

/* ---------- message suggestions ---------- */

export type Input = { business: string; offering?: string; hours?: string; purpose: Purpose; tone: Tone; lang: Lang };
export type Suggestions = { prefilled: string; greeting: string; away: string; quickReplies: { shortcut: string; text: string }[] };

const OFFERING: Record<Lang, string> = { en: 'products and services', hi: 'प्रोडक्ट्स और सर्विसेज़', hinglish: 'products aur services', gu: 'પ્રોડક્ટ્સ અને સર્વિસ' };

const PREFILLED: Record<Lang, Record<Purpose, string>> = {
  en: {
    enquiry: 'Hi {b}, I would like to know more about your {o}.',
    order: 'Hi {b}, I want to place an order.',
    booking: 'Hi {b}, I would like to book an appointment.',
    support: 'Hi {b}, I need help with my order or service.',
    payment: 'Hi {b}, I want to share my payment details.',
  },
  hi: {
    enquiry: 'नमस्ते {b}, मुझे {o} के बारे में जानकारी चाहिए।',
    order: 'नमस्ते {b}, मुझे ऑर्डर देना है।',
    booking: 'नमस्ते {b}, मुझे अपॉइंटमेंट बुक करना है।',
    support: 'नमस्ते {b}, मुझे अपने ऑर्डर या सर्विस के बारे में मदद चाहिए।',
    payment: 'नमस्ते {b}, मुझे पेमेंट की जानकारी भेजनी है।',
  },
  hinglish: {
    enquiry: 'Hi {b}, mujhe {o} ke baare mein jaankari chahiye.',
    order: 'Hi {b}, mujhe order dena hai.',
    booking: 'Hi {b}, mujhe appointment book karna hai.',
    support: 'Hi {b}, mujhe apne order ya service ke baare mein help chahiye.',
    payment: 'Hi {b}, mujhe payment ki details share karni hai.',
  },
  gu: {
    enquiry: 'નમસ્તે {b}, મને {o} વિશે માહિતી જોઈએ છે.',
    order: 'નમસ્તે {b}, મારે ઓર્ડર આપવો છે.',
    booking: 'નમસ્તે {b}, મારે એપોઇન્ટમેન્ટ બુક કરવી છે.',
    support: 'નમસ્તે {b}, મારે મારા ઓર્ડર અથવા સર્વિસ વિશે મદદ જોઈએ છે.',
    payment: 'નમસ્તે {b}, મારે પેમેન્ટની વિગતો મોકલવી છે.',
  },
};

const OPENER: Record<Lang, Record<Tone, string>> = {
  en: { friendly: 'Hi! Thanks for messaging {b}.', formal: 'Thank you for contacting {b}.' },
  hi: { friendly: 'नमस्ते! {b} को मैसेज करने के लिए धन्यवाद।', formal: 'नमस्कार! {b} से संपर्क करने के लिए धन्यवाद।' },
  hinglish: { friendly: 'Namaste! {b} ko message karne ke liye thank you.', formal: 'Namaskar! {b} se contact karne ke liye dhanyavaad.' },
  gu: { friendly: 'નમસ્તે! {b}ને મેસેજ કરવા બદલ આભાર.', formal: 'નમસ્કાર! {b}નો સંપર્ક કરવા બદલ આભાર.' },
};

const ASK: Record<Lang, Record<Purpose, string>> = {
  en: {
    enquiry: 'Tell us what you are looking for and we will share details and rates.',
    order: 'Send the item name and quantity, and we will confirm availability and delivery.',
    booking: 'Share your preferred date and time, and we will confirm your slot.',
    support: 'Share your order number or a photo of the issue, and our team will help you.',
    payment: 'Share the payment screenshot or UTR number, and we will confirm receipt.',
  },
  hi: {
    enquiry: 'बताइए आपको क्या चाहिए, हम आपको जानकारी और रेट भेज देंगे।',
    order: 'आइटम का नाम और मात्रा भेजिए, हम उपलब्धता और डिलीवरी कन्फर्म करेंगे।',
    booking: 'अपनी पसंद की तारीख और समय भेजिए, हम आपका स्लॉट कन्फर्म करेंगे।',
    support: 'अपना ऑर्डर नंबर या समस्या की फ़ोटो भेजिए, हमारी टीम आपकी मदद करेगी।',
    payment: 'पेमेंट का स्क्रीनशॉट या UTR नंबर भेजिए, हम पेमेंट मिलने की पुष्टि करेंगे।',
  },
  hinglish: {
    enquiry: 'Batayiye aapko kya chahiye, hum details aur rates bhej denge.',
    order: 'Item ka naam aur quantity bhejiye, hum availability aur delivery confirm karenge.',
    booking: 'Apni pasand ki date aur time bhejiye, hum aapka slot confirm karenge.',
    support: 'Apna order number ya problem ki photo bhejiye, hamari team aapki help karegi.',
    payment: 'Payment ka screenshot ya UTR number bhejiye, hum payment milne ka confirmation denge.',
  },
  gu: {
    enquiry: 'તમારે શું જોઈએ છે તે જણાવો, અમે વિગતો અને ભાવ મોકલીશું.',
    order: 'આઇટમનું નામ અને જથ્થો મોકલો, અમે સ્ટોક અને ડિલિવરી કન્ફર્મ કરીશું.',
    booking: 'તમારી પસંદગીની તારીખ અને સમય મોકલો, અમે તમારો સ્લોટ કન્ફર્મ કરીશું.',
    support: 'તમારો ઓર્ડર નંબર અથવા સમસ્યાનો ફોટો મોકલો, અમારી ટીમ તમારી મદદ કરશે.',
    payment: 'પેમેન્ટનો સ્ક્રીનશોટ અથવા UTR નંબર મોકલો, અમે પેમેન્ટ મળ્યાની પુષ્ટિ કરીશું.',
  },
};

const HOURS: Record<Lang, string> = { en: 'Our hours: {h}.', hi: 'हमारा समय: {h}।', hinglish: 'Hamara time: {h}.', gu: 'અમારો સમય: {h}.' };

const AWAY: Record<Lang, { withHours: string; noHours: string }> = {
  en: { withHours: 'Thanks for your message. We are closed right now and will reply during working hours ({h}).', noHours: 'Thanks for your message. We are away right now and will reply as soon as we are back.' },
  hi: { withHours: 'आपके मैसेज के लिए धन्यवाद। अभी हम उपलब्ध नहीं हैं, काम के समय ({h}) में जवाब देंगे।', noHours: 'आपके मैसेज के लिए धन्यवाद। अभी हम उपलब्ध नहीं हैं, जल्द ही जवाब देंगे।' },
  hinglish: { withHours: 'Message ke liye thank you. Abhi hum available nahi hain, working hours ({h}) mein reply karenge.', noHours: 'Message ke liye thank you. Abhi hum available nahi hain, jaldi hi reply karenge.' },
  gu: { withHours: 'તમારા મેસેજ બદલ આભાર. અત્યારે અમે ઉપલબ્ધ નથી, કામના સમય ({h}) દરમિયાન જવાબ આપીશું.', noHours: 'તમારા મેસેજ બદલ આભાર. અત્યારે અમે ઉપલબ્ધ નથી, થોડી જ વારમાં જવાબ આપીશું.' },
};

const QUICK: Record<Lang, [string, string, string]> = {
  en: ['Thank you! We have noted this and will get back to you shortly.', 'Could you share your name, city and what you need, so we can help you faster?', 'Would you prefer a call? Share a good time and our team will call you.'],
  hi: ['धन्यवाद! हमने नोट कर लिया है, जल्द ही आपको जवाब देंगे।', 'कृपया अपना नाम, शहर और ज़रूरत बताइए, ताकि हम जल्दी मदद कर सकें।', 'क्या आप कॉल पर बात करना चाहेंगे? सही समय बताइए, हमारी टीम आपको कॉल करेगी।'],
  hinglish: ['Thank you! Humne note kar liya hai, jaldi hi aapko reply karenge.', 'Please apna naam, city aur requirement batayiye, taaki hum jaldi help kar sakein.', 'Kya aap call par baat karna chahenge? Sahi time batayiye, hamari team aapko call karegi.'],
  gu: ['આભાર! અમે નોંધ કરી લીધી છે, થોડી જ વારમાં જવાબ આપીશું.', 'કૃપા કરીને તમારું નામ, શહેર અને જરૂરિયાત જણાવો, જેથી અમે ઝડપથી મદદ કરી શકીએ.', 'શું તમે કૉલ પર વાત કરવા માંગો છો? યોગ્ય સમય જણાવો, અમારી ટીમ તમને કૉલ કરશે.'],
};

const fill = (t: string, v: { b?: string; o?: string; h?: string }) =>
  t.replace(/\{b\}/g, v.b ?? '').replace(/\{o\}/g, v.o ?? '').replace(/\{h\}/g, v.h ?? '');

export function suggest(input: Input): Suggestions {
  const b = input.business.trim() || ({ en: 'us', hi: 'हमें', hinglish: 'humein', gu: 'અમને' } as const)[input.lang];
  const o = input.offering?.trim() || OFFERING[input.lang];
  const h = input.hours?.trim();
  const L = input.lang;
  const greeting = [fill(OPENER[L][input.tone], { b }), ASK[L][input.purpose], h ? fill(HOURS[L], { h }) : ''].filter(Boolean).join(' ');
  return {
    prefilled: fill(PREFILLED[L][input.purpose], { b: input.business.trim() || '', o }).replace(/\s+,/g, ','),
    greeting,
    away: [h ? fill(AWAY[L].withHours, { h }) : AWAY[L].noHours, ASK[L][input.purpose]].join(' '),
    quickReplies: [
      { shortcut: '/thanks', text: QUICK[L][0] },
      { shortcut: '/details', text: QUICK[L][1] },
      { shortcut: '/call', text: QUICK[L][2] },
    ],
  };
}

/** Prompt for "Improve with AI". Never includes the phone number. */
export function aiPrompt(input: Input & { businessType: string }): string {
  const lang = LANGS.find(l => l.id === input.lang)?.label ?? 'English';
  const purpose = PURPOSES.find(p => p.id === input.purpose)?.label.toLowerCase() ?? 'enquiries';
  return [
    `You write WhatsApp Business messages for an Indian ${input.businessType.toLowerCase()} called "${input.business.trim() || 'our business'}".`,
    input.offering?.trim() ? `We offer: ${input.offering.trim()}.` : '',
    input.hours?.trim() ? `Working hours: ${input.hours.trim()}.` : '',
    `Most chats are about ${purpose}. Write in ${lang}, ${input.tone} tone, short sentences, the way a polite owner would write.`,
    'Give me: 1) a greeting message under 300 characters, 2) an away message under 300 characters, 3) five quick replies, each with a one-word shortcut, 4) a pre-filled first message a customer would send from a wa.me link.',
    'Do not promise discounts, delivery times or anything I have not told you. No emojis unless they help.',
  ].filter(Boolean).join('\n');
}

export const chatgptUrl = (prompt: string) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
export const claudeUrl = (prompt: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;
