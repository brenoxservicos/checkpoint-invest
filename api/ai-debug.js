const TEST_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite'
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      ok: false,
      error: 'GEMINI_API_KEY não configurada na Vercel'
    });
  }

  let availableModels = [];
  let listModelsStatus = null;

  try {
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`;
    const listRes = await fetch(listUrl);
    listModelsStatus = listRes.status;
    const listData = await listRes.json().catch(() => ({}));
    if (Array.isArray(listData.models)) {
      availableModels = listData.models
        .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map(m => String(m.name || '').replace(/^models\//, ''));
    }
  } catch (err) {
    listModelsStatus = `ERR: ${err?.message || 'falha'}`;
  }

  const results = [];
  for (const model of TEST_MODELS) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Responda apenas {"ok":true}' }] }],
          generationConfig: {
            temperature: 0,
            maxOutputTokens: 32,
            responseMimeType: 'application/json'
          }
        })
      });

      const text = await r.text();
      results.push({
        model,
        status: r.status,
        ok: r.ok,
        sample: text.slice(0, 220)
      });
    } catch (err) {
      results.push({
        model,
        status: 'ERR',
        ok: false,
        sample: String(err?.message || err).slice(0, 220)
      });
    }
  }

  return res.status(200).json({
    hasKey: true,
    listModelsStatus,
    availableModels,
    results
  });
}
