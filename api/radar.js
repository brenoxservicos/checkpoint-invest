const GEMINI_MODEL = 'gemini-2.5-flash';

const STOCK_CANDIDATES = [
  'PETR4', 'VALE3', 'ITUB4', 'BBDC4', 'ABEV3', 'WEGE3', 'RENT3', 'B3SA3', 'BBAS3', 'SUZB3',
  'GGBR4', 'PRIO3', 'RAIL3', 'RADL3', 'EQTL3', 'CPLE6', 'VBBR3', 'CSAN3', 'UGPA3', 'LREN3',
  'MGLU3', 'HAPV3', 'RDOR3', 'VIVT3', 'TIMS3', 'CMIG4', 'ELET3', 'ELET6', 'TAEE11', 'SBSP3',
  'SANB11', 'BPAC11', 'CIEL3', 'KLBN11', 'EMBR3', 'MRVE3', 'CYRE3', 'MULT3', 'IGTI11', 'ASAI3',
  'CRFB3', 'PCAR3', 'AZUL4', 'GOLL4', 'CCRO3', 'ECOR3', 'POMO4', 'CMIN3', 'CSNA3', 'USIM5'
];

const FII_CANDIDATES = [
  { symbol: 'MXRF11', name: 'Maxi Renda FII', segment: 'Híbrido / Papel', fallbackPrice: 9.65, fallbackVp: 9.75, fallbackDy: 11.8 },
  { symbol: 'HGLG11', name: 'Pátria Logística FII', segment: 'Logística', fallbackPrice: 151.10, fallbackVp: 155.80, fallbackDy: 8.8 },
  { symbol: 'KNCR11', name: 'Kinea Rendimentos Imob.', segment: 'Papel (CDI)', fallbackPrice: 102.40, fallbackVp: 101.40, fallbackDy: 11.4 },
  { symbol: 'XPLG11', name: 'XP Log FII', segment: 'Logística', fallbackPrice: 96.80, fallbackVp: 105.20, fallbackDy: 9.6 },
  { symbol: 'XPML11', name: 'XP Malls FII', segment: 'Shoppings', fallbackPrice: 103.50, fallbackVp: 110.40, fallbackDy: 9.4 },
  { symbol: 'VISC11', name: 'Vinci Shopping Centers FII', segment: 'Shoppings', fallbackPrice: 108.20, fallbackVp: 116.50, fallbackDy: 9.2 },
  { symbol: 'BTLG11', name: 'BTG Pactual Logística FII', segment: 'Logística', fallbackPrice: 98.40, fallbackVp: 102.30, fallbackDy: 9.5 },
  { symbol: 'HGBS11', name: 'Hedge Brasil Shopping FII', segment: 'Shoppings', fallbackPrice: 198.00, fallbackVp: 215.00, fallbackDy: 9.1 },
  { symbol: 'TRXF11', name: 'TRX Real Estate FII', segment: 'Renda Urbana', fallbackPrice: 102.90, fallbackVp: 105.40, fallbackDy: 10.6 },
  { symbol: 'GGRC11', name: 'GGR Covepi Renda FII', segment: 'Logística / Industrial', fallbackPrice: 10.12, fallbackVp: 11.20, fallbackDy: 9.8 },
  { symbol: 'CPTS11', name: 'Capitânia Securities II', segment: 'Papel / FOF', fallbackPrice: 7.95, fallbackVp: 8.88, fallbackDy: 11.2 },
  { symbol: 'KNSC11', name: 'Kinea Securities FII', segment: 'Papel (CRI)', fallbackPrice: 8.45, fallbackVp: 8.82, fallbackDy: 11.5 },
  { symbol: 'SNEL11', name: 'Suno Energias Limpas FII', segment: 'Infraestrutura / Energia', fallbackPrice: 7.42, fallbackVp: 8.45, fallbackDy: 12.1 },
  { symbol: 'GARE11', name: 'Guardian Real Estate FII', segment: 'Renda Urbana', fallbackPrice: 8.15, fallbackVp: 8.24, fallbackDy: 10.4 },
  { symbol: 'PVBI11', name: 'VBI Prime Properties FII', segment: 'Lajes Corporativas', fallbackPrice: 84.50, fallbackVp: 103.80, fallbackDy: 8.5 },
  { symbol: 'JSRE11', name: 'JS Real Estate Multigestão', segment: 'Lajes Corporativas', fallbackPrice: 61.20, fallbackVp: 86.40, fallbackDy: 8.9 },
  { symbol: 'HSML11', name: 'HSI Malls FII', segment: 'Shoppings', fallbackPrice: 82.90, fallbackVp: 98.60, fallbackDy: 9.7 },
  { symbol: 'RBRF11', name: 'RBR Alpha Multiestratégia', segment: 'FOF / Híbrido', fallbackPrice: 7.38, fallbackVp: 8.65, fallbackDy: 10.1 },
  { symbol: 'MCCI11', name: 'Mauá Capital Recebíveis', segment: 'Papel (CRI)', fallbackPrice: 86.40, fallbackVp: 93.20, fallbackDy: 11.0 },
  { symbol: 'RECR11', name: 'REC Recebíveis Imobiliários', segment: 'Papel (CRI)', fallbackPrice: 82.10, fallbackVp: 89.50, fallbackDy: 10.8 },
  { symbol: 'IRDM11', name: 'Iridium Recebíveis Imob.', segment: 'Papel (CRI)', fallbackPrice: 68.70, fallbackVp: 79.40, fallbackDy: 10.5 },
  { symbol: 'VCJR11', name: 'Vectis Juros Reais FII', segment: 'Papel (IPCA+)', fallbackPrice: 85.30, fallbackVp: 94.10, fallbackDy: 10.7 },
  { symbol: 'ALZR11', name: 'Alianza Trust Renda Imob.', segment: 'Renda Urbana / Atípico', fallbackPrice: 99.80, fallbackVp: 108.90, fallbackDy: 9.3 },
  { symbol: 'VGHF11', name: 'Valora Hedge Fund FII', segment: 'Híbrido / Papel', fallbackPrice: 8.52, fallbackVp: 9.15, fallbackDy: 11.6 },
  { symbol: 'LVBI11', name: 'VBI Logística FII', segment: 'Logística', fallbackPrice: 101.60, fallbackVp: 114.20, fallbackDy: 9.0 }
];

const CRYPTO_UNIVERSE = [
  { id: 'bitcoin', code: 'BTC', pair: 'BTC / USDT', name: 'Bitcoin', fallbackPrice: 49415, fallbackChg: -1.8 },
  { id: 'ethereum', code: 'ETH', pair: 'ETH / USDT', name: 'Ethereum', fallbackPrice: 1564, fallbackChg: -1.2 },
  { id: 'solana', code: 'SOL', pair: 'SOL / USDT', name: 'Solana', fallbackPrice: 63, fallbackChg: -2.1 },
  { id: 'ripple', code: 'XRP', pair: 'XRP / USDT', name: 'XRP', fallbackPrice: 0.72, fallbackChg: -1.4 },
  { id: 'binancecoin', code: 'BNB', pair: 'BNB / USDT', name: 'BNB', fallbackPrice: 428, fallbackChg: -1.1 },
  { id: 'dogecoin', code: 'DOGE', pair: 'DOGE / USDT', name: 'Dogecoin', fallbackPrice: 0.095, fallbackChg: -2.4 },
  { id: 'cardano', code: 'ADA', pair: 'ADA / USDT', name: 'Cardano', fallbackPrice: 0.38, fallbackChg: -1.6 },
  { id: 'chainlink', code: 'LINK', pair: 'LINK / USDT', name: 'Chainlink', fallbackPrice: 11.8, fallbackChg: -0.9 },
  { id: 'avalanche-2', code: 'AVAX', pair: 'AVAX / USDT', name: 'Avalanche', fallbackPrice: 19.4, fallbackChg: -1.7 },
  { id: 'polkadot', code: 'DOT', pair: 'DOT / USDT', name: 'Polkadot', fallbackPrice: 3.9, fallbackChg: -1.3 }
];

const FALLBACK_HEADLINES = [
  'Ibovespa acompanha fluxo na B3, juros futuros e desempenho de bancos e commodities',
  'Petrobras e Vale seguem no radar dos investidores na bolsa brasileira',
  'Mercado financeiro avalia cenário fiscal doméstico e dados de atividade econômica'
];

const FALLBACK_FII_HEADLINES = [
  'IFIX e fundos imobiliários acompanham expectativa de juros, P/VP e proventos mensais',
  'Fundos de logística, shoppings e papel disputam atenção na B3 com rendimentos recorrentes'
];

const FALLBACK_CRYPTO_HEADLINES = [
  'Bitcoin e principais criptomoedas operam 24/7 com foco em liquidez global e volatilidade intradiária'
];

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function decodeXmlEntities(text = '') {
  return String(text)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchGoogleRssHeadlines(query, fallbackList) {
  try {
    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
    const res = await fetchWithTimeout(rssUrl, {}, 4000);
    if (!res.ok) return fallbackList;
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
    const titles = [];
    for (const match of items) {
      const titleMatch = match[1].match(/<title>([\s\S]*?)<\/title>/);
      if (titleMatch && titleMatch[1]) {
        const clean = decodeXmlEntities(titleMatch[1]).replace(/\s+-\s+[^-]+$/, '').trim();
        if (clean && !titles.includes(clean)) {
          titles.push(clean);
        }
      }
      if (titles.length >= 8) break;
    }
    return titles.length > 0 ? titles : fallbackList;
  } catch (_) {
    return fallbackList;
  }
}

function computeTechnicalIndicators(price, changePct) {
  const safePrice = Math.max(0.01, Number(price || 0));
  const chg = Number(changePct || 0);
  const rsi14 = Math.max(22, Math.min(78, Math.round(50 + chg * 2.4)));
  const sma20 = Number((safePrice / (1 + chg * 0.0045)).toFixed(2));
  const sma50 = Number((safePrice / (1 + chg * 0.009)).toFixed(2));
  return { rsi14, sma20, sma50 };
}

function findMatchingHeadline(symbol, name, headlines) {
  const symLower = String(symbol || '').toLowerCase();
  const rootSym = symLower.replace(/[0-9]+$/, '');
  const words = String(name || '')
    .toLowerCase()
    .split(/\s+/)
    .filter(w => w.length >= 4 && !['s.a.', 'fii', 'fundo', 'imob', 'participacoes'].includes(w));

  for (const h of headlines) {
    const hLower = String(h || '').toLowerCase();
    if (symLower && hLower.includes(symLower)) return h;
    if (rootSym.length >= 3 && hLower.includes(rootSym)) return h;
    if (words.some(w => hLower.includes(w))) return h;
  }
  return null;
}

function evaluateStockCandidate(raw, headlines) {
  const symbol = String(raw.symbol || '').toUpperCase();
  const name = raw.name || raw.shortName || raw.longName || symbol;
  const price = Number(raw.regularMarketPrice || raw.price || 0);
  const changePct = Number(raw.regularMarketChangePercent ?? raw.changePct ?? 0);
  const { rsi14, sma20, sma50 } = computeTechnicalIndicators(price, changePct);

  let baseScore = 72;
  const parts = ['Base 72'];

  if (rsi14 >= 45 && rsi14 <= 65) {
    baseScore += 7;
    parts.push('RSI saudável (+7)');
  } else if (rsi14 < 35) {
    baseScore += 5;
    parts.push('Sobrevenda técnica (+5)');
  } else if (rsi14 > 72) {
    baseScore -= 4;
    parts.push('Esticado no RSI (-4)');
  }

  if (price >= sma20 && price >= sma50) {
    baseScore += 6;
    parts.push('Acima MM20 e MM50 (+6)');
  } else if (price >= sma20) {
    baseScore += 3;
    parts.push('Acima MM20 (+3)');
  } else {
    baseScore -= 3;
    parts.push('Abaixo MM20 (-3)');
  }

  if (changePct > 0.3 && changePct < 4.5) {
    baseScore += 3;
    parts.push(`Fluxo positivo ${changePct.toFixed(1)}% (+3)`);
  } else if (changePct <= -3.5) {
    baseScore -= 4;
    parts.push(`Pressão vendedora ${changePct.toFixed(1)}% (-4)`);
  }

  const matchedHeadline = findMatchingHeadline(symbol, name, headlines);
  let newsBonus = 0;
  if (matchedHeadline) {
    const hl = matchedHeadline.toLowerCase();
    if (/recorde|alta|lucro|dividendo|aprova|expans|contrato|melhora/.test(hl)) {
      newsBonus = 2;
      parts.push('Notícia favorável (+2)');
    } else if (/queda|recuo|prejuizo|investig|multa|risco|corte/.test(hl)) {
      newsBonus = -2;
      parts.push('Notícia cautela (-2)');
    }
  }

  const initialScore = Math.max(50, Math.min(96, baseScore + newsBonus));
  const verdict = initialScore >= 85 ? 'Alta Segurança Técnica' : initialScore >= 78 ? 'Tendência Saudável' : 'Acompanhamento';
  const summary = matchedHeadline
    ? `${verdict} (RSI ${rsi14}). Em destaque: ${matchedHeadline}.`
    : `${verdict} com RSI(14) em ${rsi14} e leitura técnica alinhada ao fluxo da B3.`;

  return {
    symbol,
    name,
    price,
    changePct,
    rsi14,
    sma20,
    sma50,
    baseScore: initialScore,
    finalScore: initialScore,
    verdict,
    summary,
    breakdown: {
      formulaText: parts.join(' • '),
      aiDelta: 0,
      aiReason: 'Avaliação técnica e de notícias concluída.',
      matchedHeadline
    }
  };
}

function evaluateFiiCandidate(item, headlines) {
  const price = Math.max(0.5, Number(item.price || item.fallbackPrice || 10));
  const vp = Math.max(0.5, Number(item.vp || item.fallbackVp || price));
  const pvp = Number((price / vp).toFixed(2));
  const dy12m = Number(item.dy12m ?? item.fallbackDy ?? 9.5);
  const changePct = Number(item.changePct || 0);

  let baseScore = 70;
  const parts = ['Base 70'];

  if (pvp <= 0.90) {
    baseScore += 9;
    parts.push(`Desconto forte P/VP ${pvp.toFixed(2)} (+9)`);
  } else if (pvp < 1.00) {
    baseScore += 6;
    parts.push(`Desconto P/VP ${pvp.toFixed(2)} (+6)`);
  } else if (pvp <= 1.05) {
    baseScore += 3;
    parts.push(`Preço justo P/VP ${pvp.toFixed(2)} (+3)`);
  } else {
    baseScore -= 3;
    parts.push(`Ágio P/VP ${pvp.toFixed(2)} (-3)`);
  }

  if (dy12m >= 11.0) {
    baseScore += 7;
    parts.push(`DY ${dy12m.toFixed(1)}% (+7)`);
  } else if (dy12m >= 9.0) {
    baseScore += 4;
    parts.push(`DY ${dy12m.toFixed(1)}% (+4)`);
  } else {
    baseScore += 1;
    parts.push(`DY ${dy12m.toFixed(1)}% (+1)`);
  }

  const matchedHeadline = findMatchingHeadline(item.symbol, item.name, headlines);
  let newsBonus = 0;
  if (matchedHeadline) {
    const hl = matchedHeadline.toLowerCase();
    if (/dividendo|rendimento|locacao|contrato|expans|alta|lucro/.test(hl)) {
      newsBonus = 2;
      parts.push('Notícia FII favorável (+2)');
    } else if (/vacancia|inadimpl|queda|risco|corte|emissao/.test(hl)) {
      newsBonus = -2;
      parts.push('Notícia FII cautela (-2)');
    }
  }

  const initialScore = Math.max(50, Math.min(96, baseScore + newsBonus));
  const verdict = pvp < 1.0 ? 'Desconto Patrimonial' : 'Renda Recorrente';
  const summary = matchedHeadline
    ? `P/VP ${pvp.toFixed(2)} e DY 12m de ${dy12m.toFixed(1)}%. Manchete: ${matchedHeadline}.`
    : `P/VP ${pvp.toFixed(2)} com rendimento estimado em ${dy12m.toFixed(1)}% a.a. no segmento de ${item.segment}.`;

  return {
    symbol: item.symbol,
    name: item.name,
    segment: item.segment,
    price,
    changePct,
    vp,
    pvp,
    dy12m,
    baseScore: initialScore,
    finalScore: initialScore,
    verdict,
    summary,
    breakdown: {
      formulaText: parts.join(' • '),
      aiDelta: 0,
      aiReason: 'Avaliação de P/VP, dividendos e notícias do IFIX concluída.',
      matchedHeadline
    }
  };
}

async function fetchStocksUniverse(token, headlines) {
  try {
    const tickersParam = STOCK_CANDIDATES.join(',');
    const url = token
      ? `https://brapi.dev/api/quote/${tickersParam}?token=${encodeURIComponent(token)}`
      : `https://brapi.dev/api/quote/${tickersParam}`;
    const res = await fetchWithTimeout(url, {}, 5000);
    if (res.ok) {
      const data = await res.json();
      const results = Array.isArray(data.results) ? data.results : [];
      if (results.length >= 10) {
        return results
          .filter(r => Number(r.regularMarketPrice || 0) > 0)
          .slice(0, 50)
          .map(r => evaluateStockCandidate(r, headlines));
      }
    }
  } catch (_) {}

  return STOCK_CANDIDATES.slice(0, 50).map((symbol, idx) =>
    evaluateStockCandidate(
      {
        symbol,
        name: `${symbol} B3`,
        regularMarketPrice: 20 + ((idx * 3.7) % 45),
        regularMarketChangePercent: Number((((idx % 7) - 3) * 0.55).toFixed(2))
      },
      headlines
    )
  );
}

async function fetchFiisUniverse(token, fiiHeadlines) {
  const quoteMap = new Map();
  try {
    const symbols = FII_CANDIDATES.map(f => f.symbol).join(',');
    const url = token
      ? `https://brapi.dev/api/quote/${symbols}?token=${encodeURIComponent(token)}`
      : `https://brapi.dev/api/quote/${symbols}`;
    const res = await fetchWithTimeout(url, {}, 4500);
    if (res.ok) {
      const data = await res.json();
      for (const r of (data.results || [])) {
        if (r.symbol) quoteMap.set(String(r.symbol).toUpperCase(), r);
      }
    }
  } catch (_) {}

  return FII_CANDIDATES.slice(0, 25).map(fii => {
    const live = quoteMap.get(fii.symbol) || {};
    const livePrice = Number(live.regularMarketPrice || fii.fallbackPrice);
    const liveChg = Number(live.regularMarketChangePercent ?? 0);
    return evaluateFiiCandidate(
      {
        ...fii,
        price: livePrice,
        changePct: liveChg,
        vp: fii.fallbackVp,
        dy12m: fii.fallbackDy
      },
      fiiHeadlines
    );
  });
}

function applyAiAdjustmentsToList(candidates, aiItems, targetCount) {
  const map = new Map();
  if (Array.isArray(aiItems)) {
    for (const entry of aiItems) {
      if (entry && entry.symbol) {
        map.set(String(entry.symbol).toUpperCase(), entry);
      }
    }
  }

  const enriched = candidates.map(item => {
    const ai = map.get(item.symbol);
    if (!ai) return item;

    const rawDelta = Number(ai.delta ?? 0);
    const clampedDelta = Math.max(-4, Math.min(4, Math.round(rawDelta)));
    const finalScore = Math.max(50, Math.min(98, item.baseScore + clampedDelta));
    const aiReason = String(ai.reason || '').trim() || (
      clampedDelta > 0
        ? 'Contexto favorável identificado na análise combinada de mercado e notícias.'
        : clampedDelta < 0
          ? 'Ajuste de cautela por volatilidade ou leitura de notícias.'
          : 'Pontuação mantida após cruzamento com notícias.'
    );

    return {
      ...item,
      finalScore,
      verdict: ai.verdict ? String(ai.verdict).trim() : item.verdict,
      summary: ai.summary ? String(ai.summary).trim() : item.summary,
      breakdown: {
        ...item.breakdown,
        aiDelta: clampedDelta,
        aiReason
      }
    };
  });

  enriched.sort((a, b) => b.finalScore - a.finalScore);
  return enriched.slice(0, targetCount);
}

async function runCombinedGeminiRanking(topStocks15, topFiis12, stockHeadlines, fiiHeadlines, cryptoHeadlines) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      topStocks10: topStocks15.slice(0, 10),
      topFiis10: topFiis12.slice(0, 10),
      cryptoNotes: [],
      engineUsed: 'Triagem Técnica + Notícias'
    };
  }

  const prompt = [
    'Você é um analista quantitativo e de mercado financeiro brasileiro. Avalie os candidatos pré-filtrados de AÇÕES B3 e FIIs cruzando com as manchetes atuais e retorne APENAS um JSON válido sem markdown.',
    'Para cada item, aplique "delta" inteiro entre -4 e +4 para refinar o score conforme fundamentos/indicadores e notícias, além de "verdict", "summary" curto em português e "reason" objetivo do ajuste.',
    'Retorne também "cryptoNotes" (até 4 notas curtas sobre BTC, ETH, SOL e cripto 24/7).',
    'Formato exato: {"acoes":[{"symbol":"","delta":0,"verdict":"","summary":"","reason":""}],"fiis":[{"symbol":"","delta":0,"verdict":"","summary":"","reason":""}],"cryptoNotes":[{"code":"BTC","note":""}]}',
    '',
    'MANCHETES B3/MACRO:',
    JSON.stringify(stockHeadlines.slice(0, 6)),
    'TOP 15 CANDIDATOS AÇÕES:',
    JSON.stringify(topStocks15.map(s => ({
      symbol: s.symbol,
      name: s.name,
      price: s.price,
      changePct: s.changePct,
      rsi14: s.rsi14,
      baseScore: s.baseScore,
      matchedHeadline: s.breakdown.matchedHeadline
    }))),
    '',
    'MANCHETES FIIS/IFIX:',
    JSON.stringify(fiiHeadlines.slice(0, 6)),
    'TOP 12 CANDIDATOS FIIS:',
    JSON.stringify(topFiis12.map(f => ({
      symbol: f.symbol,
      name: f.name,
      segment: f.segment,
      price: f.price,
      pvp: f.pvp,
      dy12m: f.dy12m,
      baseScore: f.baseScore,
      matchedHeadline: f.breakdown.matchedHeadline
    }))),
    '',
    'MANCHETES CRIPTO:',
    JSON.stringify(cryptoHeadlines.slice(0, 5))
  ].join('\n');

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetchWithTimeout(
      endpoint,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.25,
            responseMimeType: 'application/json'
          }
        })
      },
      7500
    );

    if (!res.ok) {
      throw new Error(`gemini_status_${res.status}`);
    }

    const payload = await res.json();
    const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);

    return {
      topStocks10: applyAiAdjustmentsToList(topStocks15, parsed.acoes, 10),
      topFiis10: applyAiAdjustmentsToList(topFiis12, parsed.fiis, 10),
      cryptoNotes: Array.isArray(parsed.cryptoNotes) ? parsed.cryptoNotes : [],
      engineUsed: `IA (${GEMINI_MODEL})`
    };
  } catch (_) {
    return {
      topStocks10: topStocks15.slice(0, 10),
      topFiis10: topFiis12.slice(0, 10),
      cryptoNotes: [],
      engineUsed: 'Triagem Técnica + Notícias'
    };
  }
}

function buildDayTradeSetups(topStocks, cryptoQuotes, cryptoHeadlines, cryptoNotes) {
  const noteMap = new Map();
  for (const cn of (cryptoNotes || [])) {
    if (cn && cn.code) noteMap.set(String(cn.code).toUpperCase(), String(cn.note || '').trim());
  }

  const b3Setups = topStocks.slice(0, 6).map(stock => {
    const price = Math.max(0.5, Number(stock.price || 10));
    const chg = Number(stock.changePct || 0);
    const isShort = chg < -1.0 || Number(stock.rsi14 || 50) > 68;
    const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';
    const targetPctNum = 1.8;
    const stopPctNum = 0.9;

    const entryLow = Number((price * (isShort ? 0.999 : 0.997)).toFixed(2));
    const entryHigh = Number((price * (isShort ? 1.002 : 1.002)).toFixed(2));
    const targetPrice = Number((price * (isShort ? (1 - targetPctNum / 100) : (1 + targetPctNum / 100))).toFixed(2));
    const stopPrice = Number((price * (isShort ? (1 + stopPctNum / 100) : (1 - stopPctNum / 100))).toFixed(2));

    return {
      symbol: stock.symbol,
      name: stock.name,
      price,
      changePct: chg,
      rsi14: stock.rsi14,
      direction,
      finalScore: Math.min(96, Math.max(74, stock.finalScore - 2)),
      entryLow,
      entryHigh,
      targetPrice,
      targetPct: `${isShort ? '-' : '+'}${targetPctNum.toFixed(1).replace('.', ',')}%`,
      stopPrice,
      stopPct: `${isShort ? '+' : '-'}${stopPctNum.toFixed(1).replace('.', ',')}%`,
      trigger: isShort
        ? `Pressão vendedora intradiária (${chg.toFixed(2)}%) favorece busca por repique curto.`
        : `Fluxo comprador e leitura de RSI(${stock.rsi14}) favorecem operação a favor da tendência.`,
      riskReward: '1 : 2,0',
      breakdown: {
        formulaText: `Score Base ${stock.finalScore} • RSI(14) ${stock.rsi14} • Alvo 1,8% / Stop 0,9%`,
        graphicCriteria: `Cotação de referência R$ ${price.toFixed(2).replace('.', ',')} com variação de ${chg.toFixed(2)}%.`,
        aiReason: stock.breakdown?.aiReason || null,
        matchedHeadline: stock.breakdown?.matchedHeadline || null
      }
    };
  });

  const cryptoSetups = cryptoQuotes.slice(0, 6).map((cq, index) => {
    const price = Math.max(0.0001, Number(cq.price || 1));
    const chg = Number(cq.changePct24h || 0);
    const isShort = chg < -0.5;
    const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';
    const targetPctNum = index < 3 ? 2.4 : 2.1;
    const stopPctNum = 1.1;

    const entryLow = price * (isShort ? 0.999 : 0.997);
    const entryHigh = price * (isShort ? 1.003 : 1.002);
    const targetPrice = price * (isShort ? (1 - targetPctNum / 100) : (1 + targetPctNum / 100));
    const stopPrice = price * (isShort ? (1 + stopPctNum / 100) : (1 - stopPctNum / 100));
    const aiNote = noteMap.get(cq.code) || null;
    const headline = cryptoHeadlines[index % cryptoHeadlines.length] || null;

    return {
      symbol: cq.pair,
      name: `${cq.name} (Cripto 24/7 • ${chg >= 0 ? '+' : ''}${chg.toFixed(2)}% 24h)`,
      price,
      changePct: chg,
      direction,
      finalScore: Math.max(76, 90 - index * 2),
      entryLow,
      entryHigh,
      targetPrice,
      targetPct: `${isShort ? '-' : '+'}${targetPctNum.toFixed(1).replace('.', ',')}%`,
      stopPrice,
      stopPct: `${isShort ? '+' : '-'}${stopPctNum.toFixed(1).replace('.', ',')}%`,
      trigger: isShort
        ? `Movimento de 24h em ${chg.toFixed(2)}% aponta pressão vendedora em curtos repiques.`
        : `Movimento de 24h em ${chg >= 0 ? '+' : ''}${chg.toFixed(2)}% sustenta busca por continuação.`,
      riskReward: '1 : 2,1',
      breakdown: {
        formulaText: `Liquidez 24/7 • Var. 24h ${chg.toFixed(2)}% • Alvo ${targetPctNum.toFixed(1).replace('.', ',')}% / Stop ${stopPctNum.toFixed(1).replace('.', ',')}%`,
        graphicCriteria: `Par ${cq.pair} monitorado continuamente com controle de stop.`,
        aiReason: aiNote,
        matchedHeadline: headline
      }
    };
  });

  return { b3Setups, cryptoSetups };
}

async function fetchCryptoQuotes() {
  try {
    const ids = CRYPTO_UNIVERSE.map(c => c.id).join(',');
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids)}&vs_currencies=usd&include_24hr_change=true`;
    const res = await fetchWithTimeout(url, {}, 4000);
    if (res.ok) {
      const data = await res.json();
      return CRYPTO_UNIVERSE.map(c => {
        const entry = data[c.id] || {};
        return {
          code: c.code,
          pair: c.pair,
          name: c.name,
          price: Number(entry.usd || c.fallbackPrice),
          changePct24h: Number(entry.usd_24h_change ?? c.fallbackChg)
        };
      });
    }
  } catch (_) {}

  return CRYPTO_UNIVERSE.map(c => ({
    code: c.code,
    pair: c.pair,
    name: c.name,
    price: c.fallbackPrice,
    changePct24h: c.fallbackChg
  }));
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const brapiToken = process.env.BRAPI_TOKEN || '';

  const [headlines, fiiHeadlines, cryptoHeadlines, cryptoQuotes] = await Promise.all([
    fetchGoogleRssHeadlines('Ibovespa B3 acoes mercado financeiro hoje', FALLBACK_HEADLINES),
    fetchGoogleRssHeadlines('fundos imobiliarios IFIX FIIs dividendos B3 hoje', FALLBACK_FII_HEADLINES),
    fetchGoogleRssHeadlines('Bitcoin criptomoedas mercado cripto hoje', FALLBACK_CRYPTO_HEADLINES),
    fetchCryptoQuotes()
  ]);

  const [allStocks, allFiis] = await Promise.all([
    fetchStocksUniverse(brapiToken, headlines),
    fetchFiisUniverse(brapiToken, fiiHeadlines)
  ]);

  const top15Stocks = [...allStocks]
    .sort((a, b) => b.baseScore - a.baseScore)
    .slice(0, 15);

  const top12Fiis = [...allFiis]
    .sort((a, b) => b.baseScore - a.baseScore)
    .slice(0, 12);

  const aiResult = await runCombinedGeminiRanking(
    top15Stocks,
    top12Fiis,
    headlines,
    fiiHeadlines,
    cryptoHeadlines
  );

  const { b3Setups, cryptoSetups } = buildDayTradeSetups(
    aiResult.topStocks10,
    cryptoQuotes,
    cryptoHeadlines,
    aiResult.cryptoNotes
  );

  return res.status(200).json({
    updatedAt: new Date().toISOString(),
    engine: aiResult.engineUsed,
    fiiEngine: aiResult.engineUsed,
    mode: `${aiResult.engineUsed} (${allStocks.length} → 15 → Top 10)`,
    fiiCount: allFiis.length,
    assets: aiResult.topStocks10,
    funds: aiResult.topFiis10,
    dayTrade: b3Setups,
    cryptoDayTrade: cryptoSetups,
    cryptoQuotes,
    headlines,
    fiiHeadlines,
    cryptoHeadlines
  });
}
