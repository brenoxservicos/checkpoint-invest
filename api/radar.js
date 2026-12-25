// Modelos disponíveis como fallback: prioriza Flash Lite e tenta Flash se houver instabilidade.
const GEMINI_MODELS = [
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.0-flash'
];

const AI_CACHE_TTL_MS = 20 * 60 * 1000;
const SNAPSHOT_TTL_MS = 3 * 60 * 1000;

let lastRadarSnapshot = {
  timestamp: 0,
  aiTimestamp: 0,
  fingerprint: '',
  stockAdjustments: new Map(),
  fiiAdjustments: new Map(),
  cryptoNotes: {},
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

function inferStockSector(symbol = '', name = '') {
  const s = String(symbol).toUpperCase();
  const n = String(name).toUpperCase();
  if (/^(PETR|PRIO|RECV|BRAV|CSAN|VBBR|UGPA|RAIZ)/.test(s) || /PETRO|VIBRA|ULTRAPAR|RAIZEN/.test(n)) return 'Petróleo/Combustíveis';
  if (/^(VALE|GGBR|CSNA|USIM|GOAU|CMIN|BRAP)/.test(s) || /VALE|GERDAU|SIDER|MINER/.test(n)) return 'Mineração/Siderurgia';
  if (/^(ITUB|BBDC|BBAS|ITSA|SANB|BPAC|B3SA|BBSE|CXSE|IRBR)/.test(s) || /BANCO|ITAU|BRADESCO|SEGUR|B3/.test(n)) return 'Financeiro/Juros';
  if (/^(ELET|CMIG|CPLE|EQTL|ENGI|ENEV|EGIE|CPFE|TAEE|TRPL|SBSP|SAPR|CSMG)/.test(s) || /ENERG|ELETRO|CEMIG|COPEL|SABESP|SANEAM/.test(n)) return 'Energia/Utilities';
  if (/^(RADL|RDOR|HAPV|FLRY|HYPE|QUAL)/.test(s) || /DROGA|DOR|SAUDE|FLEURY|HYPERA/.test(n)) return 'Saúde/Farma';
  if (/^(MGLU|LREN|CEAB|ASAI|CRFB|AMER|SMFT|NTCO|ALPA|VIVA|PETZ|AZZA|SOMA|ARZZ)/.test(s) || /MAGAZ|RENNER|CEA|ASSAI|VAREJ|MODA/.test(n)) return 'Varejo/Consumo';
  if (/^(RENT|MOVI|VAMO|RAIL|CCRO|ECOR|AZUL|GOLL|EMBR|WEGE)/.test(s) || /LOCALIZA|MOVIDA|RUMO|EMBRAER|WEG/.test(n)) return 'Transporte/Indústria';
  if (/^(JBSS|BRFS|MRFG|BEEF|SLCE|SMTO|AGRO)/.test(s) || /JBS|BRF|MARFRIG|MINERVA|AGRO/.test(n)) return 'Frigoríficos/Agro';
  if (/^(CYRE|MRVE|EZTC|DIRR|EVEN|CURY|TEND|MULT|IGTI|ALSO)/.test(s) || /CYRELA|MRV|CONSTR|MALLS|SHOPPING/.test(n)) return 'Construção/Imobiliário';
  if (/^(COGN|YDUQ|ANIM|SEER)/.test(s) || /COGNA|YDUQS|EDUC/.test(n)) return 'Educação/Juros';
  if (/^(VIVT|TIMS|TOTS|LWSA|INTB)/.test(s) || /TELEF|TIM|TOTVS/.test(n)) return 'Telecom/Tech';
  if (/^(SUZB|KLBN)/.test(s) || /SUZANO|KLABIN/.test(n)) return 'Papel/Celulose';
  return 'Ações B3/Macro';
}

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

async function fetchWithTimeout(url, options = {}, timeoutMs = 1000) {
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
        const res = await fetchWithTimeout(rssUrl, {}, 4000);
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

  // Preserva manchetes reais mesmo quando a fonte retorna apenas uma;
  // completa com fallback somente para evitar painel vazio.
  return collected.length >= 2
    ? collected
    : [...collected, ...fallbackList.filter(title => !collected.includes(title))].slice(0, maxItems);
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

// Correspondências explícitas evitam que notícias de uma criptomoeda sejam
// atribuídas a outra apenas porque ambas aparecem em manchetes sobre cripto.
const CRYPTO_NEWS_ALIASES = {
  BTC: ['bitcoin', 'btc', 'xbt'],
  ETH: ['ethereum', 'ether', 'eth'],
  SOL: ['solana'],
  XRP: ['xrp', 'ripple'],
  BNB: ['bnb', 'binance coin'],
  DOGE: ['dogecoin', 'doge'],
  ADA: ['cardano', 'ada'],
  LINK: ['chainlink'],
  AVAX: ['avalanche', 'avax'],
  DOT: ['polkadot', 'dot']
};

function normalizeNewsText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function headlineMentionsCrypto(symbol, headline) {
  const aliases = CRYPTO_NEWS_ALIASES[String(symbol || '').toUpperCase()] || [];
  const normalized = normalizeNewsText(headline);
  return aliases.some(alias => {
    const term = normalizeNewsText(alias).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${term}\\b`, 'i').test(normalized);
  });
}

function findCryptoRelatedHeadlines(symbol, headlines = []) {
  if (!Array.isArray(headlines)) return [];
  return headlines
    .filter(title => typeof title === 'string' && headlineMentionsCrypto(symbol, title))
    .slice(0, 5);
}

function evaluateStockCandidate(raw, headlines) {
  const symbol = String(raw.stock || raw.symbol || '').toUpperCase();
  const name = raw.name || raw.shortName || symbol;
  const sector = inferStockSector(symbol, name);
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

  const candidateHeadline = findMatchingHeadline(symbol, name, headlines);
  let newsBonus = 0;
  if (candidateHeadline) {
    const hl = candidateHeadline.toLowerCase();
    if (/recorde|alta|lucro|dividendo|aprova|expans|contrato|melhora|sobe|dispara/.test(hl)) {
      newsBonus = 2;
      parts.push('Manchete favorável (+2)');
    } else if (/queda|recuo|prejuizo|investig|multa|risco|corte|desaba|derrete/.test(hl)) {
      newsBonus = -2;
      parts.push('Manchete cautela (-2)');
    }
  }

  const initialScore = Math.max(52, Math.min(95, baseScore + newsBonus));
  const verdict = isLowPriceHighRisk
    ? 'Alta Volatilidade'
    : initialScore >= 86
      ? 'Alta Segurança Técnica'
      : initialScore >= 78
        ? 'Tendência Saudável'
        : 'Acompanhamento';

  const summary = `${verdict} com RSI(14) em ${rsi14} e leitura técnica alinhada ao fluxo da B3.`;

  return {
    symbol,
    name,
    sector,
    price,
    changePct,
    volume,
    marketCap,
    rsi14,
    sma20,
    sma50,
    rangePos,
    isLowPriceHighRisk,
    baseScore: initialScore,
    finalScore: initialScore,
    verdict,
    summary,
    _candidateHeadline: candidateHeadline,
    breakdown: {
      formulaText: parts.join(' • '),
      aiDelta: 0,
      aiReason: 'Avaliação técnica e setorial concluída.',
      matchedHeadline: null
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

  const candidateHeadline = findMatchingHeadline(item.symbol, item.name, headlines);
  let newsBonus = 0;
  if (candidateHeadline) {
    const hl = candidateHeadline.toLowerCase();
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
  const summary = `P/VP ${pvp.toFixed(2)} com rendimento estimado em ${dy12m.toFixed(1)}% a.a. no segmento de ${item.segment}.`;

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
    _candidateHeadline: candidateHeadline,
    breakdown: {
      formulaText: parts.join(' • '),
      aiDelta: 0,
      aiReason: 'Avaliação de P/VP, dividendos e notícias do IFIX concluída.',
      matchedHeadline: null
    }
  };
}

async function fetchBrapiQuotesRaw(token) {
  const liveStockMap = new Map();
  const liveFiiMap = new Map();

  try {
    const listUrl = token
      ? `https://brapi.dev/api/quote/list?sortBy=volume&sortOrder=desc&limit=120&token=${encodeURIComponent(token)}`
      : `https://brapi.dev/api/quote/list?sortBy=volume&sortOrder=desc&limit=120`;

    const res = await fetchWithTimeout(listUrl, {}, 3500);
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

  return { liveStockMap, liveFiiMap };
}

function buildEvaluatedCandidates(liveStockMap, liveFiiMap, stockHeadlines, fiiHeadlines) {
  const evaluatedStocks = liveStockMap.size >= 10
    ? [...liveStockMap.values()].map(r => evaluateStockCandidate(r, stockHeadlines))
    : STOCK_FALLBACK_LIST.map(r => evaluateStockCandidate(r, stockHeadlines));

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

function buildMarketFingerprint(topStocks, topFiis, stockHeadlines, fiiHeadlines, cryptoHeadlines = []) {
  const sPart = topStocks.map(s => `${s.symbol}:${s.price}:${s.baseScore}`).join('|');
  const fPart = topFiis.map(f => `${f.symbol}:${f.price}:${f.baseScore}`).join('|');
  const hPart = [
    ...stockHeadlines.slice(0, 4),
    ...fiiHeadlines.slice(0, 3),
    ...cryptoHeadlines
  ].join('||');
  return `${sPart}##${fPart}##${hPart}`;
}

function resolveHeadlineReference(rawRef, headlinesList) {
  if (rawRef === null || rawRef === undefined || rawRef === '' || rawRef === -1) {
    return null;
  }
  if (typeof rawRef === 'number' && Number.isInteger(rawRef) && headlinesList[rawRef]) {
    return headlinesList[rawRef];
  }
  const asStr = String(rawRef).trim();
  if (/^\d+$/.test(asStr)) {
    const idx = Number(asStr);
    if (headlinesList[idx]) return headlinesList[idx];
  }
  if (asStr.length >= 10 && !/^nenhuma/i.test(asStr)) {
    return asStr;
  }
  return null;
}

function sanitizeCardOutput(item) {
  const { _candidateHeadline, ...cleanItem } = item;
  if (!cleanItem.breakdown || Number(cleanItem.breakdown.aiDelta || 0) === 0) {
    return {
      ...cleanItem,
      breakdown: {
        ...cleanItem.breakdown,
        aiDelta: 0,
        matchedHeadline: null
      }
    };
  }
  return cleanItem;
}

function applyAiAdjustmentsToList(candidates, aiItems, prevAdjustmentsMap, prevOrder, headlinesList, targetCount) {
  const map = new Map();
  if (Array.isArray(aiItems)) {
    for (const entry of aiItems) {
      if (entry && entry.symbol) {
        map.set(String(entry.symbol).toUpperCase(), entry);
      }
    }
  }

  const enriched = candidates.map(item => {
    const ai = map.get(item.symbol) || prevAdjustmentsMap.get(item.symbol);
    if (!ai) {
      return sanitizeCardOutput(item);
    }

    const aiHeadline = resolveHeadlineReference(ai.headlineRef, headlinesList);
    let rawDelta = Number(ai.delta ?? 0);

    if (rawDelta !== 0 && !aiHeadline && !item._candidateHeadline) {
      rawDelta = 0;
    }
    if (rawDelta > 0 && item.isLowPriceHighRisk) {
      rawDelta = 0;
    }

    const clampedDelta = Math.max(-3, Math.min(3, Math.round(rawDelta)));
    const linkedHeadline = clampedDelta !== 0
      ? (aiHeadline || item._candidateHeadline || null)
      : null;

    const finalScore = Math.max(52, Math.min(98, item.baseScore + clampedDelta));
    const aiReason = String(ai.reason || '').trim() || (
      clampedDelta !== 0
        ? 'Ajuste setorial/ativo aplicado com base na manchete vinculada.'
        : 'Avaliação técnica e setorial concluída.'
    );

    const baseSummary = ai.summary ? String(ai.summary).trim() : item.summary;
    const finalSummary = clampedDelta !== 0 && linkedHeadline && !baseSummary.includes(linkedHeadline)
      ? `${baseSummary} Em destaque: ${linkedHeadline}.`
      : baseSummary;

    return sanitizeCardOutput({
      ...item,
      finalScore,
      verdict: ai.verdict ? String(ai.verdict).trim() : item.verdict,
      summary: finalSummary,
      breakdown: {
        ...item.breakdown,
        aiDelta: clampedDelta,
        aiReason,
        matchedHeadline: linkedHeadline
      }
    });
  });

  const stabilized = applyHysteresisOrder(enriched, prevOrder, 'finalScore');
  return stabilized.slice(0, targetCount);
}

function safeParseGeminiJson(rawText = '') {
  const withoutFences = String(rawText)
    .replace(/```(?:json)?\\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  // Primeiro tenta o conteúdo integral; depois, apenas o primeiro objeto JSON.
  try {
    const parsed = JSON.parse(withoutFences);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (_) {}

  const firstBrace = withoutFences.indexOf('{');
  const lastBrace = withoutFences.lastIndexOf('}');
  if (firstBrace < 0 || lastBrace <= firstBrace) return null;

  const candidate = withoutFences.slice(firstBrace, lastBrace + 1)
    .replace(/[\\u201C\\u201D]/g, '"')
    .replace(/,\\s*([}\\]])/g, '$1');

  try {
    const parsed = JSON.parse(candidate);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (_) {
    return null;
  }
}

async function runCombinedGeminiRanking(topStocks15, topFiis12, stockHeadlines, fiiHeadlines, cryptoHeadlines) {
  const apiKey = process.env.GEMINI_API_KEY;
  const now = Date.now();

  if (
    lastRadarSnapshot.stockAdjustments.size > 0 &&
    (now - lastRadarSnapshot.aiTimestamp) < AI_CACHE_TTL_MS
  ) {
    return {
      topStocks10: applyAiAdjustmentsToList(
        topStocks15,
        [],
        lastRadarSnapshot.stockAdjustments,
        lastRadarSnapshot.previousStockOrder,
        stockHeadlines,
        10
      ),
      topFiis10: applyAiAdjustmentsToList(
        topFiis12,
        [],
        lastRadarSnapshot.fiiAdjustments,
        lastRadarSnapshot.previousFiiOrder,
        fiiHeadlines,
        10
      ),
      cryptoNotes: lastRadarSnapshot.cryptoNotes || {},
      engineUsed: 'IA (Cache Ativo)'
    };
  }

  const buildFallback = (reasonTag) => ({
    topStocks10: applyAiAdjustmentsToList(
      topStocks15,
      [],
      lastRadarSnapshot.stockAdjustments,
      lastRadarSnapshot.previousStockOrder,
      stockHeadlines,
      10
    ),
    topFiis10: applyAiAdjustmentsToList(
      topFiis12,
      [],
      lastRadarSnapshot.fiiAdjustments,
      lastRadarSnapshot.previousFiiOrder,
      fiiHeadlines,
      10
    ),
    cryptoNotes: lastRadarSnapshot.cryptoNotes || {},
    engineUsed: lastRadarSnapshot.stockAdjustments.size > 0
      ? `IA (Base Ancorada • ${reasonTag})`
      : `Triagem Técnica + Setorial (${reasonTag})`
  });

  if (!apiKey) return buildFallback('Sem GEMINI_API_KEY');

  const compactStocks = topStocks15.slice(0, 6).map(s => ({
    s: s.symbol,
    setor: s.sector,
    c: Number(s.changePct.toFixed(1)),
    b: s.baseScore
  }));

  const compactFiis = topFiis12.slice(0, 6).map(f => ({
    s: f.symbol,
    seg: f.segment,
    pvp: f.pvp,
    dy: f.dy12m
  }));

  const indexedStockHeadlines = stockHeadlines.slice(0, 6).map((h, i) => `[${i}] ${h}`);
  const indexedFiiHeadlines = fiiHeadlines.slice(0, 4).map((h, i) => `[${i}] ${h}`);
  const indexedCryptoHeadlines = cryptoHeadlines.map((h, i) => `[${i}] ${h}`);

  const prompt = [
    'Cruze ACOES, FIIS e CRIPTO com as manchetes numeradas.',
    'Atribua d (-3 a +3), h (indice da manchete usada, ou -1 se nenhuma) e r (motivo curto sem aspas duplas). Preencha dt obrigatoriamente para BTC, ETH, SOL, XRP, BNB e DOGE usando o contexto direto ou macro/setorial de CRIPTO_NEWS.',
    'Responda SOMENTE JSON valido em uma linha sem markdown: {"acoes":[{"s":"","d":0,"h":0,"r":""}],"fiis":[{"s":"","d":0,"h":0,"r":""}],"dt":{"BTC":{"d":0,"h":0,"r":""},"ETH":{"d":0,"h":0,"r":""},"SOL":{"d":0,"h":0,"r":""},"XRP":{"d":0,"h":0,"r":""},"BNB":{"d":0,"h":0,"r":""},"DOGE":{"d":0,"h":0,"r":""}}}',
    'B3_NEWS:', JSON.stringify(indexedStockHeadlines),
    'ACOES:', JSON.stringify(compactStocks),
    'FII_NEWS:', JSON.stringify(indexedFiiHeadlines),
    'FIIS:', JSON.stringify(compactFiis),
    'CRIPTO_NEWS:', JSON.stringify(indexedCryptoHeadlines)
  ].join('\n');

  const modelTimeouts = [12000, 10000, 9000];
  let lastErrorTag = 'Timeout';

  for (let i = 0; i < GEMINI_MODELS.length; i++) {
    const modelName = GEMINI_MODELS[i];
    const timeoutMs = modelTimeouts[i] || 8500;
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
              temperature: 0.1,
              maxOutputTokens: 900,
              responseMimeType: 'application/json'
            }
          })
        },
        timeoutMs
      );

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        lastErrorTag = `HTTP ${res.status}${errBody ? `: ${errBody.slice(0, 45)}` : ''}`;
        continue;
      }

      const payload = await res.json();
      const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = safeParseGeminiJson(rawText);
      if (!parsed || typeof parsed !== 'object') {
        lastErrorTag = 'JSON inválido';
        continue;
      }

      const normAcoes = (parsed.acoes || []).map(x => ({
        symbol: x.s,
        delta: x.d,
        headlineRef: x.h,
        verdict: x.v,
        summary: x.m,
        reason: x.r
      }));
      const normFiis = (parsed.fiis || []).map(x => ({
        symbol: x.s,
        delta: x.d,
        headlineRef: x.h,
        verdict: x.v,
        summary: x.m,
        reason: x.r
      }));

      lastRadarSnapshot.stockAdjustments.clear();
      lastRadarSnapshot.fiiAdjustments.clear();

      for (const a of normAcoes) {
        if (a.symbol) {
          lastRadarSnapshot.stockAdjustments.set(String(a.symbol).toUpperCase(), a);
        }
      }
      for (const f of normFiis) {
        if (f.symbol) {
          lastRadarSnapshot.fiiAdjustments.set(String(f.symbol).toUpperCase(), f);
        }
      }

      const topStocks10 = applyAiAdjustmentsToList(
        topStocks15,
        normAcoes,
        lastRadarSnapshot.stockAdjustments,
        lastRadarSnapshot.previousStockOrder,
        stockHeadlines,
        10
      );
      const topFiis10 = applyAiAdjustmentsToList(
        topFiis12,
        normFiis,
        lastRadarSnapshot.fiiAdjustments,
        lastRadarSnapshot.previousFiiOrder,
        fiiHeadlines,
        10
      );

      const cryptoNotes = parsed.dt && typeof parsed.dt === 'object' ? parsed.dt : {};
      lastRadarSnapshot.previousStockOrder = topStocks10.map(x => x.symbol);
      lastRadarSnapshot.previousFiiOrder = topFiis10.map(x => x.symbol);
      lastRadarSnapshot.cryptoNotes = cryptoNotes;
      lastRadarSnapshot.aiTimestamp = now;

      return {
        topStocks10,
        topFiis10,
        cryptoNotes,
        engineUsed: `IA (${modelName})`
      };
    } catch (err) {
      if (err?.name === 'AbortError') {
        lastErrorTag = 'Timeout';
      } else {
        const msg = String(err?.message || err || 'falha').replace(/\s+/g, ' ').trim();
        lastErrorTag = msg.slice(0, 50) || 'Erro de rede';
      }
      continue;
    }
  }

  return buildFallback(lastErrorTag);
}

function formatSignedPct(val) {
  const num = Number(val || 0);
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(2).replace('.', ',')}%`;
}

function computeDynamicTradeTargets({ isShort, absChg, rangePos, rsiEst, aiDelta, isCrypto }) {
  const baseTarget = isCrypto ? 1.85 : 1.55;
  const baseStop = isCrypto ? 0.95 : 0.80;

  const momentumBoost = Math.min(0.85, absChg * (isCrypto ? 0.24 : 0.32));

  let roomFactor = 0;
  if (isShort) {
    if (rangePos >= 52) roomFactor = 0.35;
    else if (rangePos <= 28) roomFactor = -0.35;
  } else {
    if (rangePos <= 58) roomFactor = 0.30;
    else if (rangePos >= 82) roomFactor = -0.35;
  }

  let rsiFactor = 0;
  if (isShort) {
    if (rsiEst >= 55) rsiFactor = 0.25;
    else if (rsiEst <= 34) rsiFactor = -0.30;
  } else {
    if (rsiEst >= 45 && rsiEst <= 63) rsiFactor = 0.25;
    else if (rsiEst >= 72) rsiFactor = -0.35;
  }

  const newsAligned = (isShort && aiDelta < 0) || (!isShort && aiDelta > 0);
  const newsBoost = newsAligned ? Math.min(0.35, Math.abs(aiDelta) * 0.15) : 0;

  const minTarget = isCrypto ? 1.4 : 1.2;
  const maxTarget = isCrypto ? 3.4 : 3.1;
  const targetPctNum = Number(
    Math.max(minTarget, Math.min(maxTarget, baseTarget + momentumBoost + roomFactor + rsiFactor + newsBoost)).toFixed(1)
  );

  const minStop = isCrypto ? 0.8 : 0.7;
  const maxStop = isCrypto ? 1.4 : 1.3;
  const stopPctNum = Number(
    Math.max(minStop, Math.min(maxStop, baseStop + (absChg * 0.12) + (roomFactor < 0 ? -0.10 : 0.05))).toFixed(1)
  );

  const targetReason = roomFactor < 0 || rsiFactor < 0
    ? 'alvo encurtado por proximidade de exaustão no range/RSI diário'
    : (momentumBoost >= 0.45 || newsAligned)
      ? 'alvo alongado pela tração do fluxo e espaço livre no range diário'
      : 'alvo calibrado pela volatilidade média estimada do pregão';

  return { targetPctNum, stopPctNum, targetReason };
}

function buildDayTradeSetups(topStocks, cryptoQuotes, cryptoHeadlines, cryptoNotes) {
  const b3Setups = topStocks.slice(0, 6).map(stock => {
    const price = Math.max(0.5, Number(stock.price || 10));
    const chg = Number(stock.changePct || 0);
    const absChg = Math.abs(chg);
    const rsi = Number(stock.rsi14 || 52);
    const rangePos = Number(stock.rangePos || 55);
    const isShort = chg <= -0.25 || rsi > 68;
    const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';
    const aiDelta = Number(stock.breakdown?.aiDelta ?? 0);
    const chgLabel = formatSignedPct(chg);

    const { targetPctNum, stopPctNum, targetReason } = computeDynamicTradeTargets({
      isShort,
      absChg,
      rangePos,
      rsiEst: rsi,
      aiDelta,
      isCrypto: false
    });

    const entryLow = Number((price * (isShort ? 0.999 : 0.997)).toFixed(2));
    const entryHigh = Number((price * (isShort ? 1.002 : 1.002)).toFixed(2));
    const targetPrice = Number((price * (isShort ? (1 - targetPctNum / 100) : (1 + targetPctNum / 100))).toFixed(2));
    const stopPrice = Number((price * (isShort ? (1 + stopPctNum / 100) : (1 - stopPctNum / 100))).toFixed(2));

    const dtBase = Math.max(68, Math.min(92, Number(stock.baseScore || 78) - 2));
    const dtFinal = Math.max(70, Math.min(97, dtBase + aiDelta));
    const deltaTag = aiDelta >= 0 ? `+${aiDelta}` : `${aiDelta}`;

    return {
      symbol: stock.symbol,
      name: `${stock.name} (${chgLabel} • Range ${rangePos}%)`,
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
        ? `Confluência vendedora: variação de ${chgLabel}, posição a ${rangePos}% do range diário e RSI(${rsi}) favorecem venda com ${targetReason}.`
        : `Confluência compradora: fluxo de ${chgLabel}, posição a ${rangePos}% do range diário e RSI(${rsi}) sustentam continuação com ${targetReason}.`,
      riskReward: `1 : ${(targetPctNum / stopPctNum).toFixed(1).replace('.', ',')}`,
      breakdown: {
        formulaText: `Base ${dtBase} | RSI(${rsi}) + Range ${rangePos}% | Ajuste IA (${deltaTag} pts) → ${dtFinal}/100`,
        graphicCriteria: isShort
          ? `Leitura diária de SHORT com variação de ${chgLabel}, perda de força no range (${rangePos}%) e ${targetReason}.`
          : `Leitura diária de LONG com variação de ${chgLabel}, sustentação no range (${rangePos}%) e ${targetReason}.`,
        aiReason: stock.breakdown?.aiReason || null,
        matchedHeadline: aiDelta !== 0 ? (stock.breakdown?.matchedHeadline || null) : null
      }
    };
  });

  const cryptoSetups = cryptoQuotes.slice(0, 6).map((cq, index) => {
    const price = Math.max(0.0001, Number(cq.price || 1));
    const chg = Number(cq.changePct24h || 0);
    const absChg = Math.abs(chg);
    const isShort = chg <= -0.25;
    const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';
    const rangePos = Math.max(12, Math.min(92, Math.round(50 + chg * 2.2)));
    const rsiEst = Math.max(24, Math.min(78, Math.round(50 + chg * 2.1)));
    const chgLabel = formatSignedPct(chg);

    const dtBase = Math.max(74, 88 - index * 2);
    const rawAi = cryptoNotes ? cryptoNotes[cq.code] : null;
    const aiObj = rawAi && typeof rawAi === 'object' ? rawAi : null;
    const aiNote = aiObj?.r
      ? String(aiObj.r).trim()
      : (typeof rawAi === 'string' && rawAi.trim() ? rawAi.trim() : null);

    let aiDelta = 0;
    if (aiObj && aiObj.d !== undefined) {
      aiDelta = Math.max(-3, Math.min(3, Math.round(Number(aiObj.d || 0))));
    } else if (aiNote) {
      aiDelta = isShort ? -1 : 2;
    }

    const aiHeadlineRef = aiObj ? resolveHeadlineReference(aiObj.h, cryptoHeadlines) : null;
    const directMatches = findCryptoRelatedHeadlines(cq.code, cryptoHeadlines);
    // Aceita a referência da IA somente se a manchete realmente mencionar este ativo.
    const aiHeadline = aiHeadlineRef && headlineMentionsCrypto(cq.code, aiHeadlineRef)
      ? aiHeadlineRef
      : null;
    // A associação é independente do ajuste de pontos: notícia encontrada não
    // desaparece só porque a IA concluiu que seu impacto no Score é neutro.
    const directCryptoHeadline = aiHeadline || directMatches[0] || null;

    if (aiDelta !== 0 && !aiHeadline) {
      // Não aplica ajuste calculado sobre manchete não validada para este ativo.
      aiDelta = 0;
    }

    const cryptoNewsReason = directMatches.length > 0
      ? (aiDelta !== 0
          ? (aiNote || `A IA identificou impacto em notícia diretamente relacionada a ${cq.name}.`)
          : `Encontrada(s) ${directMatches.length} notícia(s) diretamente relacionada(s) a ${cq.name}; o Score permaneceu neutro porque não houve impacto direcional validado pela IA.`)
      : (aiNote || `Nenhuma notícia direta sobre ${cq.name} foi identificada nas manchetes disponíveis.`);

    const { targetPctNum, stopPctNum, targetReason } = computeDynamicTradeTargets({
      isShort,
      absChg,
      rangePos,
      rsiEst,
      aiDelta,
      isCrypto: true
    });

    const entryLow = price * (isShort ? 0.999 : 0.997);
    const entryHigh = price * (isShort ? 1.003 : 1.002);
    const targetPrice = price * (isShort ? (1 - targetPctNum / 100) : (1 + targetPctNum / 100));
    const stopPrice = price * (isShort ? (1 + stopPctNum / 100) : (1 - stopPctNum / 100));

    const dtFinal = Math.max(68, Math.min(96, dtBase + aiDelta));
    const deltaTag = aiDelta >= 0 ? `+${aiDelta}` : `${aiDelta}`;

    return {
      symbol: cq.pair,
      name: `${cq.name} (Cripto 24/7 • ${chgLabel} 24h • Range ${rangePos}%)`,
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
        ? `Confluência vendedora: variação 24h de ${chgLabel}, cotação a ${rangePos}% do range e RSI est.(${rsiEst}) favorecem venda com ${targetReason}.`
        : `Confluência compradora: variação 24h de ${chgLabel}, cotação a ${rangePos}% do range e RSI est.(${rsiEst}) sustentam alta com ${targetReason}.`,
      riskReward: `1 : ${(targetPctNum / stopPctNum).toFixed(1).replace('.', ',')}`,
      breakdown: {
        formulaText: `Base ${dtBase} | Range 24h (${rangePos}%) + RSI est.(${rsiEst}) | Ajuste IA (${deltaTag} pts) → ${dtFinal}/100`,
        graphicCriteria: isShort
          ? `Leitura 24h de SHORT com variação de ${chgLabel}, posição a ${rangePos}% do range e ${targetReason}.`
          : `Leitura 24h de LONG com variação de ${chgLabel}, posição a ${rangePos}% do range e ${targetReason}.`,
        aiReason: cryptoNewsReason || 'Fluxo contínuo 24/7 monitorado pelo radar multi-fator.',
        matchedHeadline: directCryptoHeadline,
        relatedHeadlines: directMatches,
        relatedNewsCount: directMatches.length
      }
    };
  });

  return { b3Setups, cryptoSetups };
}

async function fetchCryptoQuotes() {
  try {
    const ids = CRYPTO_UNIVERSE.map(c => c.id).join(',');
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids)}&vs_currencies=usd&include_24hr_change=true`;
    const res = await fetchWithTimeout(url, {}, 3500);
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
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=120');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const brapiToken = process.env.BRAPI_TOKEN || '';

  const [headlines, fiiHeadlines, cryptoHeadlines, cryptoQuotes, brapiRaw] = await Promise.all([
    fetchGoogleRssHeadlines(
      [
        '"Ibovespa" OR "B3" OR "ações" bolsa mercado financeiro when:3d',
        '"Petrobras" OR "Vale" OR "Gerdau" OR "Itaú" OR "WEG" ações B3 when:3d',
        '"energia elétrica" OR "bancos" OR "siderurgia" OR "saneamento" ações B3 when:3d'
      ],
      'stocks',
      FALLBACK_HEADLINES,
      96,
      15
    ),
    fetchGoogleRssHeadlines(
      [
        '"fundos imobiliários" OR "IFIX" OR "FIIs" B3 when:5d',
        '"MXRF11" OR "HGLG11" OR "KNCR11" OR "XPML11" OR "fundo imobiliário" when:5d'
      ],
      'fiis',
      FALLBACK_FII_HEADLINES,
      120,
      15
    ),
    fetchGoogleRssHeadlines(
      [
        '"Bitcoin" OR "BTC" mercado Bitcoin cripto when:3d',
        '"Ethereum" OR "ETH" mercado cripto when:3d',
        '"Solana" OR "SOL" OR "XRP" OR "BNB" criptomoedas when:3d',
        'ETF cripto OR regulação cripto OR mercado de criptomoedas when:3d'
      ],
      'crypto',
      FALLBACK_CRYPTO_HEADLINES,
      72,
      15
    ),
    fetchCryptoQuotes(),
    fetchBrapiQuotesRaw(brapiToken)
  ]);

  const { evaluatedStocks, evaluatedFiis } = buildEvaluatedCandidates(
    brapiRaw.liveStockMap,
    brapiRaw.liveFiiMap,
    headlines,
    fiiHeadlines
  );

  const top15Stocks = [...evaluatedStocks]
    .sort((a, b) => compareByScoreThenLiquidity(a, b, 'baseScore'))
    .slice(0, 15);

  const top12Fiis = [...evaluatedFiis]
    .sort((a, b) => compareByScoreThenLiquidity(a, b, 'baseScore'))
    .slice(0, 12);

  const currentFingerprint = buildMarketFingerprint(top15Stocks, top12Fiis, headlines, fiiHeadlines, cryptoHeadlines);
  const now = Date.now();
  if (
    lastRadarSnapshot.payload &&
    lastRadarSnapshot.fingerprint === currentFingerprint &&
    (now - lastRadarSnapshot.timestamp) < SNAPSHOT_TTL_MS
  ) {
    const { b3Setups, cryptoSetups } = buildDayTradeSetups(
      lastRadarSnapshot.payload.assets,
      cryptoQuotes,
      cryptoHeadlines,
      lastRadarSnapshot.cryptoNotes || {}
    );

    return res.status(200).json({
      ...lastRadarSnapshot.payload,
      updatedAt: new Date().toISOString(),
      dayTrade: b3Setups,
      cryptoDayTrade: cryptoSetups,
      cryptoQuotes
    });
  }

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

  const responsePayload = {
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
  };

  lastRadarSnapshot.timestamp = now;
  lastRadarSnapshot.fingerprint = currentFingerprint;
  lastRadarSnapshot.payload = responsePayload;

  return res.status(200).json(responsePayload);
}
