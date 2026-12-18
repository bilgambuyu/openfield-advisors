const MODEL = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();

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

The site currently lists these contact placeholders: email hello@example.com, phone +00 000 000 000, hours Monday to Friday, 9:00 to 18:00, and location Working remotely and on site, worldwide. If asked for contact details, provide these exactly and encourage the visitor to use the site's contact form.`;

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
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents, generationConfig: { maxOutputTokens: 350 } })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('Gemini request failed', { status: response.status, model: MODEL, message: data?.error?.message || 'Unknown Gemini API error' });
      return json(502, { error: 'Gemini request failed' });
    }
    const answer = data?.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim();
    if (!answer) return json(502, { error: 'Gemini returned no answer' });
    return json(200, { answer });
  } catch (error) {
    console.error('Gemini request error', { model: MODEL, message: error?.message || 'Unknown request error' });
    return json(502, { error: 'Gemini request failed' });
  }
};
