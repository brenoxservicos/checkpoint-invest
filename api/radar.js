const GEMINI_MODELS = [
  'gemini-3.1-flash-lite-preview',
  'gemini-2.5-flash-lite'
];

let lastRadarSnapshot = {
  timestamp: 0,
  fingerprint: '',
  stockAdjustments: new Map(),
  fiiAdjustments: new Map(),
  previousStockOrder: [],
  previousFiiOrder: [],
  payload: null
};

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
  { symbol: 'PETR4', name: 'PETROBRAS PN', price: 41.78, changePct: 0.94, volume: 35000000, marketCap: 530000000000 },
  { symbol: 'ITUB4', name: 'ITAU UNIBANCO PN', price: 36.45, changePct: 0.72, volume: 24000000, marketCap: 350000000000 },
  { symbol: 'VALE3', name: 'VALE S.A.', price: 58.40, changePct: 1.13, volume: 28000000, marketCap: 260000000000 },
  { symbol: 'WEGE3', name: 'WEG S.A.', price: 49.59, changePct: 1.31, volume: 9000000, marketCap: 205000000000 },
  { symbol: 'ABEV3', name: 'AMBEV S.A.', price: 12.64, changePct: 0.48, volume: 22000000, marketCap: 198000000000 },
  { symbol: 'BBAS3', name: 'BANCO DO BRASIL ON', price: 28.90, changePct: 0.65, volume: 18000000, marketCap: 165000000000 },
  { symbol: 'BBDC4', name: 'BRADESCO PN', price: 14.82, changePct: -0.45, volume: 29000000, marketCap: 150000000000 },
  { symbol: 'ITSA4', name: 'ITAUSA PN', price: 10.45, changePct: 0.58, volume: 21000000, marketCap: 112000000000 },
  { symbol: 'SUZB3', name: 'SUZANO ON', price: 59.80, changePct: -0.60, volume: 5800000, marketCap: 76000000000 },
  { symbol: 'RDOR3', name: 'REDE DOR ON', price: 29.85, changePct: 0.41, volume: 5400000, marketCap: 68000000000 },
  { symbol: 'B3SA3', name: 'B3 S.A.', price: 11.95, changePct: 0.84, volume: 31000000, marketCap: 66000000000 },
  { symbol: 'VIVT3', name: 'TELEFONICA BRASIL ON', price: 51.20, changePct: 0.42, volume: 3900000, marketCap: 84000000000 },
  { symbol: 'ELET3', name: 'ELETROBRAS ON', price: 39.60, changePct: 0.88, volume: 9500000, marketCap: 91000000000 },
  { symbol: 'RENT3', name: 'LOCALIZA ON', price: 42.30, changePct: 1.12, volume: 8500000, marketCap: 45000000000 },
  { symbol: 'EQTL3', name: 'EQUATORIAL ON', price: 34.10, changePct: 0.52, volume: 6500000, marketCap: 42000000000 },
  { symbol: 'PRIO3', name: 'PETRORIO ON', price: 44.15, changePct: 1.85, volume: 11000000, marketCap: 39000000000 },
  { symbol: 'GGBR4', name: 'GERDAU PN', price: 19.45, changePct: 0.98, volume: 10500000, marketCap: 38000000000 },
  { symbol: 'SBSP3', name: 'SABESP ON', price: 96.40, changePct: 0.64, volume: 4800000, marketCap: 65000000000 },
  { symbol: 'EMBR3', name: 'EMBRAER ON', price: 54.80, changePct: 1.45, volume: 7900000, marketCap: 40000000000 },
  { symbol: 'RADL3', name: 'RAIADROGASIL ON', price: 24.90, changePct: 0.35, volume: 7400000, marketCap: 42000000000 },
  { symbol: 'TIMS3', name: 'TIM ON', price: 17.85, changePct: 0.51, volume: 8100000, marketCap: 43000000000 },
  { symbol: 'RAIL3', name: 'RUMO ON', price: 21.30, changePct: 0.75, volume: 9800000, marketCap: 39500000000 },
  { symbol: 'CMIG4', name: 'CEMIG PN', price: 11.40, changePct: 0.62, volume: 14200000, marketCap: 32500000000 },
  { symbol: 'CPLE6', name: 'COPEL PNB', price: 10.25, changePct: 0.49, volume: 12600000, marketCap: 30500000000 },
  { symbol: 'VBBR3', name: 'VIBRA ENERGIA ON', price: 23.70, changePct: 0.76, volume: 7200000, marketCap: 26000000000 }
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

const NOISE_REGEX = /\b(futebol|brasileir[aã]o|flamengo|palmeiras|corinthians|botafogo|vasco|gr[eê]mio|inter|s[aã]o paulo|tite|ney|nba|ufc|novela|bbb|show|setlist|filme|filmes|s[eé]rie|cinema|hor[oó]scopo|receita|trilha|homic[ií]dio|acidente)\b/i;

const CATEGORY_ALLOW_REGEX = {
  stocks: /\b(ibovespa|b3|bolsa|a[cç][oõ]es|a[cç][aã]o|mercado financeiro|selic|juros|d[oó]lar|copom|ipca|infla[cç][aã]o|petrobras|petr4|petr3|vale|vale3|gerdau|ggbr4|min[eé]rio|siderurgia|ita[uú]|itub4|bradesco|bbdc4|banco do brasil|bbas3|bancos|weg|wege3|ambev|abev3|eletrobras|elet3|energia|saneamento|sabesp|sa[uú]de|rede d'or|dividendos|balan[cç]o|lucro|investidor|wall street|nasdaq|s&p)\b/i,
  fiis: /\b(fii|fiis|fundo imobili[aá]rio|fundos imobili[aá]rios|ifix|p\/vp|cotistas|mxrf11|hglg11|kncr11|xpml11|xplg11|btlg11|visc11|cpts11|trxf11|alzr11|irdm11|snel11|lajes corporativas|galp[oõ]es log[ií]sticos|fiagro|clube fii)\b/i,
  crypto: /\b(bitcoin|btc|ethereum|eth|solana|sol|cripto|criptomoeda|criptomoedas|blockchain|binance|coinbase|etf|altcoin|xrp|ripple|bnb|dogecoin|cardano|defi|stablecoin|usdt|token)\b/i
};

const SIMILARITY_STOPWORDS = new Set([
  'para', 'sobre', 'hoje', 'apos', 'após', 'pela', 'pelo', 'pelas', 'pelos',
  'mais', 'menos', 'entre', 'com', 'sem', 'por', 'das', 'dos', 'uma', 'uns',
  'umas', 'que', 'onde', 'quando', 'como', 'feira', 'segunda', 'terca', 'terça',
  'quarta', 'quinta', 'sexta', 'mercado', 'bolsa', 'ibovespa', 'bitcoin', 'criptomoedas'
]);

function extractHeadlineTokens(title = '') {
  const normalized = String(title)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ');

  const tokens = normalized
    .split(/\s+/)
    .filter(w => w.length >= 4 && !SIMILARITY_STOPWORDS.has(w));

  return new Set(tokens);
}

function isTooSimilarHeadline(candidateTitle, selectedTitles, threshold = 0.55) {
  const candTokens = extractHeadlineTokens(candidateTitle);
  if (candTokens.size < 3) return false;

  for (const existing of selectedTitles) {
    const existingTokens = extractHeadlineTokens(existing);
    if (existingTokens.size < 3) continue;

    let overlap = 0;
    for (const tok of candTokens) {
      if (existingTokens.has(tok)) overlap++;
    }

    const minSize = Math.min(candTokens.size, existingTokens.size);
    if (minSize > 0 && (overlap / minSize) >= threshold) {
      return true;
    }
  }

  return false;
}

function isRelevantFinanceHeadline(title, category = 'stocks') {
  if (!title || title.length < 18) return false;
  if (NOISE_REGEX.test(title)) return false;

  if (category === 'fiis' && /\b[A-Z]{4}[3456]\b/.test(title)) {
    return false;
  }

  const allowRegex = CATEGORY_ALLOW_REGEX[category] || CATEGORY_ALLOW_REGEX.stocks;
  return allowRegex.test(title);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 2600) {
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

function parseRssItemsWithRecency(xml, category, maxAgeHours = 96, maxItems = 15) {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  const nowMs = Date.now();
  const maxAgeMs = maxAgeHours * 3600 * 1000;
  const parsed = [];

  for (const match of items) {
    const block = match[1];
    const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
    if (!titleMatch || !titleMatch[1]) continue;

    const cleanTitle = decodeXmlEntities(titleMatch[1]).replace(/\s+-\s+[^-]+$/, '').trim();
    if (!isRelevantFinanceHeadline(cleanTitle, category)) continue;

    const pubDateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const pubTime = pubDateMatch && pubDateMatch[1] ? Date.parse(pubDateMatch[1].trim()) : NaN;

    if (!Number.isNaN(pubTime) && (nowMs - pubTime) > maxAgeMs) {
      continue;
    }

    parsed.push({
      title: cleanTitle,
      pubTime: Number.isNaN(pubTime) ? 0 : pubTime
    });
  }

  parsed.sort((a, b) => b.pubTime - a.pubTime);

  const uniqueTitles = [];
  for (const entry of parsed) {
    if (uniqueTitles.includes(entry.title)) continue;
    if (isTooSimilarHeadline(entry.title, uniqueTitles, 0.55)) continue;
    uniqueTitles.push(entry.title);
    if (uniqueTitles.length >= maxItems) break;
  }

  return uniqueTitles;
}

async function fetchGoogleRssHeadlines(queriesList, category, fallbackList, maxAgeHours = 96, maxItems = 15) {
  const collected = [];

  const responses = await Promise.all(
    queriesList.map(async q => {
      try {
        const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
        const res = await fetchWithTimeout(rssUrl, {}, 2100);
        if (!res.ok) return [];
        const xml = await res.text();
        return parseRssItemsWithRecency(xml, category, maxAgeHours, maxItems);
      } catch (_) {
        return [];
      }
    })
  );

  for (const list of responses) {
    for (const title of list) {
      if (collected.includes(title)) continue;
      if (isTooSimilarHeadline(title, collected, 0.55)) continue;
      collected.push(title);
      if (collected.length >= maxItems) break;
    }
    if (collected.length >= maxItems) break;
  }

  return collected.length >= 2 ? collected : fallbackList;
}

function compareByScoreThenLiquidity(a, b, scoreKey = 'finalScore') {
  const scoreDiff = Number(b[scoreKey] || 0) - Number(a[scoreKey] || 0);
  if (scoreDiff !== 0) return scoreDiff;

  const finVolA = Number(a.price || 0) * Number(a.volume || 0);
  const finVolB = Number(b.price || 0) * Number(b.volume || 0);
  if (finVolB !== finVolA) return finVolB - finVolA;

  const capDiff = Number(b.marketCap || b.liquidityRank || 0) - Number(a.marketCap || a.liquidityRank || 0);
  if (capDiff !== 0) return capDiff;

  return String(a.symbol || '').localeCompare(String(b.symbol || ''));
}

function applyHysteresisOrder(items, previousOrder, scoreKey = 'finalScore') {
  const sorted = [...items].sort((a, b) => compareByScoreThenLiquidity(a, b, scoreKey));
  if (!Array.isArray(previousOrder) || previousOrder.length === 0) {
    return sorted;
  }

  const prevIndex = new Map(previousOrder.map((sym, idx) => [sym, idx]));
  let swapped = true;
  let guard = 0;

  while (swapped && guard < 30) {
    swapped = false;
    guard++;
    for (let i = 0; i < sorted.length - 1; i++) {
      const curr = sorted[i];
      const next = sorted[i + 1];
      const idxCurr = prevIndex.has(curr.symbol) ? prevIndex.get(curr.symbol) : 999;
      const idxNext = prevIndex.has(next.symbol) ? prevIndex.get(next.symbol) : 999;

      if (idxNext < idxCurr && (curr[scoreKey] - next[scoreKey]) <= 1) {
        sorted[i] = next;
        sorted[i + 1] = curr;
        swapped = true;
      }
    }
  }

  return sorted;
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

function escapeRegExp(str = '') {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
    if (symLower && new RegExp(`\\b${escapeRegExp(symLower)}\\b`, 'i').test(hLower)) return h;
    if (rootSym.length >= 3 && new RegExp(`\\b${escapeRegExp(rootSym)}\\b`, 'i').test(hLower)) return h;
    if (words.some(w => new RegExp(`\\b${escapeRegExp(w)}\\b`, 'i').test(hLower))) return h;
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

  if (rsi14 >= 45 && rsi14 <= 62) {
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

  if (changePct >= 0.3 && changePct <= 3.2) {
    const bonus = changePct >= 1.0 ? 4 : 2;
    baseScore += bonus;
    parts.push(`Fluxo saudável +${changePct.toFixed(1)}% (+${bonus})`);
  } else if (changePct > 3.2) {
    baseScore -= 2;
    parts.push(`Volatilidade alta +${changePct.toFixed(1)}% (-2)`);
  } else if (changePct < -2.5) {
    baseScore -= 4;
    parts.push(`Pressão ${changePct.toFixed(1)}% (-4)`);
  }

  const isLowPriceHighRisk = price < 5.0;
  if (isLowPriceHighRisk) {
    baseScore -= 5;
    parts.push(`Cotação < R$5 / Risco (-5)`);
  } else if (price >= 15.0) {
    baseScore += 2;
    parts.push(`Solidez preço (+2)`);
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
  const 
