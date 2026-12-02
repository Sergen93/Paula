// Función opcional que activa la IA (Claude) en el traductor y en "Preguntale a la IA".
// Requiere la variable de entorno ANTHROPIC_API_KEY en Netlify.
// Opcionales: ANTHROPIC_MODEL (por defecto claude-haiku-5-5) y ALLOWED_ORIGIN (ej. https://tu-sitio.netlify.app).
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5';
const ALLOWED = (process.env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);

const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
const clip = (s, n) => String(s == null ? '' : s).slice(0, n);

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json({ error: 'no_key' }, 501);
  const origin = req.headers.get('origin') || '';
  if (ALLOWED.length && origin && !ALLOWED.includes(origin)) return json({ error: 'origin' }, 403);

  let p;
  try { p = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }

  let prompt;
  if (p.mode === 'translate') {
    prompt = 'Sos un traductor para una viajera argentina. Traducí el texto del ' + clip(p.from, 60) + ' al ' + clip(p.to, 60) +
      ', de forma natural y educada, como lo diría una persona local. Respondé SOLO con JSON válido y nada más: ' +
      '{"t":"traducción","p":"pronunciación aproximada para hispanohablantes (vacío si el idioma usa alfabeto latino)","n":"nota cultural muy breve solo si hace falta, si no vacío"}.\n' +
      'Texto: """' + clip(p.text, 600) + '"""';
  } else if (p.mode === 'ask') {
    prompt = 'Sos una asistente de viaje experta y cálida que habla en castellano rioplatense (voseo). Paula es argentina, vive en Australia y viaja sola por el mundo en 2027. ' +
      'Contexto: ' + clip(p.place, 200) + '. Respondé su pregunta de forma práctica y breve (máximo 180 palabras), priorizando su seguridad como mujer que viaja sola. ' +
      'Si algo puede haber cambiado (precios, horarios, requisitos), decilo y sugerí verificar en fuentes oficiales. Sin markdown.\n' +
      'Pregunta: """' + clip(p.q, 600) + '"""';
  } else {
    return json({ error: 'mode' }, 400);
  }

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, max_tokens: 700, messages: [{ role: 'user', content: prompt }] })
    });
    if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
    const j = await r.json();
    const text = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    return json({ text });
  } catch (e) {
    return json({ error: 'network' }, 502);
  }
};

export const config = { path: '/api/ai' };
