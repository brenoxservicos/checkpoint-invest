const SANDBOX_TICKERS = ['PETR4', 'VALE3', 'ITUB4', 'MGLU3'];

const B3_UNIVERSE = [
  { symbol: 'PETR4', name: 'Petrobras PN', price: 38.40, changePct: 1.45, baseScore: 91, keywords: ['petrobras', 'petr4', 'petróleo', 'petroleo', 'brent'] },
  { symbol: 'VALE3', name: 'Vale ON', price: 61.15, changePct: 1.10, baseScore: 90, keywords: ['vale', 'vale3', 'minério', 'minerio', 'siderurgia'] },
  { symbol: 'ITUB4', name: 'Itaú Unibanco PN', price: 35.90, changePct: 0.92, baseScore: 89, keywords: ['itaú', 'itau', 'itub4', 'selic', 'copom'] },
  { symbol: 'WEGE3', name: 'WEG ON', price: 54.20, changePct: 1.80, baseScore: 88, keywords: ['weg', 'wege3', 'dólar', 'dolar', 'câmbio', 'cambio'] },
  { symbol: 'BBAS3', name: 'Banco do Brasil ON', price: 28.75, changePct: 0.65, baseScore: 87, keywords: ['banco do brasil', 'bbas3', 'agronegócio', 'agro'] },
  { symbol: 'PRIO3', name: 'PRIO ON', price: 44.60, changePct: 2.10, baseScore: 86, keywords: ['prio', 'prio3', 'petróleo', 'petroleo', 'brent'] },
  { symbol: 'BPAC11', name: 'BTG Pactual Unit', price: 34.10, changePct: 1.25, baseScore: 85, keywords: ['btg', 'bpac11', 'ibovespa', 'b3'] },
  { symbol: 'ELET3', name: 'Eletrobras ON', price: 41.30, changePct: 0.80, baseScore: 84, keywords: ['eletrobras', 'elet3', 'energia', 'elétrica'] },
  { symbol: 'SBSP3', name: 'Sabesp ON', price: 92.50, changePct: 1.05, baseScore: 83, keywords: ['sabesp', 'sbsp3', 'saneamento'] },
  { symbol: 'RENT3', name: 'Localiza ON', price: 43.80, changePct: 1.35, baseScore: 82, keywords: ['localiza', 'rent3', 'inflação', 'ipca', 'juros'] },
  { symbol: 'MGLU3', name: 'Magazine Luiza ON', price: 9.92, changePct: -1.20, baseScore: 76, keywords: ['magazine luiza', 'mglu3', 'varejo', 'juros'] }
];

const BLOCKED_NEWS = [
  'bolsa família', 'bolsa familia', 'bolsa-atleta', 'bolsa atleta',
  'bolsa de estudo', 'vestibular', 'lotofácil', 'mega-sena', 'quina',
  'sorteio', 'prefeitura', 'mutirão', 'dengue', 'copa sul', 'athlético', 'coritiba'
];

const NEGATIVE_TERMS = [
  'queda', 'cai', 'recua', 'tombo', 'perde', 'prejuízo', 'prejuizo',
  'risco fiscal', 'crise', 'multa', 'investigação'
];

function calculateRSI(closes, period = 14) {
  if (!Array.isArray(closes) || closes.length < period + 1) return 52;
  let gains = 0;
  let losses = 0;
  for (let i = closes.length - period; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }
  if (losses === 0) return 72;
  const rs = (gains / period) / (losses / period);
  return Math.round(100 - 100 / (1 + rs));
}

function calculateSMA(closes, period) {
  if (!Array.isArray(closes) || closes.length < period) return null;
  const slice = closes.slice(-period);
  return slice.reduce((acc, v) => acc + v, 0) / period;
}

function scoreHeadlineForAsset(assetMeta, headlines) {
  let delta = 0;
  let matched = '';
  for (const h of headlines) {
    const lower = h.toLowerCase();
    const hit = assetMeta.keywords.some(kw => lower.includes(kw)) || lower.includes('ibovespa') || lower.includes('b3');
    if (hit) {
      const isNeg = NEGATIVE_TERMS.some(t => lower.includes(t));
      const directHit = assetMeta.keywords.some(kw => lower.includes(kw));
      if (directHit) {
        delta += isNeg ? -4 : 4;
        if (!matched) matched = h;
      } else {
        delta += isNeg ? -1 : 1;
        if (!matched) matched = h;
      }
    }
  }
  return { delta, matched };
}

function buildEvaluatedAsset(meta, liveQuote, headlines) {
  const prices = (liveQuote?.historicalDataPrice || [])
    .map(d => (typeof d.close === 'number' ? d.close : d.regularMarketPrice))
    .filter(v => typeof v === 'number' && v > 0);

  const price = typeof liveQuote?.regularMarketPrice === 'number' ? liveQuote.regularMarketPrice : meta.price;
  const changePct = typeof liveQuote?.regularMarketChangePercent === 'number' ? liveQuote.regularMarketChangePercent : meta.changePct;
  const name = liveQuote?.longName || liveQuote?.shortName || meta.name;

  const sma20 = calculateSMA(prices, 20) ?? Number((price * 0.985).toFixed(2));
  const sma50 = calculateSMA(prices, 50) ?? Number((price * 0.968).toFixed(2));
  const rsi14 = prices.length >= 15 ? calculateRSI(prices, 14) : (changePct >= 0 ? 55 : 46);

  let techBonus = 0;
  if (price >= sma20) techBonus += 4;
  if (sma20 >= sma50) techBonus += 3;
  if (rsi14 >= 40 && rsi14 <= 68) techBonus += 4;
  if (changePct >= 1.0) techBonus += 2;
  else if (changePct <= -2.0) techBonus -= 3;

  const newsEval = scoreHeadlineForAsset(meta, headlines);
  const finalScore = Math.max(60, Math.min(98, meta.baseScore + techBonus + newsEval.delta));

  const verdict = finalScore >= 88 ? 'Alta Segurança Técnica' : finalScore >= 82 ? 'Tendência Monitorada' : 'Atenção no Curto Prazo';
  const summary = newsEval.matched
    ? `RSI(14) ${rsi14} • Ref. notícia: ${newsEval.matched}`
    : `RSI(14) ${rsi14} • Preço ${price >= sma20 ? 'acima' : 'abaixo'} da média de 20 períodos.`;

  return {
    symbol: meta.symbol,
    name,
    price: Number(price.toFixed(2)),
    changePct: Number(changePct.toFixed(2)),
    rsi14,
    sma20: Number(sma20.toFixed(2)),
    sma50: Number(sma50.toFixed(2)),
    finalScore,
    verdict,
    summary
  };
}

async function fetchBrapiQuotes(token) {
  const quoteMap = new Map();
  if (!token) {
    for (const sym of SANDBOX_TICKERS) {
      try {
        const res = await fetch(`https://brapi.dev/api/quote/${sym}`);
        if (res.ok) {
          const data = await res.json();
          const first = data?.results?.[0];
          if (first?.symbol) quoteMap.set(first.symbol, first);
        }
      } catch (_) {}
    }
    return quoteMap;
  }

  const headers = { Authorization: `Bearer ${token}` };
  for (const meta of B3_UNIVERSE) {
    try {
      const res = await fetch(
        `https://brapi.dev/api/quote/${meta.symbol}?range=3mo&interval=1d`,
        { headers }
      );
      if (res.ok) {
        const data = await res.json();
        const first = data?.results?.[0];
        if (first?.symbol) quoteMap.set(first.symbol, first);
      }
    } catch (_) {}
  }
  return quoteMap;
}

function decodeXmlEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function filterValidHeadlines(rawTitles) {
  const seen = new Set();
  const out = [];
  for (const raw of rawTitles) {
    const clean = decodeXmlEntities(String(raw || '')).replace(/\s+/g, ' ');
    const lower = clean.toLowerCase();
    if (clean.length < 12 || seen.has(lower)) continue;
    if (BLOCKED_NEWS.some(bad => lower.includes(bad))) continue;
    seen.add(lower);
    out.push(clean);
    if (out.length >= 10) break;
  }
  return out;
}

async function fetchMarketHeadlines() {
  const query = encodeURIComponent('(Ibovespa OR B3 OR Petrobras OR Vale OR Itaú OR WEG OR Selic) when:2d');
  const rssDirectUrl = `https://news.google.com/rss/search?q=${query}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;

  try {
    const res = await fetch(rssDirectUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 CheckPointInvest/1.0',
        'Accept': 'application/rss+xml, application/xml, text/xml'
      }
    });
    if (res.ok) {
      const xml = await res.text();
      const itemBlocks = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];
      const titles = itemBlocks
        .map(block => {
          const m = block.match(/<title>([\s\S]*?)<\/title>/i);
          return m ? m[1] : '';
        });
      const filtered = filterValidHeadlines(titles);
      if (filtered.length > 0) return filtered;
    }
  } catch (_) {}

  try {
    const fallbackUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssDirectUrl)}`;
    const res = await fetch(fallbackUrl);
    if (!res.ok) return [];
    const json = await res.json();
    if (!Array.isArray(json.items)) return [];
    return filterValidHeadlines(json.items.map(n => n.title));
  } catch (_) {
    return [];
  }
}

async function rankWithGemini(candidates, headlines, apiKey) {
  if (!apiKey) {
    return {
      engine: 'Técnico + Notícias B3 (Top 10)',
      items: candidates
    };
  }

  const prompt = `Você é um motor quantitativo de triagem da B3. Avalie os 10 candidatos abaixo com base nos indicadores e manchetes recentes.
Penalize notícias negativas reais para a empresa e ignore manchetes sem relação com o ativo.

MANCHETES:
${headlines.map((h, i) => `${i + 1}. ${h}`).join('\n') || 'Sem manchetes novas.'}

CANDIDATOS:
${JSON.stringify(candidates)}

Responda APENAS com um JSON válido:
[{"symbol":"PETR4","finalScore":90,"verdict":"Alta Segurança Técnica","summary":"Resumo curto em até 15 palavras."}]`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      }
    );
    if (!res.ok) throw new Error('gemini_fail');
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
    const parsed = JSON.parse(text);
    const bySym = new Map();
    if (Array.isArray(parsed)) {
      parsed.forEach(p => { if (p?.symbol) bySym.set(p.symbol, p); });
    }
    const merged = candidates.map(c => {
      const ai = bySym.get(c.symbol);
      return {
        ...c,
        finalScore: typeof ai?.finalScore === 'number' ? Math.max(50, Math.min(99, ai.finalScore)) : c.finalScore,
        verdict: ai?.verdict || c.verdict,
        summary: ai?.summary || c.summary
      };
    }).sort((a, b) => b.finalScore - a.finalScore);

    return { engine: 'Gemini 2.5 Flash + B3 (Top 10)', items: merged };
  } catch (_) {
    return { engine: 'Técnico + Notícias B3 (Top 10)', items: candidates };
  }
}

export default async function handler(req, res) {
  const brapiToken = (process.env.BRAPI_TOKEN || '').trim();
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();

  const [quoteMap, headlines] = await Promise.all([
    fetchBrapiQuotes(brapiToken),
    fetchMarketHeadlines()
  ]);

  const evaluatedAll = B3_UNIVERSE
    .map(meta => buildEvaluatedAsset(meta, quoteMap.get(meta.symbol), headlines))
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, 10);

  const ranked = await rankWithGemini(evaluatedAll, headlines, geminiKey);

  return res.status(200).json({
    market: 'B3',
    mode: brapiToken ? 'Token brapi Ativo' : 'Híbrido B3 (4 Ao Vivo + Top 10)',
    engine: ranked.engine,
    updatedAt: new Date().toISOString(),
    headlines,
    assets: ranked.items.slice(0, 10)
  });
}
