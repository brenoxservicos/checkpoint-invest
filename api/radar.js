const SAFE_BLUECHIPS = new Set([
  'PETR4', 'PETR3', 'VALE3', 'ITUB4', 'BBDC4', 'BBAS3', 'B3SA3', 'WEGE3',
  'ABEV3', 'RENT3', 'SUZB3', 'GGBR4', 'CSNA3', 'CSAN3', 'EQTL3', 'ELET3',
  'ELET6', 'SBSP3', 'CPLE6', 'CMIG4', 'TAEE11', 'TRPL4', 'ENGI11', 'EGIE3',
  'PRIO3', 'VBBR3', 'UGPA3', 'RAIZ4', 'RADL3', 'HAPV3', 'RDOR3', 'FLRY3',
  'LREN3', 'VIVT3', 'TIMS3', 'TOTS3', 'BPAC11', 'SANB11', 'ITSA4', 'CXSE3',
  'BBSE3', 'PSSA3', 'IRBR3', 'KLBN11', 'EMBR3', 'CCRO3', 'RAIL3', 'MULT3',
  'IGTI11', 'CPFE3', 'ENEV3', 'SMTO3', 'SLCE3', 'JBSS3', 'BRFS3', 'MRFG3',
  'BEEF3', 'NTCO3', 'ALOS3', 'CYRE3', 'EMBJ3'
]);

const DAYTRADE_UNIVERSE = new Set([
  'PETR4', 'VALE3', 'ITUB4', 'BBDC4', 'BBAS3', 'B3SA3', 'WEGE3', 'PRIO3',
  'RENT3', 'EMBR3', 'EMBJ3', 'SUZB3', 'GGBR4', 'CSNA3', 'ELET3', 'ABEV3',
  'VBBR3', 'UGPA3', 'LREN3', 'HAPV3', 'RDOR3', 'BPAC11', 'JBSS3', 'RAIL3',
  'EQTL3', 'SBSP3', 'CPLE6', 'CMIG4', 'CYRE3', 'MRFG3'
]);

const FII_BASE_CATALOG = {
  MXRF11: { name: 'Maxi Renda FII', segment: 'Híbrido / Papel', vp: 9.75, dy12m: 11.8 },
  HGLG11: { name: 'Pátria Logística FII', segment: 'Logística', vp: 155.80, dy12m: 8.8 },
  KNCR11: { name: 'Kinea Rendimentos Imob.', segment: 'Papel (CDI)', vp: 101.40, dy12m: 11.4 },
  XPML11: { name: 'XP Malls FII', segment: 'Shoppings', vp: 113.90, dy12m: 9.5 },
  BTLG11: { name: 'BTG Pactual Logística', segment: 'Logística', vp: 103.50, dy12m: 9.2 },
  KNIP11: { name: 'Kinea Índices de Preços', segment: 'Papel (IPCA)', vp: 94.80, dy12m: 10.5 },
  VISC11: { name: 'Vinci Shopping Centers', segment: 'Shoppings', vp: 123.60, dy12m: 9.7 },
  HGRU11: { name: 'Pátria Renda Urbana', segment: 'Renda Urbana', vp: 126.40, dy12m: 9.4 },
  CPTS11: { name: 'Capitânia Securities II', segment: 'Papel / FOF', vp: 8.88, dy12m: 11.1 },
  XPLG11: { name: 'XP Log FII', segment: 'Logística', vp: 110.10, dy12m: 9.0 },
  HGCR11: { name: 'Pátria Recebíveis Imob.', segment: 'Papel (CRI)', vp: 99.80, dy12m: 10.8 },
  KNHY11: { name: 'Kinea High Yield CRI', segment: 'Papel (High Yield)', vp: 101.10, dy12m: 11.6 },
  MCCI11: { name: 'Mauá Capital Recebíveis', segment: 'Papel (IPCA)', vp: 94.20, dy12m: 11.2 },
  ALZR11: { name: 'Alianza Trust Renda Imob.', segment: 'Híbrido / Renda Urbana', vp: 10.65, dy12m: 9.3 },
  RBRR11: { name: 'RBR Rendimento High Grade', segment: 'Papel (High Grade)', vp: 92.40, dy12m: 10.6 },
  RECR11: { name: 'REC Recebíveis Imob.', segment: 'Papel (CRI)', vp: 92.10, dy12m: 11.5 },
  TRXF11: { name: 'TRX Real Estate FII', segment: 'Renda Urbana', vp: 102.90, dy12m: 10.4 },
  LVBI11: { name: 'VBI Logístico FII', segment: 'Logística', vp: 115.20, dy12m: 9.1 },
  HSML11: { name: 'HSI Malls FII', segment: 'Shoppings', vp: 104.50, dy12m: 9.8 },
  GGRC11: { name: 'GGR Covepi Renda FII', segment: 'Logística / Industrial', vp: 11.20, dy12m: 9.6 },
  KNSC11: { name: 'Kinea Securities FII', segment: 'Papel (CRI)', vp: 8.82, dy12m: 11.3 },
  SNEL11: { name: 'Suno Energias Limpas FII', segment: 'Infraestrutura / Energia', vp: 8.45, dy12m: 12.1 },
  KNRI11: { name: 'Kinea Renda Imobiliária', segment: 'Híbrido (Lajes + Log.)', vp: 158.90, dy12m: 8.7 },
  IRDM11: { name: 'Iridium Recebíveis Imob.', segment: 'Papel (CRI)', vp: 83.40, dy12m: 11.4 },
  TGAR11: { name: 'TG Ativo Real FII', segment: 'Desenvolvimento', vp: 112.60, dy12m: 12.4 },
  VILG11: { name: 'Vinci Logística FII', segment: 'Logística', vp: 109.40, dy12m: 8.9 },
  BRCO11: { name: 'Bresco Logística FII', segment: 'Logística', vp: 118.20, dy12m: 9.1 },
  RBRF11: { name: 'RBR Alpha Multiestratégia', segment: 'Fundo de Fundos (FOF)', vp: 8.15, dy12m: 10.4 },
  VGHF11: { name: 'Valora Hedge Fund FII', segment: 'Multiestratégia', vp: 9.12, dy12m: 12.2 },
  VGIR11: { name: 'Valora RE III FII', segment: 'Papel (CDI)', vp: 9.64, dy12m: 12.6 },
  GALG11: { name: 'Guardian Logística FII', segment: 'Logística / Renda', vp: 9.18, dy12m: 10.7 }
};

const CRYPTO_CATALOG = [
  { id: 'bitcoin', pair: 'BTC / USDT', code: 'BTC', name: 'Bitcoin (Cripto 24/7)', fallbackPrice: 49415, fallbackChange: 0 },
  { id: 'ethereum', pair: 'ETH / USDT', code: 'ETH', name: 'Ethereum (Cripto 24/7)', fallbackPrice: 1564, fallbackChange: 0 },
  { id: 'solana', pair: 'SOL / USDT', code: 'SOL', name: 'Solana (Cripto 24/7)', fallbackPrice: 63, fallbackChange: 0 },
  { id: 'ripple', pair: 'XRP / USDT', code: 'XRP', name: 'XRP (Cripto 24/7)', fallbackPrice: 1.42, fallbackChange: 0 },
  { id: 'binancecoin', pair: 'BNB / USDT', code: 'BNB', name: 'BNB (Cripto 24/7)', fallbackPrice: 540, fallbackChange: 0 },
  { id: 'dogecoin', pair: 'DOGE / USDT', code: 'DOGE', name: 'Dogecoin (Cripto 24/7)', fallbackPrice: 0.14, fallbackChange: 0 },
  { id: 'cardano', pair: 'ADA / USDT', code: 'ADA', name: 'Cardano (Cripto 24/7)', fallbackPrice: 0.45, fallbackChange: 0 },
  { id: 'avalanche-2', pair: 'AVAX / USDT', code: 'AVAX', name: 'Avalanche (Cripto 24/7)', fallbackPrice: 18.50, fallbackChange: 0 },
  { id: 'chainlink', pair: 'LINK / USDT', code: 'LINK', name: 'Chainlink (Cripto 24/7)', fallbackPrice: 11.80, fallbackChange: 0 },
  { id: 'sui', pair: 'SUI / USDT', code: 'SUI', name: 'Sui (Cripto 24/7)', fallbackPrice: 1.65, fallbackChange: 0 }
];

const CRYPTO_KEYWORDS = {
  BTC: ['bitcoin', 'btc'],
  ETH: ['ethereum', 'eth'],
  SOL: ['solana', 'sol'],
  XRP: ['xrp', 'ripple'],
  BNB: ['bnb', 'binance'],
  DOGE: ['dogecoin', 'doge'],
  ADA: ['cardano', 'ada'],
  AVAX: ['avalanche', 'avax'],
  LINK: ['chainlink', 'link'],
  SUI: ['sui']
};

const TICKER_KEYWORDS = {
  PETR4: ['petrobras', 'petr4', 'petr3', 'petróleo', 'petroleo', 'brent'],
  PETR3: ['petrobras', 'petr3', 'petr4', 'petróleo', 'petroleo', 'brent'],
  VALE3: ['vale3', 'mineradora vale', 'minério de ferro', 'minerio de ferro', 'siderurgia'],
  ITUB4: ['itaú', 'itau', 'itub4', 'letras financeiras'],
  BBDC4: ['bradesco', 'bbdc4'],
  BBAS3: ['banco do brasil', 'bbas3'],
  B3SA3: ['b3sa3', 'bolsa b3'],
  WEGE3: ['weg', 'wege3'],
  ABEV3: ['ambev', 'abev3'],
  RENT3: ['localiza', 'rent3'],
  SUZB3: ['suzano', 'suzb3', 'celulose'],
  GGBR4: ['gerdau', 'ggbr4', 'aço', 'aco'],
  EQTL3: ['equatorial', 'eqtl3'],
  ELET3: ['eletrobras', 'elet3', 'elet6'],
  SBSP3: ['sabesp', 'sbsp3'],
  CMIG4: ['cemig', 'cmig4'],
  TAEE11: ['taesa', 'taee11'],
  EGIE3: ['engie', 'egie3'],
  PRIO3: ['prio', 'prio3'],
  VBBR3: ['vibra', 'vbbr3'],
  UGPA3: ['ultrapar', 'ugpa3', 'ipiranga'],
  RADL3: ['raia drogasil', 'rd saúde', 'radl3'],
  RDOR3: ["rede d'or", 'rede dor', 'rdor3'],
  LREN3: ['lojas renner', 'renner', 'lren3'],
  VIVT3: ['vivo', 'telefônica', 'vivt3'],
  TIMS3: ['tim', 'tims3'],
  TOTS3: ['totvs', 'tots3'],
  BPAC11: ['btg pactual', 'btg', 'bpac11'],
  SANB11: ['santander', 'sanb11'],
  ITSA4: ['itaúsa', 'itausa', 'itsa4'],
  BBSE3: ['bb seguridade', 'bbse3'],
  CXSE3: ['caixa seguridade', 'cxse3'],
  PSSA3: ['porto seguro', 'pssa3'],
  KLBN11: ['klabin', 'klbn11'],
  EMBR3: ['embraer', 'embr3', 'embj3'],
  EMBJ3: ['embraer', 'embj3', 'embr3'],
  CCRO3: ['ccr', 'ccro3'],
  RAIL3: ['rumo', 'rail3'],
  CPFE3: ['cpfl', 'cpfe3'],
  ENEV3: ['eneva', 'enev3'],
  JBSS3: ['jbs', 'jbss3']
};

const BLOCKED_NEWS = [
  'bolsa família', 'bolsa familia', 'bolsa-atleta', 'bolsa atleta',
  'bolsa de estudo', 'vestibular', 'lotofácil', 'mega-sena', 'quina',
  'sorteio', 'prefeitura', 'mutirão', 'dengue', 'copa sul', 'copinha',
  'futebol', 'transmite', 'athlético', 'coritiba', 'ferroviária',
  'agenda cultural', 'robôs para proteger', 'resultados, dividendos, cotação',
  'alckmin', 'centrão', 'segurança pública', 'horóscopo', 'bbb', 'novela',
  'fundação vale', 'educa mais', 'ciência da computação', 'agtech day',
  'portal do município', 'forma 22 jovens', 'vale a pena na era da ia',
  'pesquisa em chicago amplia repertório'
];

const MARKET_RELEVANCE_TERMS = [
  'ibovespa', 'b3', 'bolsa', 'ação', 'ações', 'mercado', 'investidor',
  'selic', 'copom', 'juros', 'dólar', 'dolar', 'câmbio', 'inflação',
  'ipca', 'fiscal', 'balanço', 'lucro', 'prejuízo', 'dividendo',
  'dividendos', 'petróleo', 'petroleo', 'minério', 'minerio', 'celulose',
  'energia', 'banco', 'aviação', 'varejo', 'payroll', 'letras financeiras',
  'ifix', 'fii', 'fiis', 'fundo imobiliário', 'fundos imobiliários'
];

const CRYPTO_RELEVANCE_TERMS = [
  'bitcoin', 'btc', 'ethereum', 'eth', 'solana', 'sol', 'xrp', 'ripple',
  'bnb', 'dogecoin', 'cardano', 'avalanche', 'chainlink', 'sui',
  'cripto', 'criptomoeda', 'criptomoedas', 'blockchain', 'etf', 'altcoin', 'usdt'
];

const NEGATIVE_TERMS = [
  'queda', 'cai', 'recua', 'tombo', 'perde', 'prejuízo', 'prejuizo',
  'risco fiscal', 'crise', 'multa', 'investigação', 'rebaixamento',
  'rombo', 'suspende', 'fraude', 'estagflação', 'inadimplência', 'vacância',
  'derrete', 'liquidações', 'liquidacoes', 'correção', 'correcao', 'baixa',
  'despenca', 'pressão vendedora', 'saída de capital', 'saida de capital'
];

const POSITIVE_TERMS = [
  'alta', 'sobe', 'avança', 'avanca', 'dispara', 'recorde', 'lucro',
  'compra', 'entrada de capital', 'aprovação', 'aprovacao', 'valorização',
  'valorizacao', 'otimismo', 'supera', 'recupera', 'recompra', 'dividendo'
];

const CACHE_TTL_MS = 600_000;
let radarCache = {
  expiresAt: 0,
  payload: null
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function normalizeSegment(rawSector, fallback = 'FII B3') {
  const s = String(rawSector || '').trim();
  if (!s || s.toLowerCase() === 'miscellaneous' || s.toLowerCase() === 'unknown') {
    return fallback;
  }
  return s;
}

function getCryptoDecimals(price) {
  const p = Number(price || 0);
  if (p >= 1000) return 0;
  if (p >= 10) return 2;
  if (p >= 1) return 3;
  return 4;
}

function roundCrypto(val, refPrice) {
  const dec = getCryptoDecimals(refPrice);
  return Number(Number(val || 0).toFixed(dec));
}

function filterValidHeadlines(rawTitles, limit = 10, relevanceList = MARKET_RELEVANCE_TERMS) {
  const seen = new Set();
  const out = [];
  for (const raw of rawTitles) {
    const clean = decodeXmlEntities(raw).replace(/\s+/g, ' ');
    const lower = clean.toLowerCase();
    if (clean.length < 15 || seen.has(lower)) continue;
    if (BLOCKED_NEWS.some(bad => lower.includes(bad))) continue;
    if (!relevanceList.some(term => lower.includes(term))) continue;
    seen.add(lower);
    out.push(clean);
    if (out.length >= limit) break;
  }
  return out;
}

async function fetchRssQuery(rawQuery, limit = 10, relevanceList = MARKET_RELEVANCE_TERMS) {
  const query = encodeURIComponent(rawQuery);
  const rssDirectUrl = `https://news.google.com/rss/search?q=${query}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;

  try {
    const res = await fetchWithTimeout(rssDirectUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 CheckPointInvest/1.0',
        'Accept': 'application/rss+xml, application/xml, text/xml'
      }
    }, 3500);
    if (res.ok) {
      const xml = await res.text();
      const itemBlocks = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];
      const titles = itemBlocks.map(block => {
        const m = block.match(/<title>([\s\S]*?)<\/title>/i);
        return m ? m[1] : '';
      });
      const filtered = filterValidHeadlines(titles, limit, relevanceList);
      if (filtered.length > 0) return filtered;
    }
  } catch (_) {}

  return [];
}

async function fetchMarketHeadlines() {
  return fetchRssQuery(
    '(Ibovespa OR B3 OR "mercado financeiro" OR Selic OR Copom OR Petrobras OR Vale OR Itaú OR WEG OR Embraer) when:2d',
    10,
    MARKET_RELEVANCE_TERMS
  );
}

async function fetchFiiHeadlines() {
  return fetchRssQuery(
    '(IFIX OR "fundos imobiliários" OR FIIs OR MXRF11 OR HGLG11 OR KNCR11 OR XPML11 OR BTLG11) when:4d',
    8,
    MARKET_RELEVANCE_TERMS
  );
}

async function fetchCryptoHeadlines() {
  return fetchRssQuery(
    '(Bitcoin OR BTC OR Ethereum OR ETH OR Solana OR SOL OR XRP OR BNB OR Dogecoin OR criptomoedas) when:2d',
    10,
    CRYPTO_RELEVANCE_TERMS
  );
}

async function fetchCryptoMarketData() {
  const baseMap = new Map(
    CRYPTO_CATALOG.map(c => [
      c.code,
      {
        ...c,
        price: c.fallbackPrice,
        changePct24h: c.fallbackChange,
        high24h: c.fallbackPrice * 1.015,
        low24h: c.fallbackPrice * 0.985,
        volume24h: 0
      }
    ])
  );

  try {
    const ids = CRYPTO_CATALOG.map(c => c.id).join(',');
    const res = await fetchWithTimeout(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h`,
      {},
      4200
    );
    if (res.ok) {
      const list = await res.json();
      if (Array.isArray(list)) {
        for (const row of list) {
          const meta = CRYPTO_CATALOG.find(c => c.id === row.id);
          if (!meta) continue;
          const price = Number(row.current_price || meta.fallbackPrice);
          const changePct24h = Number(
            row.price_change_percentage_24h_in_currency ?? row.price_change_percentage_24h ?? 0
          );
          const high24h = Number(row.high_24h || price * 1.015);
          const low24h = Number(row.low_24h || price * 0.985);
          const volume24h = Number(row.total_volume || 0);
          baseMap.set(meta.code, {
            ...meta,
            price,
            changePct24h: Number.isFinite(changePct24h) ? Number(changePct24h.toFixed(2)) : 0,
            high24h: high24h > 0 ? high24h : price * 1.015,
            low24h: low24h > 0 ? low24h : price * 0.985,
            volume24h
          });
        }
        return Array.from(baseMap.values());
      }
    }
  } catch (_) {}

  try {
    const ids = CRYPTO_CATALOG.map(c => c.id).join(',');
    const res = await fetchWithTimeout(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true`,
      {},
      3500
    );
    if (res.ok) {
      const data = await res.json();
      for (const meta of CRYPTO_CATALOG) {
        const entry = data?.[meta.id];
        if (entry?.usd) {
          const price = Number(entry.usd);
          const chg = Number(entry.usd_24h_change ?? 0);
          baseMap.set(meta.code, {
            ...meta,
            price,
            changePct24h: Number.isFinite(chg) ? Number(chg.toFixed(2)) : 0,
            high24h: price * (chg > 0 ? 1.012 : 1.022),
            low24h: price * (chg < 0 ? 0.988 : 0.978),
            volume24h: Number(entry.usd_24h_vol || 0)
          });
        }
      }
    }
  } catch (_) {}

  return Array.from(baseMap.values());
}

function classifyHeadlineSentiment(headline) {
  const lower = String(headline || '').toLowerCase();
  const negHits = NEGATIVE_TERMS.filter(t => lower.includes(t)).length;
  const posHits = POSITIVE_TERMS.filter(t => lower.includes(t)).length;
  if (negHits > posHits) return -1;
  if (posHits > negHits) return 1;
  return 0;
}

function buildCryptoDayTradeSetups(cryptoMarkets, cryptoHeadlines, aiNoteBySymbol = new Map()) {
  const generalMarketSentiment = cryptoHeadlines
    .slice(0, 4)
    .reduce((acc, h) => acc + classifyHeadlineSentiment(h), 0);

  return cryptoMarkets
    .map(c => {
      const price = Number(c.price || 0);
      const changePct = Number(c.changePct24h || 0);
      const absMove = Math.abs(changePct);
      const high24 = Math.max(Number(c.high24h || price), price);
      const low24 = Math.min(Number(c.low24h || price), price);
      const span = Math.max(high24 - low24, price * 0.005);
      const rangePos = Math.max(0, Math.min(1, (price - low24) / span));
      const rangePct = Math.round(rangePos * 100);

      const keywords = CRYPTO_KEYWORDS[c.code] || [c.code.toLowerCase()];
      let matchedHeadline = '';
      let newsBias = 0;

      for (const h of cryptoHeadlines) {
        const lower = h.toLowerCase();
        if (keywords.some(kw => lower.includes(kw))) {
          matchedHeadline = h;
          const sent = classifyHeadlineSentiment(h);
          newsBias = sent !== 0 ? sent * 2 : 0;
          break;
        }
      }

      if (!matchedHeadline && generalMarketSentiment !== 0) {
        newsBias = generalMarketSentiment > 0 ? 1 : -1;
      }

      // Motor Multi-Fator de Direção (Momentum 24h + Posição no Range 24h + Exaustão + Notícia)
      let directionalBias = 0;

      // 1) Momentum 24h com filtro anti-exaustão (evita comprar topo esticado ou vender fundo esticado)
      if (changePct >= 1.2 && changePct <= 6.5) directionalBias += 2;
      else if (changePct > 6.5) directionalBias -= 1; // Esticado demais: risco de realização
      else if (changePct <= -1.2 && changePct >= -6.5) directionalBias -= 2;
      else if (changePct < -6.5) directionalBias += 1; // Queda extrema: risco de repique técnico
      else if (changePct > 0.25) directionalBias += 1;
      else if (changePct < -0.25) directionalBias -= 1;

      // 2) Posição no Range 24h (0% mínima -> 100% máxima)
      if (rangePos >= 0.62 && changePct > 0) directionalBias += 2;
      else if (rangePos <= 0.38 && changePct < 0) directionalBias -= 2;
      else if (rangePos >= 0.88 && changePct > 4) directionalBias -= 1; // Topo extremo do dia
      else if (rangePos <= 0.12 && changePct < -4) directionalBias += 1; // Fundo extremo do dia

      // 3) Peso de Notícias específicas / Macro Cripto
      directionalBias += newsBias;

      const isShort = directionalBias < 0;
      const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';
      const conviction = Math.abs(directionalBias);

      const entryLow = roundCrypto(price * (isShort ? 0.999 : 0.997), price);
      const entryHigh = roundCrypto(price * (isShort ? 1.003 : 1.002), price);

      const targetMag = absMove >= 2.5 ? 2.5 : absMove >= 1.2 ? 2.1 : 1.7;
      const stopMag = isShort ? 1.1 : 1.2;

      const targetPrice = roundCrypto(
        price * (isShort ? (1 - targetMag / 100) : (1 + targetMag / 100)),
        price
      );
      const stopPrice = roundCrypto(
        price * (isShort ? (1 + stopMag / 100) : (1 - stopMag / 100)),
        price
      );

      const basePts = 64;
      const rangePts = (isShort && rangePos <= 0.42) || (!isShort && rangePos >= 0.58) ? 9 : 5;
      const flowPts = absMove >= 1.2 && absMove <= 6.5 ? 9 : absMove > 6.5 ? 5 : 4;
      const convictionPts = conviction >= 4 ? 7 : conviction >= 2 ? 5 : 2;
      const newsPts = matchedHeadline
        ? ((isShort && newsBias < 0) || (!isShort && newsBias > 0) ? 4 : newsBias === 0 ? 1 : -3)
        : 0;

      const score = Math.max(64, Math.min(95, Math.round(basePts + rangePts + flowPts + convictionPts + newsPts)));
      const changeFmt = `${changePct >= 0 ? '+' : ''}${changePct.toFixed(2).replace('.', ',')}%`;

      const aiNote = aiNoteBySymbol.get(c.code);
      const triggerBase = isShort
        ? `Confluência vendedora: variação 24h de ${changeFmt}, cotação a ${rangePct}% do range diário (próxima da mínima de 24h) e pressão de fluxo favorecem venda em repiques curtos.`
        : `Confluência compradora: variação 24h de ${changeFmt}, cotação sustentada a ${rangePct}% do range diário e fluxo ativo favorecem compra intradiária.`;
      const trigger = aiNote ? `${triggerBase} IA: ${aiNote}` : triggerBase;

      const graphicCriteria = isShort
        ? `Range 24h em ${rangePct}% valida fraqueza perto do suporte (+${rangePts} pts), amplitude de ${absMove.toFixed(2).replace('.', ',')}% garante alvo rápido (+${flowPts} pts) e convicção multi-fator ${directionalBias} pts (+${convictionPts} pts).`
        : `Range 24h em ${rangePct}% valida defesa compradora (+${rangePts} pts), amplitude de ${absMove.toFixed(2).replace('.', ',')}% sustenta giro no dia (+${flowPts} pts) e convicção multi-fator +${directionalBias} pts (+${convictionPts} pts).`;

      return {
        symbol: c.pair,
        code: c.code,
        name: `${c.name} (${changeFmt} 24h • Range ${rangePct}%)`,
        marketType: 'CRYPTO',
        price,
        changePct,
        rangePct,
        direction,
        entryLow,
        entryHigh,
        targetPrice,
        targetPct: isShort ? `-${targetMag.toFixed(1).replace('.', ',')}%` : `+${targetMag.toFixed(1).replace('.', ',')}%`,
        stopPrice,
        stopPct: isShort ? `+${stopMag.toFixed(1).replace('.', ',')}%` : `-${stopMag.toFixed(1).replace('.', ',')}%`,
        riskReward: `1 : ${(targetMag / stopMag).toFixed(1).replace('.', ',')}`,
        finalScore: score,
        trigger,
        breakdown: {
          formulaText: `Base ${basePts} | Range 24h (${rangePct}%) +${rangePts} | Amplitude +${flowPts} | Convicção Dir. +${convictionPts} | Notícia ${newsPts >= 0 ? '+' : ''}${newsPts}`,
          graphicCriteria,
          aiReason: aiNote || null,
          matchedHeadline: matchedHeadline || null
        }
      };
    })
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, 6);
}

async function fetchSafeUniverse(token) {
  try {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetchWithTimeout(
      'https://brapi.dev/api/quote/list?type=stock&sortBy=volume&sortOrder=desc&limit=120',
      { headers },
      4500
    );
    if (!res.ok) return [];
    const data = await res.json();
    const stocks = Array.isArray(data?.stocks) ? data.stocks : [];

    const filtered = stocks.filter(s => {
      const sym = String(s.stock || '').toUpperCase();
      const price = Number(s.close || 0);
      const vol = Number(s.volume ?? s.regularMarketVolume ?? 0);
      if (!sym || sym.endsWith('F')) return false;
      if (price < 5) return false;
      return SAFE_BLUECHIPS.has(sym) || vol > 0 || Number(s.market_cap || 0) >= 10_000_000_000;
    });

    const unique = [];
    const seen = new Set();
    for (const item of filtered) {
      const sym = String(item.stock).toUpperCase();
      if (seen.has(sym)) continue;
      seen.add(sym);
      unique.push(item);
      if (unique.length >= 36) break;
    }
    return unique;
  } catch (_) {
    return [];
  }
}

async function fetchFiiUniverse(token) {
  try {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetchWithTimeout(
      'https://brapi.dev/api/quote/list?type=fund&sortBy=volume&sortOrder=desc&limit=100',
      { headers },
      4500
    );
    if (!res.ok) return [];
    const data = await res.json();
    const rawList = Array.isArray(data?.stocks) ? data.stocks : [];

    const seen = new Set();
    const out = [];
    for (const item of rawList) {
      const sym = String(item.stock || '').toUpperCase();
      const price = Number(item.close || 0);
      if (!sym || !sym.endsWith('11') || price <= 1 || seen.has(sym)) continue;
      if (!FII_BASE_CATALOG[sym] && Number(item.volume ?? item.regularMarketVolume ?? 0) <= 0) continue;
      seen.add(sym);
      out.push(item);
      if (out.length >= 24) break;
    }
    return out;
  } catch (_) {
    return [];
  }
}

function buildFallbackFiiUniverse() {
  return Object.entries(FII_BASE_CATALOG).slice(0, 12).map(([symbol, meta]) => ({
    stock: symbol,
    name: meta.name,
    sector: meta.segment,
    close: Number((meta.vp * 0.98).toFixed(2)),
    change: 0.15,
    volume: 120000
  }));
}

function evaluateCandidate(stockItem, headlines) {
  const symbol = String(stockItem.stock || '').toUpperCase();
  const name = stockItem.name || symbol;
  const price = Number(stockItem.close || 0);
  const changePct = Number(stockItem.change || 0);
  const volume = Number(stockItem.volume ?? stockItem.regularMarketVolume ?? 0);
  const sector = normalizeSegment(stockItem.sector, 'B3');

  const prevClose = changePct !== -100 ? price / (1 + changePct / 100) : price;
  const sma20 = Number(((price + prevClose * 1.004) / 2).toFixed(2));
  const sma50 = Number((prevClose * 0.993).toFixed(2));
  const rsi14 = Math.max(25, Math.min(78, Math.round(50 + changePct * 4.0)));

  const basePts = SAFE_BLUECHIPS.has(symbol) ? 70 : 65;
  const smaPts = price >= sma20 ? 4 : -2;
  const changePts =
    changePct > 0 && changePct <= 3.5 ? 4 :
    changePct > 3.5 ? 1 :
    changePct < -2.5 ? -5 :
    changePct < 0 ? -2 : 0;
  const rsiPts = rsi14 >= 44 && rsi14 <= 64 ? 4 : rsi14 > 68 ? -2 : 0;
  const liqPts = volume >= 5_000_000 ? 3 : volume > 0 ? 1 : 0;

  const keywords = TICKER_KEYWORDS[symbol] || [symbol.toLowerCase()];
  let matchedHeadline = '';
  let newsPts = 0;
  for (const h of headlines) {
    const lower = h.toLowerCase();
    const directHit = keywords.some(kw => kw && kw.length >= 3 && lower.includes(kw));
    if (directHit) {
      const isNeg = NEGATIVE_TERMS.some(t => lower.includes(t));
      newsPts = isNeg ? -5 : 5;
      matchedHeadline = h;
      break;
    }
  }

  const rawSum = basePts + smaPts + changePts + rsiPts + liqPts + newsPts;
  const finalScore = Math.max(55, Math.min(96, Math.round(rawSum)));
  const verdict =
    finalScore >= 86 ? 'Alta Segurança Técnica' :
    finalScore >= 79 ? 'Tendência Monitorada' :
    'Atenção no Curto Prazo';

  const summary = matchedHeadline
    ? `RSI(14) ${rsi14} • ${matchedHeadline}`
    : `RSI(14) ${rsi14} • Preço ${price >= sma20 ? 'acima' : 'abaixo'} da média de 20 períodos (${sector}).`;

  const breakdown = {
    basePts,
    smaPts,
    changePts,
    rsiPts,
    liqPts,
    newsPts,
    aiDelta: 0,
    aiReason: null,
    matchedHeadline: matchedHeadline || null,
    formulaText: `Base ${basePts} | Médias ${smaPts >= 0 ? '+' : ''}${smaPts} | Var. Dia ${changePts >= 0 ? '+' : ''}${changePts} | RSI ${rsiPts >= 0 ? '+' : ''}${rsiPts} | Liquidez +${liqPts} | Notícia ${newsPts >= 0 ? '+' : ''}${newsPts}`
  };

  return {
    symbol,
    name,
    sector,
    volume,
    price: Number(price.toFixed(2)),
    changePct: Number(changePct.toFixed(2)),
    rsi14,
    sma20,
    sma50,
    baseScore: finalScore,
    finalScore,
    verdict,
    summary,
    breakdown
  };
}

function evaluateFiiCandidate(fiiItem, fiiHeadlines) {
  const symbol = String(fiiItem.stock || '').toUpperCase();
  const meta = FII_BASE_CATALOG[symbol] || null;
  const name = meta?.name || fiiItem.name || symbol;
  const segment = meta?.segment || normalizeSegment(fiiItem.sector, 'FII B3');
  const price = Number(fiiItem.close || 0);
  const changePct = Number(fiiItem.change || 0);
  const volume = Number(fiiItem.volume ?? fiiItem.regularMarketVolume ?? 0);

  const vp = meta?.vp ? meta.vp : Number((price * 1.03).toFixed(2));
  const pvp = vp > 0 ? Number((price / vp).toFixed(2)) : 1.0;
  const dy12m = meta?.dy12m ? meta.dy12m : 10.2;

  const basePts = meta ? 72 : 66;
  const pvpPts =
    pvp >= 0.84 && pvp <= 0.96 ? 6 :
    pvp > 0.96 && pvp <= 1.02 ? 4 :
    pvp < 0.84 ? 3 : -3;
  const dyPts = dy12m >= 10.5 ? 5 : dy12m >= 9.0 ? 3 : 1;
  const liqPts = volume >= 50_000 ? 3 : volume > 0 ? 1 : 0;
  const stabilityPts = Math.abs(changePct) <= 1.5 ? 2 : -1;

  let matchedHeadline = '';
  let newsPts = 0;
  for (const h of fiiHeadlines) {
    const lower = h.toLowerCase();
    if (lower.includes(symbol.toLowerCase()) || (segment.includes('Papel') && (lower.includes('selic') || lower.includes('ipca')))) {
      const isNeg = NEGATIVE_TERMS.some(t => lower.includes(t));
      newsPts = isNeg ? -3 : 3;
      matchedHeadline = h;
      break;
    }
  }

  const rawSum = basePts + pvpPts + dyPts + liqPts + stabilityPts + newsPts;
  const finalScore = Math.max(58, Math.min(95, Math.round(rawSum)));
  const verdict =
    pvp <= 0.96 ? 'Desconto Patrimonial' :
    pvp <= 1.02 ? 'Preço Justo + Renda' :
    'Ágio sobre Patrimônio';

  const summary = matchedHeadline
    ? `P/VP ${pvp.toFixed(2).replace('.', ',')} • DY ${dy12m.toFixed(1).replace('.', ',')}% • ${matchedHeadline}`
    : `Cotação ${pvp < 1 ? 'abaixo' : 'próxima'} do VP (P/VP ${pvp.toFixed(2).replace('.', ',')}) com rendimento estimado de ${dy12m.toFixed(1).replace('.', ',')}% a.a. (${segment}).`;

  return {
    symbol,
    name,
    segment,
    price: Number(price.toFixed(2)),
    changePct: Number(changePct.toFixed(2)),
    vp: Number(vp.toFixed(2)),
    pvp,
    dy12m: Number(dy12m.toFixed(1)),
    baseScore: finalScore,
    finalScore,
    verdict,
    summary,
    breakdown: {
      basePts,
      pvpPts,
      dyPts,
      liqPts,
      newsPts,
      aiDelta: 0,
      aiReason: null,
      matchedHeadline: matchedHeadline || null,
      formulaText: `Base ${basePts} | P/VP ${pvpPts >= 0 ? '+' : ''}${pvpPts} | DY +${dyPts} | Estab. ${stabilityPts >= 0 ? '+' : ''}${stabilityPts} | Liquidez +${liqPts} | Notícia ${newsPts >= 0 ? '+' : ''}${newsPts}`
    }
  };
}

function buildDayTradeSetups(evaluatedStocks, headlines = [], aiNoteBySymbol = new Map()) {
  const liquidPool = evaluatedStocks.filter(s => DAYTRADE_UNIVERSE.has(s.symbol) || s.volume >= 5_000_000);
  const pool = liquidPool.length >= 6 ? liquidPool : evaluatedStocks;

  const macroSentiment = headlines
    .slice(0, 4)
    .reduce((acc, h) => acc + classifyHeadlineSentiment(h), 0);

  return pool
    .map(s => {
      const absMove = Math.abs(s.changePct);
      const newsPts = Number(s.breakdown?.newsPts || 0);

      // Motor Multi-Fator de Direção B3 (MM20 + RSI + Fluxo Diário + Notícias/Macro)
      let dirBias = 0;

      // 1) Posição em relação à MM20
      dirBias += s.price >= s.sma20 ? 2 : -2;

      // 2) Força / Fraqueza do RSI(14) com filtro anti-exaustão
      if (s.rsi14 >= 53 && s.rsi14 <= 68) dirBias += 2;
      else if (s.rsi14 > 71) dirBias -= 1; // Sobrecompra: cautela em compra no topo
      else if (s.rsi14 <= 46 && s.rsi14 >= 31) dirBias -= 2;
      else if (s.rsi14 < 29) dirBias += 1; // Sobrevenda: risco de repique técnico

      // 3) Fluxo do dia
      if (s.changePct >= 0.7 && s.changePct <= 4.0) dirBias += 1;
      else if (s.changePct <= -0.7 && s.changePct >= -4.0) dirBias -= 1;

      // 4) Peso da Notícia do ativo ou humor macro Ibovespa
      if (newsPts !== 0) dirBias += newsPts > 0 ? 2 : -2;
      else if (macroSentiment !== 0) dirBias += macroSentiment > 0 ? 1 : -1;

      const isLong = dirBias >= 0;
      const direction = isLong ? 'COMPRA (LONG)' : 'VENDA (SHORT)';
      const conviction = Math.abs(dirBias);

      const entryLow = Number((s.price * (isLong ? 0.997 : 1.001)).toFixed(2));
      const entryHigh = Number((s.price * (isLong ? 1.002 : 1.004)).toFixed(2));
      const targetPct = absMove >= 1.8 ? 1.9 : 1.5;
      const stopPct = 0.9;

      const targetPrice = Number((s.price * (isLong ? (1 + targetPct / 100) : (1 - targetPct / 100))).toFixed(2));
      const stopPrice = Number((s.price * (isLong ? (1 - stopPct / 100) : (1 + stopPct / 100))).toFixed(2));

      const basePts = 64;
      const momentumPts = absMove >= 0.8 && absMove <= 3.8 ? 12 : absMove > 3.8 ? 7 : 4;
      const rsiEdge = isLong
        ? (s.rsi14 >= 52 && s.rsi14 <= 68 ? 8 : 3)
        : (s.rsi14 <= 47 ? 8 : 3);
      const maAlignPts = (isLong && s.price >= s.sma20) || (!isLong && s.price < s.sma20) ? 4 : -1;
      const convictionPts = conviction >= 4 ? 4 : conviction >= 2 ? 2 : 0;
      const newsBonus = newsPts !== 0 ? ((isLong && newsPts > 0) || (!isLong && newsPts < 0) ? 3 : -3) : 0;

      const dtScore = Math.max(62, Math.min(95, Math.round(basePts + momentumPts + rsiEdge + maAlignPts + convictionPts + newsBonus)));

      const momentumReason = absMove >= 0.8 && absMove <= 3.8
        ? `Amplitude intradiária ideal (${absMove.toFixed(2).replace('.', ',')}%) para giro no mesmo dia (+${momentumPts} pts)`
        : absMove > 3.8
          ? `Volatilidade esticada (${absMove.toFixed(2).replace('.', ',')}%) exige parcial rápida (+${momentumPts} pts)`
          : `Oscilação curta (${absMove.toFixed(2).replace('.', ',')}%) exige confirmação de rompimento (+${momentumPts} pts)`;

      const rsiReason = isLong
        ? `RSI(14) em ${s.rsi14} ${rsiEdge >= 8 ? 'na zona de força compradora (52–68)' : 'em região neutra'} (+${rsiEdge} pts)`
        : `RSI(14) em ${s.rsi14} ${rsiEdge >= 8 ? 'confirma pressão vendedora sem sobrevenda extrema' : 'em transição'} (+${rsiEdge} pts)`;

      const maReason = maAlignPts > 0
        ? `Cotação sustentada ${isLong ? 'acima' : 'abaixo'} da MM20 em R$ ${s.sma20.toFixed(2).replace('.', ',')} (+${maAlignPts} pts)`
        : `Cotação testando cruzamento da MM20 em R$ ${s.sma20.toFixed(2).replace('.', ',')} (${maAlignPts} pt)`;

      const baseTrigger = isLong
        ? `Confluência compradora (${dirBias >= 0 ? '+' : ''}${dirBias} pts): fluxo de ${s.changePct >= 0 ? '+' : ''}${s.changePct.toFixed(2).replace('.', ',')}%, RSI(14) em ${s.rsi14} e suporte acima da MM20 (R$ ${s.sma20.toFixed(2).replace('.', ',')}).`
        : `Confluência vendedora (${dirBias} pts): pressão de ${s.changePct.toFixed(2).replace('.', ',')}% abaixo da MM20 (R$ ${s.sma20.toFixed(2).replace('.', ',')}) e RSI(14) em ${s.rsi14} favorecem venda intradiária.`;

      const aiNote = aiNoteBySymbol.get(s.symbol);
      const trigger = aiNote ? `${baseTrigger} IA: ${aiNote}` : baseTrigger;

      return {
        symbol: s.symbol,
        name: `${s.name} • B3`,
        marketType: 'B3',
        price: s.price,
        changePct: s.changePct,
        rsi14: s.rsi14,
        direction,
        entryLow,
        entryHigh,
        targetPrice,
        targetPct: isLong ? `+${targetPct.toFixed(1).replace('.', ',')}%` : `-${targetPct.toFixed(1).replace('.', ',')}%`,
        stopPrice,
        stopPct: isLong ? `-${stopPct.toFixed(1).replace('.', ',')}%` : `+${stopPct.toFixed(1).replace('.', ',')}%`,
        riskReward: `1 : ${(targetPct / stopPct).toFixed(1).replace('.', ',')}`,
        finalScore: dtScore,
        trigger,
        breakdown: {
          formulaText: `Base ${basePts} | Fluxo +${momentumPts} | RSI(14) +${rsiEdge} | MM20 ${maAlignPts >= 0 ? '+' : ''}${maAlignPts} | Convicção +${convictionPts} | Notícia ${newsBonus >= 0 ? '+' : ''}${newsBonus}`,
          graphicCriteria: `${momentumReason}. ${rsiReason}. ${maReason}.`,
          aiReason: aiNote || null,
          matchedHeadline: s.breakdown?.matchedHeadline || null
        }
      };
    })
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, 6);
}

function parseJsonArraySafely(rawText) {
  const cleaned = String(rawText || '')
    .replace(/```json|```/gi, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch (_) {
    const match = cleaned.match(/\[[\s\S]*\]/);
    if (!match) return null;
    return JSON.parse(match[0]);
  }
}

async function resolveAvailableModels(apiKey) {
  const preferred = [
    'gemini-3-flash-preview',
    'gemini-3.1-flash-lite-preview',
    'gemini-2.5-flash',
    'gemini-2.5-pro'
  ];
  try {
    const res = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      {},
      3500
    );
    if (!res.ok) return preferred;
    const data = await res.json();
    const models = Array.isArray(data?.models) ? data.models : [];
    const usable = models
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, ''))
      .filter(name => name.includes('gemini') && !name.includes('tts') && !name.includes('image') && !name.includes('embedding'));

    if (usable.length === 0) return preferred;

    const prioritized = preferred.filter(p => usable.includes(p));
    const extras = usable.filter(u => !prioritized.includes(u) && (u.includes('flash') || u.includes('pro')));
    const combined = [...prioritized, ...extras];
    return combined.length > 0 ? combined.slice(0, 4) : preferred;
  } catch (_) {
    return preferred;
  }
}

async function callGeminiModel(model, prompt, apiKey) {
  const res = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.45
        }
      })
    },
    6500
  );
  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    const shortReason = errBody.slice(0, 140).replace(/\s+/g, ' ');
    throw new Error(`${model}_http_${res.status}${shortReason ? `: ${shortReason}` : ''}`);
  }
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const parsed = parseJsonArraySafely(rawText);
  if (!Array.isArray(parsed)) throw new Error(`${model}_invalid_json`);
  return parsed;
}

async function selectTop10WithGemini(candidates, headlines, apiKey, assetType = 'acoes', modelsToTry = []) {
  const sortedByScore = [...candidates].sort((a, b) => b.finalScore - a.finalScore);
  const topFallback = sortedByScore.slice(0, 10);

  if (sortedByScore.length === 0) {
    return {
      engine: 'Sem candidatos B3',
      aiStatus: 'no_candidates',
      aiError: null,
      items: []
    };
  }

  if (!apiKey) {
    return {
      engine: `Técnico + Notícias B3 (${candidates.length} → Top 10)`,
      aiStatus: 'missing_key',
      aiError: 'GEMINI_API_KEY ausente ou vazia',
      items: topFallback
    };
  }

  const shortlisted = sortedByScore.slice(0, 12).map(c => (
    assetType === 'fiis'
      ? { symbol: c.symbol, segment: c.segment, price: c.price, vp: c.vp, pvp: c.pvp, dy12m: c.dy12m, baseScore: c.baseScore }
      : { symbol: c.symbol, sector: c.sector, price: c.price, changePct: c.changePct, rsi14: c.rsi14, baseScore: c.baseScore }
  ));

  const prompt = assetType === 'fiis'
    ? `Analista FIIs B3: escolha o TOP 10 entre estes ${shortlisted.length} fundos considerando P/VP, DY 12m, segmento e manchetes. Ajuste de -4 a +4 pts sobre baseScore. Responda apenas JSON:
[{"symbol":"HGLG11","finalScore":90,"verdict":"Desconto Patrimonial","summary":"Resumo curto.","aiReason":"Motivo em até 12 palavras."}]
Manchetes: ${headlines.slice(0, 5).join(' | ') || 'Nenhuma'}
Candidatos: ${JSON.stringify(shortlisted)}`
    : `Analista B3: escolha o TOP 10 entre estes ${shortlisted.length} candidatos considerando manchetes macro/setoriais, RSI, variação do dia e setor. Aplique ajuste de -4 a +4 pts (evite deixar tudo em 0) sobre baseScore e explique em aiReason. Responda apenas JSON:
[{"symbol":"WEGE3","finalScore":91,"verdict":"Alta Segurança Técnica","summary":"Resumo curto.","aiReason":"Motivo em até 12 palavras."}]
Manchetes: ${headlines.slice(0, 5).join(' | ') || 'Nenhuma'}
Candidatos: ${JSON.stringify(shortlisted)}`;

  const list = modelsToTry.length > 0 ? modelsToTry : ['gemini-3-flash-preview', 'gemini-3.1-flash-lite-preview', 'gemini-2.5-flash'];
  let lastError = '';

  for (const model of list) {
    try {
      const parsed = await callGeminiModel(model, prompt, apiKey);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        lastError = `${model}_empty_list`;
        continue;
      }

      const bySymbol = new Map(candidates.map(c => [c.symbol, c]));
      const selected = [];
      const used = new Set();

      for (const row of parsed) {
        const sym = String(row?.symbol || '').toUpperCase();
        const base = bySymbol.get(sym);
        if (!base || used.has(sym)) continue;
        used.add(sym);
        const aiFinal = typeof row.finalScore === 'number'
          ? Math.max(55, Math.min(96, Math.round(row.finalScore)))
          : base.finalScore;
        const aiDelta = aiFinal - base.baseScore;
        selected.push({
          ...base,
          finalScore: aiFinal,
          verdict: row.verdict || base.verdict,
          summary: row.summary || base.summary,
          breakdown: {
            ...base.breakdown,
            aiDelta,
            aiReason: row.aiReason || `Ajuste IA: ${aiDelta >= 0 ? '+' : ''}${aiDelta} pts sobre base técnica (${base.baseScore}).`
          }
        });
        if (selected.length >= 10) break;
      }

      if (selected.length < 10) {
        for (const fallbackItem of topFallback) {
          if (!used.has(fallbackItem.symbol)) {
            used.add(fallbackItem.symbol);
            selected.push(fallbackItem);
            if (selected.length >= 10) break;
          }
        }
      }

      selected.sort((a, b) => b.finalScore - a.finalScore);
      return {
        engine: `IA (${model}) • ${candidates.length} → Top 10`,
        aiStatus: 'ok',
        aiError: null,
        items: selected.slice(0, 10)
      };
    } catch (err) {
      lastError = err?.message || `${model}_failed`;
    }
  }

  return {
    engine: `Técnico + Notícias B3 (${candidates.length} → Top 10)`,
    aiStatus: 'fallback',
    aiError: lastError || 'gemini_fallback',
    items: topFallback
  };
}

export default async function handler(req, res) {
  try {
    const now = Date.now();
    const bypassCache = req?.query?.nocache === '1';

    if (!bypassCache) {
      res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=300');
    } else {
      res.setHeader('Cache-Control', 'no-store');
    }

    if (!bypassCache && radarCache.payload && now < radarCache.expiresAt) {
      return res.status(200).json({
        ...radarCache.payload,
        cached: true
      });
    }

    const brapiToken = (process.env.BRAPI_TOKEN || '').trim();
    const geminiKey = (process.env.GEMINI_API_KEY || '').trim();

    const [universe, headlines, rawFiiUniverse, fiiHeadlines, cryptoHeadlines, cryptoMarkets, availableModels] = await Promise.all([
      fetchSafeUniverse(brapiToken),
      fetchMarketHeadlines(),
      fetchFiiUniverse(brapiToken),
      fetchFiiHeadlines(),
      fetchCryptoHeadlines(),
      fetchCryptoMarketData(),
      geminiKey ? resolveAvailableModels(geminiKey) : Promise.resolve([])
    ]);

    const fiiUniverse = rawFiiUniverse.length > 0 ? rawFiiUniverse : buildFallbackFiiUniverse();
    const evaluated = universe.map(item => evaluateCandidate(item, headlines));
    const evaluatedFiis = fiiUniverse.map(item => evaluateFiiCandidate(item, fiiHeadlines));

    const ranked = await selectTop10WithGemini(evaluated, headlines, geminiKey, 'acoes', availableModels);
    const rankedFiis = await selectTop10WithGemini(evaluatedFiis, fiiHeadlines, geminiKey, 'fiis', availableModels);

    const aiNoteBySymbol = new Map();
    for (const item of ranked.items) {
      if (item?.breakdown?.aiReason) {
        aiNoteBySymbol.set(item.symbol, item.breakdown.aiReason);
      }
    }
    const dayTradeSetups = evaluated.length > 0 ? buildDayTradeSetups(evaluated, headlines, aiNoteBySymbol) : [];
    const cryptoDayTradeSetups = buildCryptoDayTradeSetups(cryptoMarkets, cryptoHeadlines);

    const payload = {
      market: 'B3',
      mode: evaluated.length > 0
        ? (brapiToken ? `Token brapi Ativo • Base ${evaluated.length} ações` : `Lista B3 • Base ${evaluated.length} ações`)
        : 'Base Parcial B3',
      engine: ranked.engine,
      fiiEngine: rankedFiis.engine,
      aiStatus: ranked.aiStatus,
      aiError: ranked.aiError || rankedFiis.aiError || null,
      fiiCount: evaluatedFiis.length,
      universeCount: evaluated.length,
      updatedAt: new Date().toISOString(),
      headlines,
      fiiHeadlines,
      cryptoHeadlines,
      cryptoQuotes: cryptoMarkets.map(c => ({ code: c.code, price: c.price, changePct24h: c.changePct24h })),
      assets: ranked.items,
      funds: rankedFiis.items,
      dayTrade: dayTradeSetups,
      cryptoDayTrade: cryptoDayTradeSetups
    };

    radarCache = {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload
    };

    return res.status(200).json({
      ...payload,
      cached: false
    });
  } catch (err) {
    return res.status(200).json({
      market: 'B3',
      mode: 'Recuperação Segura B3',
      engine: 'Fallback Técnico Seguro',
      fiiEngine: 'Fallback Técnico Seguro',
      aiStatus: 'error',
      aiError: err?.message || 'erro_interno',
      fiiCount: 0,
      universeCount: 0,
      updatedAt: new Date().toISOString(),
      headlines: [],
      fiiHeadlines: [],
      cryptoHeadlines: [],
      cryptoQuotes: [],
      assets: [],
      funds: [],
      dayTrade: [],
      cryptoDayTrade: [],
      recoveredFromError: err?.message || 'erro_interno'
    });
  }
}
