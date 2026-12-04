const FREE_SANDBOX_TICKERS = ['PETR4', 'VALE3', 'ITUB4', 'MGLU3'];

const EXTRA_B3_TICKERS = [
  'WEGE3', 'BBAS3', 'PRIO3', 'BPAC11', 'ELET3', 'SBSP3', 'RENT3',
  'HGLG11', 'KNCR11', 'MXRF11', 'XPML11', 'BTLG11'
];

const BLOCKED_NEWS = [
  'bolsa família', 'bolsa familia', 'bolsa-atleta', 'bolsa atleta',
  'bolsa de estudo', 'vestibular', 'lotofácil', 'mega-sena', 'quina',
  'sorteio', 'prefeitura', 'mutirão', 'dengue'
];

function calculateRSI(closes, period = 14) {
  if (!Array.isArray(closes) || closes.length < period + 1) return 50;
  let gains = 0;
  let losses = 0;

  for (let i = closes.length - period; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }

  if (losses === 0) return 75;
  const rs = (gains / period) / (losses / period);
  return Math.round(100 - 100 / (1 + rs));
}

function calculateSMA(closes, period) {
  if (!Array.isArray(closes) || closes.length < period) return null;
  const slice = closes.slice(-period);
  const sum = slice.reduce((acc, v) => acc + v, 0);
  return sum / period;
}

function evaluateTechnicalSafety(item) {
  const prices = (item.historicalDataPrice || [])
    .map(d => (typeof d.close === 'number' ? d.close : d.regularMarketPrice))
    .filter(v => typeof v === 'number' && v > 0);

  const currentPrice = typeof item.regularMarketPrice === 'number' ? item.regularMarketPrice : 0;
  const changePct = typeof item.regularMarketChangePercent === 'number' ? item.regularMarketChangePercent : 0;
  const volume = typeof item.regularMarketVolume === 'number' ? item.regularMarketVolume : 0;

  const sma20 = calculateSMA(prices, 20) || currentPrice;
  const sma50 = calculateSMA(prices, 50) || sma20;
  const rsi14 = calculateRSI(prices, 14);

  let techScore = 70;
  if (currentPrice > 0 && currentPrice >= sma20) techScore += 8;
  if (sma20 >= sma50) techScore += 6;
  if (rsi14 >= 38 && rsi14 <= 68) techScore += 8;
  else if (rsi14 > 75) techScore -= 10;
  else if (rsi14 < 30) techScore -= 6;

  if (changePct >= 0.5 && changePct <= 5) techScore += 4;
  else if (changePct <= -3) techScore -= 6;

  return {
    symbol: item.symbol,
    name: item.longName || item.shortName || item.symbol,
    price: currentPrice,
    changePct,
    volume,
    sma20: Number(sma20.toFixed(2)),
    sma50: Number(sma50.toFixed(2)),
    rsi14,
    techScore: Math.max(30, Math.min(98, techScore))
  };
}

async function fetchBrapiBatch(symbols, token) {
  const results = [];
  const tokenQuery = token ? `?token=${encodeURIComponent(token)}` : '';
  const rangeQuery = token ? '&range=3mo&interval=1d' : '';

  if (token) {
    const chunkSize = 5;
    for (let i = 0; i < symbols.length; i += chunkSize) {
      const chunk = symbols.slice(i, i + chunkSize).join(',');
      const url = `https://brapi.dev/api/quote/${chunk}${tokenQuery}${rangeQuery}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.results)) results.push(...data.results);
      }
    }
  } else {
    // Sem token: cada ativo de teste é consultado individualmente
    for (const sym of symbols) {
      const url = `https://brapi.dev/api/quote/${sym}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.results)) results.push(...data.results);
      }
    }
  }

  return results;
}

async function fetchMarketHeadlines() {
  const rssUrl = encodeURIComponent(
    'https://news.google.com/rss/search?q=(Ibovespa+OR+B3+OR+Petrobras+OR+Vale+OR+Ita%C3%BA+OR+Selic+OR+FIIs)&hl=pt-BR&gl=BR&ceid=BR:pt-419'
  );
  try {
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
    if (!res.ok) return [];
    const json = await res.json();
    if (!Array.isArray(json.items)) return [];
    return json.items
      .filter(n => {
        const t = (n.title || '').toLowerCase();
        return t.length > 10 && !BLOCKED_NEWS.some(bad => t.includes(bad));
      })
      .slice(0, 10)
      .map(n => n.title);
  } catch (_) {
    return [];
  }
}

async function rankWithGemini(candidates, headlines, apiKey) {
  if (!apiKey) {
    return {
      engine: 'Técnico B3 (Sem Chave Gemini)',
      items: candidates.map(c => ({
        ...c,
        finalScore: c.techScore,
        verdict: c.rsi14 > 72 ? 'Esticado' : 'Equilibrado',
        summary: `RSI(14) em ${c.rsi14}, preço ${c.price >= c.sma20 ? 'acima' : 'abaixo'} da média de 20 períodos.`
      }))
    };
  }

  const prompt = `Você é um motor quantitativo de triagem de ativos da B3 (sem recomendação formal de analista).
Avalie os candidatos abaixo usando os indicadores técnicos e as manchetes do dia.
Penalize notícias negativas reais (prejuízo, investigação, queda de receita) e ignore fofocas irrelevantes.

MANCHETES:
${headlines.map((h, i) => `${i + 1}. ${h}`).join('\n') || 'Sem manchetes novas no momento.'}

ATIVOS:
${JSON.stringify(candidates)}

Responda APENAS com um JSON válido no formato:
[{"symbol":"PETR4","finalScore":88,"verdict":"Tendência Saudável","summary":"Resumo objetivo em até 16 palavras."}]`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      }
    );

    if (!res.ok) throw new Error('gemini_error');
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
    const parsed = JSON.parse(rawText);

    const mapBySymbol = new Map();
    if (Array.isArray(parsed)) {
      parsed.forEach(entry => {
        if (entry && entry.symbol) mapBySymbol.set(entry.symbol, entry);
      });
    }

    const merged = candidates.map(c => {
      const ai = mapBySymbol.get(c.symbol);
      return {
        ...c,
        finalScore: typeof ai?.finalScore === 'number' ? Math.max(1, Math.min(99, ai.finalScore)) : c.techScore,
        verdict: ai?.verdict || 'Análise Técnica',
        summary: ai?.summary || `RSI(14) ${c.rsi14} • Média 20: R$ ${c.sma20}`
      };
    }).sort((a, b) => b.finalScore - a.finalScore);

    return { engine: 'Gemini 3.8 Flash + Indicadores B3', items: merged };
  } catch (_) {
    return {
      engine: 'Técnico B3 (Fallback Local)',
      items: candidates.map(c => ({
        ...c,
        finalScore: c.techScore,
        verdict: 'Análise Técnica',
        summary: `RSI(14) ${c.rsi14} • Média 20: R$ ${c.sma20}`
      }))
    };
  }
}

export default async function handler(req, res) {
  const brapiToken = (process.env.BRAPI_TOKEN || '').trim();
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();

  const universe = brapiToken
    ? [...FREE_SANDBOX_TICKERS, ...EXTRA_B3_TICKERS]
    : FREE_SANDBOX_TICKERS;

  const [rawQuotes, headlines] = await Promise.all([
    fetchBrapiBatch(universe, brapiToken),
    fetchMarketHeadlines()
  ]);

  const evaluated = rawQuotes
    .filter(q => typeof q.regularMarketPrice === 'number')
    .map(evaluateTechnicalSafety)
    .sort((a, b) => b.techScore - a.techScore);

  const ranked = await rankWithGemini(evaluated, headlines, geminiKey);

  return res.status(200).json({
    market: 'B3',
    mode: brapiToken ? 'Token brapi Ativo' : 'Sandbox Gratuito (4 Ativos)',
    engine: ranked.engine,
    updatedAt: new Date().toISOString(),
    headlines,
    assets: ranked.items
  });
}
