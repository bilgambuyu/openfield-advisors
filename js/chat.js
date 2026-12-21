/* Website assistant. It uses the secure Netlify Gemini endpoint when available,
   and falls back to the local website matcher if the endpoint is unavailable. */
(() => {
const faq = t => FAQS.flatMap(g => g.q).find(q => q[0] === t)?.[1] || '';
const START = ['Start a project', '#contact'];
const FALLBACK = 'I can help with Openfield Advisors’ services, pricing, process and timelines. Try a question below, or send your question to the team and they will give you a specific answer.';

/* Words that point to each service. Add the words your clients use. */
const WORDS = {
 'communication-strategy': 'communication strategy, communications plan, comms, campaign, messaging, key messages, audience research, strategy, content plan, stakeholder',
 'advocacy': 'advocacy, advocacy campaign, awareness campaign, policy, position paper, lobbying, coalition, side event, decision makers, awareness',
 'public-relations': 'public relations, pr, media, press, journalist, press release, spokesperson, media training, crisis, reputation, op-ed',
 'graphic-design': 'graphic design, design, logo, brand, branding, rebrand, visual identity, brochure, flyer, poster, report, annual report, infographic, publication, layout, signage, banner',
 'motion-design': 'motion, animation, animated, explainer, gif, title sequence, 2d, logo animation',
 'video-editing': 'video, film, editing, edit, footage, documentary, subtitles, captions, reel, highlight, colour grading, interview',
 'web-development': 'website, website design, website development, web, webpage, microsite, landing page, wordpress, cms, accessibility, hosting, web design, developer',
 'marketing': 'marketing, social media, seo, advertising, advert, ads, email marketing, newsletter, google ads, paid social, linkedin, instagram, facebook',
 'resource-mobilization': 'resource mobilization, resource mobilisation, fundraising, funding, donor, proposal, concept note, grant, pitch deck, case for support, partnership',
 'multimedia-production': 'multimedia, photography, photographer, photo, podcast, audio, filming, exhibition, presentation, powerpoint, slides, storytelling'
};
const service = s => ({ weight: 1, words: WORDS[s.id], service: s,
 text: s.short, list: s.deliver.slice(0, 4), links: [[s.name, '#' + s.id], START] });

const TOPICS = [
 { weight: 3, words: 'cost, price, pricing, how much, budget, rates, fee, fees, expensive, quote, quotation, estimate', text: faq('What will it cost?'), links: [START, ['All questions', '#faq']] },
 { weight: 4, words: 'quote cover, included in, what is included, whats included', text: faq('What does a quote cover?'), links: [START] },
 { weight: 4, words: 'retainer, monthly, ongoing, long term, subscription', text: faq('Do we need a retainer?'), links: [START] },
 { weight: 4, words: 'just one, only one, single service, one thing, small project, small job', text: faq('Can we hire you for just one thing?'), links: [['All services', '#services'], START] },
 { weight: 4, words: 'brand guidelines, our guidelines, existing brand, our brand', text: faq('Will you follow our brand guidelines?'), links: [START] },
 { weight: 3, words: 'international organisation, international organization, ngo, un agency, united nations, public sector, government, foundation, sector, sectors, who do you work with, type of client, types of client, what clients', text: 'We work with international organisations, NGOs, public bodies, foundations and responsible businesses. We build time for clearance, several languages and accessibility into the schedule.', links: [['About the agency', '#about'], START] },
 { weight: 4, words: 'who will we talk, who will i talk, contact person, who will work, account manager, project manager', text: faq('Who will we talk to?'), links: [['About the agency', '#about']] },
 { weight: 4, words: 'how soon, how fast, how long, deadline, urgent, timeline, turnaround, when can you start, available, availability', text: faq('How soon can you start?'), links: [START] },
 { weight: 4, words: 'feedback, revision, revisions, review round, make changes, request changes, ask for changes, amends', text: faq('How does feedback work?'), links: [START] },
 { weight: 3, words: 'how do you work, process, how does it work, steps, stages, how a project', text: 'Every project has four stages, with dates agreed before we start:', list: ['Listen: agree what success looks like', 'Plan: audiences, messages, formats, dates and budget', 'Make: one team, one brief', 'Measure: report against the goals'], links: [['About the agency', '#about'], START] },
 { weight: 3, words: 'portfolio, examples, previous work, past work, case study, case studies, samples, your work, projects', text: 'You can browse our projects by type on the Portfolio page.', links: [['See the portfolio', '#work']] },
 { weight: 3, words: 'services, service, what do you do, what can you do, what do you offer, offer, help with, can you help, specialise, specialize', text: 'We offer ten services. Choose one to find out more:', chips: 'services' },
 { weight: 4, words: 'not sure what i need, not sure what we need, which service, what service, recommend, recommendation, where should i start, help me choose, right service', text: 'Tell me what you are trying to achieve, who it is for and when you need it. We can recommend the right mix of services, or you can send us a short brief and we will suggest a route.', links: [START, ['All services', '#services']] },
 { weight: 3, words: 'who are you, about you, about openfield, openfield, your team, about the team, about the company, about the agency', text: 'Openfield Advisors is a communications and marketing agency. Strategists, writers, designers, editors and developers work from one brief.', links: [['About the agency', '#about'], ['All services', '#services']] },
 { weight: 4, words: 'contact, email address, phone, telephone, call you, speak to, talk to a human, talk to someone, real person, human, reach you, get in touch, meeting, book', text: () => `You can write to ${CONFIG.email} or call ${CONFIG.phone}. You can also send a short brief.`, links: [START] },
 { weight: 4, words: 'where are you, located, location, address, office, based, opening hours, open', text: () => `${CONFIG.place}. You can reach the team through the contact details on the site.`, links: [['Contact', '#contact']] },
 { weight: 3, words: 'start a project, new project, hire you, work with you, brief, get started, begin', text: 'Send us a short brief. We will reply with questions, ideas and an honest view of whether we can help.', links: [START] },
 { weight: 2, words: 'article, articles, insights, blog, tips, advice', text: 'Our Insights page has short, practical reads on communication.', links: [['Read the insights', '#insights']] },
 { weight: 4, words: 'are you a robot, are you a bot, are you ai, are you human, chatbot, your name, who is porter, porter', text: () => `I am ${CHAT.name}, an automated assistant. My answers come from this website. For anything else, our team can help.`, links: [['Contact the team', '#contact']] },
 { weight: 4, words: 'privacy, my data, store my, gdpr', text: 'Your question is sent securely to our AI provider to generate a reply. The site does not save a chat transcript after your session.', links: [['Contact the team', '#contact']] },
 { weight: 1, words: 'hello, hi, hey, good morning, good afternoon, good evening, bonjour', text: 'Hello. Ask me about our services, prices or how we work.', chips: 'start' },
 { weight: 1, words: 'thanks, thank you, great, perfect, ok thanks, bye, goodbye', text: 'You are welcome. Anything else you would like to know?', chips: 'start' },
 ...SERVICES.map(service)
];
const FIRST = ['What services do you offer?', 'What will it cost?', 'How do you work?', 'How soon can you start?'];

/* Matching: whole words, simple plurals, and one typing mistake in longer words */
const tidy = t => ' ' + String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f']/g, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const near = (a, b) => { // true when a and b differ by one letter
 if (a === b) return true; if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return false;
 let i = 0; while (a[i] === b[i] && i < a.length) i++;
 const x = a.slice(i), y = b.slice(i);
 return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
};
const one = w => w.length > 3 ? w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1') : w;
const hits = (msg, phrase) => {
 const m = msg.trim().split(' ').map(one), p = tidy(phrase).trim().split(' ').map(one);
 for (let i = 0; i + p.length <= m.length; i++) if (p.every((w, j) => near(m[i + j], w))) return p.length;
 return 0;
};
TOPICS.forEach(t => t.keys = t.words.split(',').map(w => w.trim()));
function find(text) {
 const msg = tidy(text);
 const found = TOPICS.map(t => { const h = t.keys.map(k => hits(msg, k)).filter(Boolean); return { t, s: h.length ? t.weight + Math.max(...h) + (h.length - 1) * .5 : 0 }; }).filter(x => x.s).sort((a, b) => b.s - a.s);
 const svc = found.find(x => x.t.service); if (svc && found[0].t.chips) return { top: svc.t }; // a named service beats the general list
 const top = found[0]?.t;
 const serviceHit = found.find(x => x.t.service);
 // When a visitor names a service and also says “help with” or “what do you
 // offer”, answer the named service instead of showing the generic directory.
 if (serviceHit && top?.chips === 'services') return { top: serviceHit.t };
 return { top, also: found.slice(1).find(x => x.t.service)?.t.service };
}
window.openfieldChat = { find }; // used for testing

/* Window */
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const icon = d => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<path d="${d}"/>`; return s; };
const log = el('div', { className: 'log', tabIndex: 0 }); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); log.setAttribute('aria-label', 'Conversation');
const input = el('input', { id: 'chatIn', type: 'text', maxLength: 300, autocomplete: 'off', placeholder: 'Ask about our services' }); input.setAttribute('aria-label', 'Your question'); input.setAttribute('enterkeyhint', 'send');
const send = el('button', { className: 'btn', type: 'submit', textContent: 'Send', disabled: true });
const form = el('form', { noValidate: true }, input, send);
const shut = el('button', { className: 'x', type: 'button' }, icon('M6 6l12 12M18 6L6 18')); shut.setAttribute('aria-label', 'Close chat');
const box = el('section', { id: 'chat', hidden: true }, el('header', {}, el('div', {}, el('h2', { textContent: CHAT.name }), el('p', { className: 'chat-status', textContent: 'Openfield Advisors' })), shut), log, form); box.setAttribute('aria-label', `Chat with ${CHAT.name}, the Openfield assistant`);
const bubble = icon('M4 5h16v11H11l-5 4v-4H4z'); bubble.innerHTML += '<circle cx="8.3" cy="10.5" r="1.25"/><circle cx="12" cy="10.5" r="1.25"/><circle cx="15.7" cy="10.5" r="1.25"/>';
const open = el('button', { id: 'chatBtn', type: 'button' }, bubble, el('span', { className: 'lbl' }, el('span', { textContent: CHAT.button }))); open.setAttribute('aria-label', CHAT.button); open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chat');

/* The button types, opens to ask its question, then tucks away. It repeats twice at most, and never once the chat has been used */
let used = false;
const still = !MOTION || matchMedia('(prefers-reduced-motion: reduce)').matches;
const after = (s, f) => setTimeout(() => { if (!used) f(); }, s * 1000);
function invite(left) {
 open.classList.add('typing');
 after(1.5, () => { open.classList.remove('typing'); open.classList.add('wide'); });
 after(7.5, () => { open.classList.remove('wide'); if (left) after(24, () => invite(left - 1)); });
}
if (still) open.classList.add('wide'); else { open.classList.add('enter'); after(2, () => invite(2)); }
if (CHAT.side === 'right') [box, open].forEach(e => e.classList.add('right'));

let last = '', busy = false;
const aiHistory = [];
const chip = q => el('button', { type: 'button', textContent: q, onclick: () => ask(q) });
function say(text, { list, links, chips } = {}) {
 const b = el('div', { className: 'bot' }, el('p', { textContent: text }));
 if (list) b.append(el('ul', {}, ...list.map(t => el('li', { textContent: t }))));
 if (links) b.append(el('div', { className: 'go' }, ...links.map(([t, h]) => el('a', { href: h, textContent: t }))));
 if (chips) b.append(el('div', { className: 'ch' }, ...(chips === 'services' ? SERVICES.map(s => s.name) : FIRST).map(chip)));
 log.append(b); return b;
}
function localAnswer(q) {
 const { top, also } = find(q);
 if (!top) return { text: FALLBACK, links: [['Send it to the team', '#contact']], chips: 'start' };
 const links = [...(top.links || [])]; if (also && !top.service && !top.chips) links.unshift([also.name, '#' + also.id]);
 return { text: typeof top.text === 'function' ? top.text() : top.text, list: top.list, links: links.length ? links : null, chips: top.chips };
}
function setBusy(on) { busy = on; send.disabled = on || !input.value.trim(); input.setAttribute('aria-busy', on); }
async function ask(q) {
 q = q.trim().replace(/\s+/g, ' '); if (!q || busy) return; last = q;
 const mine = el('div', { className: 'me', textContent: q }); log.append(mine);
 setBusy(true);
 const typing = say('Thinking…'); typing.classList.add('typing');
 let answer;
 try {
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), 8000);
  const r = await fetch(CHAT.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ message: q, history: aiHistory.slice(-8) }), signal: controller.signal });
  clearTimeout(timer);
  if (!r.ok) throw new Error('Assistant unavailable');
  const data = await r.json(); if (!data.answer) throw new Error('Empty assistant response');
  answer = { text: data.answer };
  aiHistory.push({ role: 'user', text: q }, { role: 'model', text: data.answer });
 } catch { answer = localAnswer(q); }
 typing.replaceWith(Object.assign(say(answer.text, answer), { className: 'bot' }));
 setBusy(false);
 log.scrollTop = log.scrollHeight;
}
function show(on) {
 if (on) { used = true; open.classList.remove('enter', 'typing'); if (!still) open.classList.remove('wide'); }
 box.hidden = !on; open.hidden = on; open.setAttribute('aria-expanded', on);
 if (on) { if (!log.childNodes.length) say(`Hello, I am ${CHAT.name}, the virtual assistant at Openfield Advisors. Ask me what we do, what it costs or how we work.`, { chips: 'start' }); (matchMedia('(hover:hover)').matches ? input : shut).focus({ preventScroll: true }); } else open.focus({ preventScroll: true });
}
open.onclick = () => show(true); shut.onclick = () => show(false);
form.onsubmit = e => { e.preventDefault(); e.stopPropagation(); const q = input.value; input.value = ''; send.disabled = true; ask(q); };
input.oninput = () => { send.disabled = !input.value.trim(); };
box.addEventListener('keydown', e => { if (e.key === 'Escape') show(false); });
log.addEventListener('click', e => {
 const a = e.target.closest('a'); if (!a) return;
 if (innerWidth < 700) show(false);
 if (a.getAttribute('href') === '#contact') setTimeout(() => { const m = document.getElementById('fMsg'); if (m && !m.value && !FIRST.includes(last)) m.value = last; }, 60); // carry the question into the brief
});
if (CHAT.on) document.body.append(box, open);
})();
