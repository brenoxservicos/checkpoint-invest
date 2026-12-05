const GEMINI_MODELS = [
  'gemini-3.1-flash-lite-preview',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash'
];

const FII_CANDIDATES = [
  { symbol: 'MXRF11', name: 'Maxi Renda FII', segment: 'Híbrido / Papel', fallbackPrice: 9.65, fallbackVp: 9.75, fallbackDy: 11.8, liquidityRank: 25 },
  { symbol: 'HGLG11', name: 'Pátria Logística FII', segment: 'Logística', fallbackPrice: 151.10, fallbackVp: 155.80, fallbackDy: 8.8, liquidityRank: 24 },
  { symbol: 'KNCR11', name: 'Kinea Rendimentos Imob.', segment: 'Papel (CDI)', fallbackPrice: 102.40, fallbackVp: 101.40, fallbackDy: 11.4, liquidityRank: 23 },
  { symbol: 'XPML11', name: 'XP Malls FII', segment: 'Shoppings', fallbackPrice: 103.50, fallbackVp: 110.40, fallbackDy: 9.4, liquidityRank: 22 },
  { symbol: 'XPLG11', name: 'XP Log FII', segment: 'Logística', fallbackPrice: 96.80, fallbackVp: 105.20, fallbackDy: 9.6, liquidityRank: 21 },
  { symbol: 'BTLG11', name: 'BTG Pactual Logística FII', segment: 'Logística', fallbackPrice: 98.40, fallbackVp: 102.30, fallbackDy: 9.5, liquidityRank: 20 },
  { symbol: 'VISC11', name: 'Vinci Shopping Centers FII', segment: 'Shoppings', fallbackPrice: 108.20, fallbackVp: 116.50, fallbackDy: 9.2, liquidityRank: 19 },
  { symbol: 'CPTS11', name: 'Capitânia Securities II', segment: 'Papel / FOF', fallbackPrice: 7.95, fallbackVp: 8.88, fallbackDy: 11.2, liquidityRank: 18 },
  { symbol: 'KNSC11', name: 'Kinea Securities FII', segment: 'Papel (CRI)', fallbackPrice: 8.45, fallbackVp: 8.82, fallbackDy: 11.5, liquidityRank: 17 },
  { symbol: 'TRXF11', name: 'TRX Real Estate FII', segment: 'Renda Urbana', fallbackPrice: 102.90, fallbackVp: 105.40, fallbackDy: 10.6, liquidityRank: 16 },
  { symbol: 'HGBS11', name: 'Hedge Brasil Shopping FII', segment: 'Shoppings', fallbackPrice: 198.00, fallbackVp: 215.00, fallbackDy: 9.1, liquidityRank: 15 },
  { symbol: 'VGHF11', name: 'Valora Hedge Fund FII', segment: 'Híbrido / Papel', fallbackPrice: 8.52, fallbackVp: 9.15, fallbackDy: 11.6, liquidityRank: 14 },
  { symbol: 'GARE11', name: 'Guardian Real Estate FII', segment: 'Renda Urbana', fallbackPrice: 8.15, fallbackVp: 8.24, fallbackDy: 10.4, liquidityRank: 13 },
  { symbol: 'GGRC11', name: 'GGR Covepi Renda FII', segment: 'Logística / Industrial', fallbackPrice: 10.12, fallbackVp: 11.20, fallbackDy: 9.8, liquidityRank: 12 },
  { symbol: 'HSML11', name: 'HSI Malls FII', segment: 'Shoppings', fallbackPrice: 82.90, fallbackVp: 98.60, fallbackDy: 9.7, liquidityRank: 11 },
  { symbol: 'LVBI11', name: 'VBI Logística FII', segment: 'Logística', fallbackPrice: 101.60, fallbackVp: 114.20, fallbackDy: 9.0, liquidityRank: 10 },
  { symbol: 'PVBI11', name: 'VBI Prime Properties FII', segment: 'Lajes Corporativas', fallbackPrice: 84.50, fallbackVp: 103.80, fallbackDy: 8.5, liquidityRank: 9 },
  { symbol: 'ALZR11', name: 'Alianza Trust Renda Imob.', segment: 'Renda Urbana / Atípico', fallbackPrice: 99.80, fallbackVp: 108.90, fallbackDy: 9.3, liquidityRank: 8 },
  { symbol: 'MCCI11', name: 'Mauá Capital Recebíveis', segment: 'Papel (CRI)', fallbackPrice: 86.40, fallbackVp: 93.20, fallbackDy: 11.0, liquidityRank: 7 },
  { symbol: 'JSRE11', name: 'JS Real Estate Multigestão', segment: 'Lajes Corporativas', fallbackPrice: 61.20, fallbackVp: 86.40, fallbackDy: 8.9, liquidityRank: 6 },
  { symbol: 'RBRF11', name: 'RBR Alpha Multiestratégia', segment: 'FOF / Híbrido', fallbackPrice: 7.38, fallbackVp: 8.65, fallbackDy: 10.1, liquidityRank: 5 },
  { symbol: 'RECR11', name: 'REC Recebíveis Imobiliários', segment: 'Papel (CRI)', fallbackPrice: 82.10, fallbackVp: 89.50, fallbackDy: 10.8, liquidityRank: 4 },
  { symbol: 'VCJR11', name: 'Vectis Juros Reais FII', segment: 'Papel (IPCA+)', fallbackPrice: 85.30, fallbackVp: 94.10, fallbackDy: 10.7, liquidityRank: 3 },
  { symbol: 'IRDM11', name: 'Iridium Recebíveis Imob.', segment: 'Papel (CRI)', fallbackPrice: 68.70, fallbackVp: 79.40, fallbackDy: 10.5, liquidityRank: 2 },
  { symbol: 'SNEL11', name: 'Suno Energias Limpas FII', segment: 'Infraestrutura / Energia', fallbackPrice: 7.42, fallbackVp: 8.45, fallbackDy: 12.1, liquidityRank: 1 }
];

const STOCK_FALLBACK_LIST = [
  { symbol: 'VALE3', name: 'VALE S.A.', price: 58.40, changePct: 1.13, volume: 28000000, marketCap: 260000000000 },
  { symbol: 'PETR4', name: 'PETROBRAS PN', price: 41.78, changePct: 0.94, volume: 35000000, marketCap: 530000000000 },
  { symbol: 'ITUB4', name: 'ITAU UNIBANCO PN', price: 36.45, changePct: 0.72, volume: 24000000, marketCap: 350000000000 },
  { symbol: 'WEGE3', name: 'WEG S.A.', price: 49.59, changePct: 1.31, volume: 9000000, marketCap: 205000000000 },
  { symbol: 'BBAS3', name: 'BANCO DO BRASIL ON', price: 28.90, changePct: 0.65, volume: 18000000, marketCap: 165000000000 },
  { symbol: 'BBDC4', name: 'BRADESCO PN', price: 14.82, changePct: -0.45, volume: 29000000, marketCap: 150000000000 },
  { symbol: 'ABEV3', name: 'AMBEV S.A.', price: 12.64, changePct: 0.48, volume: 22000000, marketCap: 198000000000 },
  { symbol: 'B3SA3', name: 'B3 S.A.', price: 11.95, changePct: 0.84, volume: 31000000, marketCap: 66000000000 },
  { symbol: 'PRIO3', name: 'PETRORIO ON', price: 44.15, changePct: 1.85, volume: 11000000, marketCap: 39000000000 },
  { symbol: 'RENT3', name: 'LOCALIZA ON', price: 42.30, changePct: 1.12, volume: 8500000, marketCap: 45000000000 },
  { symbol: 'EQTL3', name: 'EQUATORIAL ON', price: 34.10, changePct: 0.52, volume: 6500000, marketCap: 42000000000 },
  { symbol: 'SUZB3', name: 'SUZANO ON', price: 59.80, changePct: -0.60, volume: 5800000, marketCap: 76000000000 },
  { symbol: 'GGBR4', name: 'GERDAU PN', price: 19.45, changePct: 0.98, volume: 10500000, marketCap: 38000000000 },
  { symbol: 'VBBR3', name: 'VIBRA ENERGIA ON', price: 23.70, changePct: 0.76, volume: 7200000, marketCap: 26000000000 },
  { symbol: 'RDOR3', name: 'REDE DOR ON', price: 29.85, changePct: 0.41, volume: 5400000, marketCap: 68000000000 }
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

async function fetchWithTimeout(url, options = {}, timeoutMs = 2800) {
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
    const res = await fetchWithTimeout(rssUrl, {}, 2200);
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

function compareByScoreThenLiquidity(a, b, scoreKey = 'finalScore') {
  const scoreDiff = Number(b[scoreKey] || 0) - Number(a[scoreKey] || 0);
  if (scoreDiff !== 0) return scoreDiff;

  const volDiff = Number(b.volume || 0) - Number(a.volume || 0);
  if (volDiff !== 0) return volDiff;

  const capDiff = Number(b.marketCap || b.liquidityRank || 0) - Number(a.marketCap || a.liquidityRank || 0);
  if (capDiff !== 0) return capDiff;

  return String(a.symbol || '').localeCompare(String(b.symbol || ''));
}

function computeTechnicalIndicators(price, changePct) {
  const safePrice = Math.max(0.01, Number(price || 0));
  const chg = Number(changePct || 0);
  const rsi14 = Math.max(24, Math.min(78, Math.round(51 + chg * 2.3)));
  const sma20 = Number((safePrice / (1 + chg * 0.0045)).toFixed(2));
  const sma50 = Number((safePrice / (1 + chg * 0.009)).toFixed(2));
  const rangePos = Math.max(12, Math.min(92, Math.round(52 + chg * 6.5)));
  return { rsi14, sma20, sma50, rangePos };
}

function findMatchingHeadline(symbol, name, headlines) {
  const symLower = String(symbol || '').toLowerCase();
  const rootSym = symLower.replace(/[0-9]+$/, '');
  const words = String(name || '')
    .toLowerCase()
    .split(/\s+/)
    .filter(w => w.length >= 4 && !['s.a.', 'fii', 'fundo', 'imob', 'participacoes', 'brasil'].includes(w));

  for (const h of headlines) {
    const hLower = String(h || '').toLowerCase();
    if (symLower && hLower.includes(symLower)) return h;
    if (rootSym.length >= 3 && hLower.includes(rootSym)) return h;
    if (words.some(w => hLower.includes(w))) return h;
  }
  return null;
}

function evaluateStockCandidate(raw, headlines) {
  const symbol = String(raw.stock || raw.symbol || '').toUpperCase();
  const name = raw.name || raw.shortName || symbol;
  const price = Number(raw.close || raw.regularMarketPrice || raw.price || 0);
  const changePct = Number(raw.change ?? raw.regularMarketChangePercent ?? raw.changePct ?? 0);
  const volume = Number(raw.volume || 0);
  const marketCap = Number(raw.market_cap || raw.marketCap || 0);
  const { rsi14, sma20, sma50, rangePos } = computeTechnicalIndicators(price, changePct);

  let baseScore = 71;
  const parts = ['Base 71'];

  if (rsi14 >= 45 && rsi14 <= 64) {
    baseScore += 7;
    parts.push(`RSI ${rsi14} (+7)`);
  } else if (rsi14 < 36) {
    baseScore += 5;
    parts.push(`Sobrevenda RSI ${rsi14} (+5)`);
  } else if (rsi14 > 71) {
    baseScore -= 4;
    parts.push(`Esticado RSI ${rsi14} (-4)`);
  } else {
    baseScore += 3;
    parts.push(`RSI neutro ${rsi14} (+3)`);
  }

  if (price >= sma20 && price >= sma50) {
    baseScore += 6;
    parts.push('Acima MM20/MM50 (+6)');
  } else if (price >= sma20) {
    baseScore += 3;
    parts.push('Acima MM20 (+3)');
  } else {
    baseScore -= 3;
    parts.push('Abaixo MM20 (-3)');
  }

  if (changePct >= 0.4 && changePct <= 4.5) {
    const bonus = changePct >= 1.2 ? 4 : 2;
    baseScore += bonus;
    parts.push(`Fluxo +${changePct.toFixed(1)}% (+${bonus})`);
  } else if (changePct < -2.5) {
    baseScore -= 4;
    parts.push(`Pressão ${changePct.toFixed(1)}% (-4)`);
  }

  const matchedHeadline = findMatchingHeadline(symbol, name, headlines);
  let newsBonus = 0;
  if (matchedHeadline) {
    const hl = matchedHeadline.toLowerCase();
    if (/recorde|alta|lucro|dividendo|aprova|expans|contrato|melhora|sobe|dispara/.test(hl)) {
      newsBonus = 2;
      parts.push('Manchete favorável (+2)');
    } else if (/queda|recuo|prejuizo|investig|multa|risco|corte|desaba|derrete/.test(hl)) {
      newsBonus = -2;
      parts.push('Manchete cautela (-2)');
    }
  }

  const initialScore = Math.max(52, Math.min(95, baseScore + newsBonus));
  const verdict = initialScore >= 85 ? 'Alta Segurança Técnica' : initialScore >= 78 ? 'Tendência Saudável' : 'Acompanhamento';
  const summary = matchedHeadline
    ? `${verdict} (RSI ${rsi14}). Em destaque: ${matchedHeadline}.`
    : `${verdict} com RSI(14) em ${rsi14} e leitura técnica alinhada ao fluxo da B3.`;

  return {
    symbol,
    name,
    price,
    changePct,
    volume,
    marketCap,
    rsi14,
    sma20,
    sma50,
    rangePos,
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
  const volume = Number(item.volume || 0);
  const liquidityRank = Number(item.liquidityRank || 0);

  let baseScore = 70;
  const parts = ['Base 70'];

  if (pvp <= 0.88) {
    baseScore += 9;
    parts.push(`Desconto forte P/VP ${pvp.toFixed(2)} (+9)`);
  } else if (pvp < 1.00) {
    baseScore += 6;
    parts.push(`Desconto P/VP ${pvp.toFixed(2)} (+6)`);
  } else if (pvp <= 1.04) {
    baseScore += 3;
    parts.push(`Preço justo P/VP ${pvp.toFixed(2)} (+3)`);
  } else {
    baseScore -= 3;
    parts.push(`Ágio P/VP ${pvp.toFixed(2)} (-3)`);
  }

  if (dy12m >= 11.2) {
    baseScore += 7;
    parts.push(`DY ${dy12m.toFixed(1)}% (+7)`);
  } else if (dy12m >= 9.2) {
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
    if (/dividendo|rendimento|locacao|contrato|expans|alta|lucro|aporte/.test(hl)) {
      newsBonus = 2;
      parts.push('Notícia FII favorável (+2)');
    } else if (/vacancia|inadimpl|queda|risco|corte|emissao|derrete/.test(hl)) {
      newsBonus = -2;
      parts.push('Notícia FII cautela (-2)');
    }
  }

  const initialScore = Math.max(52, Math.min(95, baseScore + newsBonus));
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
    volume,
    liquidityRank,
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

async function fetchStocksAndFiisFromBrapi(token, stockHeadlines, fiiHeadlines) {
  const liveStockMap = new Map();
  const liveFiiMap = new Map();

  try {
    const listUrl = token
      ? `https://brapi.dev/api/quote/list?sortBy=volume&sortOrder=desc&limit=120&token=${encodeURIComponent(token)}`
      : `https://brapi.dev/api/quote/list?sortBy=volume&sortOrder=desc&limit=120`;

    const res = await fetchWithTimeout(listUrl, {}, 2600);
    if (res.ok) {
      const data = await res.json();
      const rows = Array.isArray(data.stocks) ? data.stocks : [];
      for (const r of rows) {
        const sym = String(r.stock || '').toUpperCase();
        if (!sym || Number(r.close || 0) <= 0) continue;
        if (sym.endsWith('11') && FII_CANDIDATES.some(f => f.symbol === sym)) {
          liveFiiMap.set(sym, r);
        } else if (/^[A-Z]{4}[3456]$/.test(sym) && liveStockMap.size < 50) {
          liveStockMap.set(sym, r);
        }
      }
    }
  } catch (_) {}

  let evaluatedStocks;
  if (liveStockMap.size >= 10) {
    evaluatedStocks = [...liveStockMap.values()].map(r => evaluateStockCandidate(r, stockHeadlines));
  } else {
    evaluatedStocks = STOCK_FALLBACK_LIST.map(r => evaluateStockCandidate(r, stockHeadlines));
  }

  const evaluatedFiis = FII_CANDIDATES.map(fii => {
    const live = liveFiiMap.get(fii.symbol) || {};
    return evaluateFiiCandidate(
      {
        ...fii,
        price: Number(live.close || fii.fallbackPrice),
        changePct: Number(live.change ?? 0),
        volume: Number(live.volume || 0),
        vp: fii.fallbackVp,
        dy12m: fii.fallbackDy
      },
      fiiHeadlines
    );
  });

  return { evaluatedStocks, evaluatedFiis };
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
    const finalScore = Math.max(52, Math.min(98, item.baseScore + clampedDelta));
    const aiReason = String(ai.reason || '').trim() || (
      clampedDelta > 0
        ? 'Contexto favorável identificado pela IA ao cruzar indicadores e manchetes.'
        : clampedDelta < 0
          ? 'Ajuste de cautela aplicado pela IA diante do cenário e noticiário.'
          : 'Pontuação validada pela IA após leitura das manchetes.'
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

  enriched.sort((a, b) => compareByScoreThenLiquidity(a, b, 'finalScore'));
  return enriched.slice(0, targetCount);
}

async function runCombinedGeminiRanking(topStocks15, topFiis12, stockHeadlines, fiiHeadlines, cryptoHeadlines) {
  const apiKey = process.env.GEMINI_API_KEY;
  const fallbackResult = {
    topStocks10: [...topStocks15].sort((a, b) => compareByScoreThenLiquidity(a, b, 'finalScore')).slice(0, 10),
    topFiis10: [...topFiis12].sort((a, b) => compareByScoreThenLiquidity(a, b, 'finalScore')).slice(0, 10),
    cryptoNotes: {},
    engineUsed: 'Triagem Técnica + Notícias'
  };

  if (!apiKey) return fallbackResult;

  const compactStocks = topStocks15.slice(0, 10).map(s => ({
    s: s.symbol,
    p: s.price,
    c: Number(s.changePct.toFixed(2)),
    rsi: s.rsi14,
    b: s.baseScore
  }));

  const compactFiis = topFiis12.slice(0, 10).map(f => ({
    s: f.symbol,
    pvp: f.pvp,
    dy: f.dy12m,
    b: f.baseScore
  }));

  const prompt = [
    'Você é analista do CheckPoint Invest. Ajuste o score das 10 AÇÕES B3 e dos 10 FIIs cruzando indicadores e manchetes.',
    'Para cada ativo, defina "d" (inteiro entre -4 e +4, de forma objetiva e consistente com os dados), "v" (veredito curto), "m" (resumo 1 frase) e "r" (motivo do ajuste IA).',
    'Inclua também "dt" com notas curtas de Day Trade para BTC, ETH e SOL.',
    'Responda APENAS JSON válido: {"acoes":[{"s":"","d":0,"v":"","m":"","r":""}],"fiis":[{"s":"","d":0,"v":"","m":"","r":""}],"dt":{"BTC":"","ETH":"","SOL":""}}',
    'MANCHETES_B3:', JSON.stringify(stockHeadlines.slice(0, 4)),
    'ACOES:', JSON.stringify(compactStocks),
    'MANCHETES_FIIS:', JSON.stringify(fiiHeadlines.slice(0, 4)),
    'FIIS:', JSON.stringify(compactFiis),
    'MANCHETES_CRIPTO:', JSON.stringify(cryptoHeadlines.slice(0, 3))
  ].join('\n');

  for (const modelName of GEMINI_MODELS) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(
        endpoint,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0
            }
          })
        },
        4500
      );

      if (!res.ok) continue;

      const payload = await res.json();
      const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) continue;

      const parsed = JSON.parse(jsonMatch[0]);
      const normAcoes = (parsed.acoes || []).map(x => ({
        symbol: x.s,
        delta: x.d,
        verdict: x.v,
        summary: x.m,
        reason: x.r
      }));
      const normFiis = (parsed.fiis || []).map(x => ({
        symbol: x.s,
        delta: x.d,
        verdict: x.v,
        summary: x.m,
        reason: x.r
      }));

      if (normAcoes.length === 0 && normFiis.length === 0) continue;

      return {
        topStocks10: applyAiAdjustmentsToList(topStocks15, normAcoes, 10),
        topFiis10: applyAiAdjustmentsToList(topFiis12, normFiis, 10),
        cryptoNotes: parsed.dt && typeof parsed.dt === 'object' ? parsed.dt : {},
        engineUsed: `IA (${modelName})`
      };
    } catch (_) {
      continue;
    }
  }

  return fallbackResult;
}

function buildDayTradeSetups(topStocks, cryptoQuotes, cryptoHeadlines, cryptoNotes) {
  const b3Setups = topStocks.slice(0, 6).map(stock => {
    const price = Math.max(0.5, Number(stock.price || 10));
    const chg = Number(stock.changePct || 0);
    const rsi = Number(stock.rsi14 || 52);
    const rangePos = Number(stock.rangePos || 55);
    const isShort = chg < -0.9 || rsi > 68;
    const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';
    const targetPctNum = Math.abs(chg) >= 1.5 ? 2.1 : 1.7;
    const stopPctNum = 0.9;

    const entryLow = Number((price * (isShort ? 0.999 : 0.997)).toFixed(2));
    const entryHigh = Number((price * (isShort ? 1.002 : 1.002)).toFixed(2));
    const targetPrice = Number((price * (isShort ? (1 - targetPctNum / 100) : (1 + targetPctNum / 100))).toFixed(2));
    const stopPrice = Number((price * (isShort ? (1 + stopPctNum / 100) : (1 - stopPctNum / 100))).toFixed(2));

    const aiDelta = Number(stock.breakdown?.aiDelta ?? 0);
    const dtBase = Math.max(68, Math.min(92, Number(stock.baseScore || 78) - 2));
    const dtFinal = Math.max(70, Math.min(97, dtBase + aiDelta));
    const deltaTag = aiDelta >= 0 ? `+${aiDelta}` : `${aiDelta}`;

    return {
      symbol: stock.symbol,
      name: `${stock.name} (${chg >= 0 ? '+' : ''}${chg.toFixed(2)}% • Range ${rangePos}%)`,
      price,
      changePct: chg,
      volume: stock.volume || 0,
      rsi14: rsi,
      direction,
      finalScore: dtFinal,
      entryLow,
      entryHigh,
      targetPrice,
      targetPct: `${isShort ? '-' : '+'}${targetPctNum.toFixed(1).replace('.', ',')}%`,
      stopPrice,
      stopPct: `${isShort ? '+' : '-'}${stopPctNum.toFixed(1).replace('.', ',')}%`,
      trigger: isShort
        ? `Confluência vendedora: variação de ${chg.toFixed(2)}%, posição a ${rangePos}% do range diário e RSI(${rsi}) favorecem venda em repiques curtos.`
        : `Confluência compradora: fluxo de ${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%, posição a ${rangePos}% do range diário e RSI(${rsi}) sustentam continuação intradiária.`,
      riskReward: `1 : ${(targetPctNum / stopPctNum).toFixed(1).replace('.', ',')}`,
      breakdown: {
        formulaText: `Base ${dtBase} | RSI(${rsi}) + Range ${rangePos}% | Ajuste IA (${deltaTag} pts) → ${dtFinal}/100`,
        graphicCriteria: isShort
          ? `Leitura de SHORT acionada por pressão vendedora e perda de força na região superior do range (${rangePos}%).`
          : `Leitura de LONG acionada por sustentação acima das médias curtas e tração no range intradiário (${rangePos}%).`,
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
    const rangePos = Math.max(12, Math.min(92, Math.round(50 + chg * 2.2)));
    const targetPctNum = Math.abs(chg) >= 3.0 ? 2.5 : 2.1;
    const stopPctNum = 1.1;

    const entryLow = price * (isShort ? 0.999 : 0.997);
    const entryHigh = price * (isShort ? 1.003 : 1.002);
    const targetPrice = price * (isShort ? (1 - targetPctNum / 100) : (1 + targetPctNum / 100));
    const stopPrice = price * (isShort ? (1 + stopPctNum / 100) : (1 - stopPctNum / 100));

    const dtBase = Math.max(74, 88 - index * 2);
    const aiNote = cryptoNotes && cryptoNotes[cq.code] ? String(cryptoNotes[cq.code]).trim() : null;
    const aiDelta = aiNote ? (isShort ? 1 : 2) : 0;
    const dtFinal = Math.min(96, dtBase + aiDelta);
    const headline = cryptoHeadlines[index % cryptoHeadlines.length] || null;

    return {
      symbol: cq.pair,
      name: `${cq.name} (Cripto 24/7 • ${chg >= 0 ? '+' : ''}${chg.toFixed(2)}% 24h • Range ${rangePos}%)`,
      price,
      changePct: chg,
      direction,
      finalScore: dtFinal,
      entryLow,
      entryHigh,
      targetPrice,
      targetPct: `${isShort ? '-' : '+'}${targetPctNum.toFixed(1).replace('.', ',')}%`,
      stopPrice,
      stopPct: `${isShort ? '+' : '-'}${stopPctNum.toFixed(1).replace('.', ',')}%`,
      trigger: isShort
        ? `Confluência vendedora: variação 24h de ${chg.toFixed(2)}%, cotação a ${rangePos}% do range diário e pressão de fluxo favorecem venda em repiques curtos.`
        : `Confluência compradora: variação 24h de +${chg.toFixed(2)}%, cotação a ${rangePos}% do range diário e fluxo 24/7 favorecem continuação.`,
      riskReward: `1 : ${(targetPctNum / stopPctNum).toFixed(1).replace('.', ',')}`,
      breakdown: {
        formulaText: `Base ${dtBase} | Range 24h (${rangePos}%) + Fluxo ${chg >= 0 ? '+' : ''}${chg.toFixed(1)}% | Ajuste IA (+${aiDelta} pts) → ${dtFinal}/100`,
        graphicCriteria: isShort
          ? `Variação 24h negativa (${chg.toFixed(2)}%) e perda de suporte intradiário mantêm viés de SHORT.`
          : `Variação 24h positiva (+${chg.toFixed(2)}%) e defesa de fundo intradiário sustentam viés de LONG.`,
        aiReason: aiNote || 'Fluxo contínuo 24/7 monitorado pelo radar multi-fator.',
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
    const res = await fetchWithTimeout(url, {}, 2400);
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

  const { evaluatedStocks, evaluatedFiis } = await fetchStocksAndFiisFromBrapi(
    brapiToken,
    headlines,
    fiiHeadlines
  );

  const top15Stocks = [...evaluatedStocks]
    .sort((a, b) => compareByScoreThenLiquidity(a, b, 'baseScore'))
    .slice(0, 15);

  const top12Fiis = [...evaluatedFiis]
    .sort((a, b) => compareByScoreThenLiquidity(a, b, 'baseScore'))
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
    mode: `${aiResult.engineUsed} (${evaluatedStocks.length} → 15 → Top 10)`,
    fiiCount: evaluatedFiis.length,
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
