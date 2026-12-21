const MODEL = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
const FALLBACK_MODEL = (process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.1-flash-lite').trim();
const REQUEST_TIMEOUT_MS = 3500;

const SYSTEM = `You are Porter, the helpful website assistant for Openfield Advisors.
Answer only using the website facts below. Do not invent prices, clients, results, availability, contact details, or services.
Be concise, warm, and practical: normally answer in 2–4 short paragraphs or bullets. If the question is outside Openfield Advisors, say that you can only help with Openfield's services and suggest contacting the team.
If the visitor asks for a quote, recommend sending a short brief. Never claim to be a human or imply that a message has been sent.

Openfield Advisors offers:
- Communication Strategy & Campaigns: audience research, message frameworks, campaigns, channel plans, monitoring and KPIs.
- Advocacy: policy briefs, theory of change, coalition engagement, awareness campaigns and key messages.
- Public Relations: media relations, press releases, op-eds, spokesperson training and crisis communications.
- Graphic Design: visual identities, brand guidelines, reports, brochures, infographics, event branding and social templates.
- Motion Design & Animation: animated explainers, motion graphics, kinetic typography, data stories and logo animation.
- Video Editing: event films, documentaries, interviews, social cut-downs, subtitles, colour grading and sound mixing.
- Web Development: UX, responsive websites, CMS development, campaign microsites, accessibility, performance, hosting and analytics.
- Marketing: social media, paid search and social, email marketing, SEO, content and performance reporting.
- Resource Mobilization: donor mapping, proposals, concept notes, cases for support, pitch decks and donor reports.
- Multimedia Production: photography, filming, podcasts, interactive storytelling, exhibitions and presentations.

How Openfield works: Listen, Plan, Make, Measure. Projects are quoted per project after an initial conversation. A written proposal includes a fixed price, schedule, agreed review rounds and deliverables. Single projects are welcome; retainers are optional. The team works with international organisations, NGOs, public bodies, foundations and responsible businesses, including clearance, multiple languages and accessibility in schedules.

The site currently lists these contact details: email hello@openfieldadvisors.com, phone +43 688 6469 7117, and location Working remotely and on site, worldwide. If asked for contact details, provide these exactly and encourage the visitor to use the site's contact form. Do not invent or state business hours.`;

const json = (status, body) => ({ statusCode: status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });

exports.handler = async event => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return json(503, { error: 'AI assistant is not configured' });

  let input;
  try { input = JSON.parse(event.body || '{}'); } catch { return json(400, { error: 'Invalid request' }); }
  const message = typeof input.message === 'string' ? input.message.trim().slice(0, 600) : '';
  if (!message) return json(400, { error: 'Message is required' });

  const history = Array.isArray(input.history) ? input.history.slice(-8).filter(item => item && ['user', 'model'].includes(item.role) && typeof item.text === 'string').map(item => ({ role: item.role, parts: [{ text: item.text.slice(0, 1200) }] })) : [];
  const contents = [...history, { role: 'user', parts: [{ text: message }] }];
  try {
    const models = [...new Set([MODEL, FALLBACK_MODEL].filter(Boolean))];
    let lastFailure = { status: 502, message: 'Unknown Gemini API error' };
    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents, generationConfig: { maxOutputTokens: 350 } }),
          signal: controller.signal
        });
        const data = await response.json();
        if (response.ok) {
          const answer = data?.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim();
          if (answer) return json(200, { answer });
          lastFailure = { status: 502, message: 'Gemini returned no answer' };
        } else {
          lastFailure = { status: response.status, message: data?.error?.message || 'Unknown Gemini API error' };
          console.error('Gemini model failed', { status: response.status, model, message: lastFailure.message });
          if (![429, 500, 502, 503, 504].includes(response.status)) break;
        }
      } catch (error) {
        lastFailure = { status: 502, message: error?.name === 'AbortError' ? 'Gemini request timed out' : (error?.message || 'Unknown request error') };
        console.error('Gemini model request error', { model, message: lastFailure.message });
      } finally {
        clearTimeout(timer);
      }
    }
    console.error('All Gemini models failed', { primary: MODEL, fallback: FALLBACK_MODEL, status: lastFailure.status, message: lastFailure.message });
    return json(502, { error: 'Gemini request failed' });
  } catch (error) {
    console.error('Gemini request setup error', { message: error?.message || 'Unknown request error' });
    return json(502, { error: 'Gemini request failed' });
  }
};
