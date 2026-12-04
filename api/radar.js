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
  { id: 'bitcoin', pair: 'BTC / USDT', code: 'BTC', name: 'Bitcoin (Mercado Cripto 24/7)', fallbackPrice: 49415, fallbackChange: 0 },
  { id: 'solana', pair: 'SOL / USDT', code: 'SOL', name: 'Solana (Mercado Cripto 24/7)', fallbackPrice: 63, fallbackChange: 0 },
  { id: 'ethereum', pair: 'ETH / USDT', code: 'ETH', name: 'Ethereum (Mercado Cripto 24/7)', fallbackPrice: 1564, fallbackChange: 0 }
];

const CRYPTO_KEYWORDS = {
  BTC: ['bitcoin', 'btc'],
  SOL: ['solana', 'sol'],
  ETH: ['ethereum', 'eth']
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
  'bitcoin', 'btc', 'ethereum', 'eth', 'solana', 'sol', 'cripto',
  'criptomoeda', 'criptomoedas', 'blockchain', 'etf', 'altcoin', 'usdt'
];

const NEGATIVE_TERMS = [
  'queda', 'cai', 'recua', 'tombo', 'perde', 'prejuízo', 'prejuizo',
  'risco fiscal', 'crise', 'multa', 'investigação', 'rebaixamento',
  'rombo', 'suspende', 'fraude', 'estagflação', 'inadimplência', 'vacância',
  'derrete', 'liquidações', 'liquidacoes', 'correção', 'correcao', 'baixa'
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
    '(Bitcoin OR BTC OR Ethereum OR ETH OR Solana OR SOL OR criptomoedas) when:2d',
    8,
    CRYPTO_RELEVANCE_TERMS
  );
}

async function fetchCryptoMarketData() {
  const baseMap = new Map(
    CRYPTO_CATALOG.map(c => [c.code, { ...c, price: c.fallbackPrice, changePct24h: c.fallbackChange }])
  );

  try {
    const ids = CRYPTO_CATALOG.map(c => c.id).join(',');
    const res = await fetchWithTimeout(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h`,
      {},
      3800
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
          baseMap.set(meta.code, {
            ...meta,
            price,
            changePct24h: Number.isFinite(changePct24h) ? Number(changePct24h.toFixed(2)) : 0
          });
        }
        return Array.from(baseMap.values());
      }
    }
  } catch (_) {}

  try {
    const ids = CRYPTO_CATALOG.map(c => c.id).join(',');
    const res = await fetchWithTimeout(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
      {},
      3200
    );
    if (res.ok) {
      const data = await res.json();
      for (const meta of CRYPTO_CATALOG) {
        const entry = data?.[meta.id];
        if (entry?.usd) {
          const chg = Number(entry.usd_24h_change ?? 0);
          baseMap.set(meta.code, {
            ...meta,
            price: Number(entry.usd),
            changePct24h: Number.isFinite(chg) ? Number(chg.toFixed(2)) : 0
          });
        }
      }
    }
  } catch (_) {}

  return Array.from(baseMap.values());
}

function buildCryptoDayTradeSetups(cryptoMarkets, cryptoHeadlines, aiNoteBySymbol = new Map()) {
  return cryptoMarkets.map(c => {
    const changePct = Number(c.changePct24h || 0);
    const absMove = Math.abs(changePct);
    const isShort = changePct < -0.5;
    const direction = isShort ? 'VENDA (SHORT)' : 'COMPRA (LONG)';

    const entryLow = Number((c.price * (isShort ? 0.999 : 0.997)).toFixed(c.price < 1000 ? 2 : 0));
    const entryHigh = Number((c.price * (isShort ? 1.003 : 1.002)).toFixed(c.price < 1000 ? 2 : 0));

    const targetMag = absMove >= 2.2 ? 2.4 : 1.9;
    const stopMag = isShort ? 1.1 : 1.2;

    const targetPrice = Number(
      (c.price * (isShort ? (1 - targetMag / 100) : (1 + targetMag / 100))).toFixed(c.price < 1000 ? 2 : 0)
    );
    const stopPrice = Number(
      (c.price * (isShort ? (1 + stopMag / 100) : (1 - stopMag / 100))).toFixed(c.price < 1000 ? 2 : 0)
    );

    const keywords = CRYPTO_KEYWORDS[c.code] || [c.code.toLowerCase()];
    let matchedHeadline = '';
    let newsPts = 0;
    for (const h of cryptoHeadlines) {
      const lower = h.toLowerCase();
      if (keywords.some(kw => lower.includes(kw))) {
        const isNeg = NEGATIVE_TERMS.some(t => lower.includes(t));
        const alignedWithDir = isShort ? isNeg : !isNeg;
        newsPts = alignedWithDir ? 4 : -4;
        matchedHeadline = h;
        break;
      }
    }

    const basePts = 66;
    const flowPts = absMove >= 1.0 ? 10 : 7;
    const trendPts = isShort
      ? (changePct <= -1.5 ? 8 : 6)
      : (changePct >= 0 ? 8 : 5);
    const rrPts = 4;
    const score = Math.max(65, Math.min(94, Math.round(basePts + flowPts + trendPts + rrPts + newsPts)));

    const changeFmt = `${changePct >= 0 ? '+' : ''}${changePct.toFixed(2).replace('.', ',')}%`;
    const triggerBase = isShort
      ? `Pressão vendedora nas últimas 24h (${changeFmt}) favorece venda a descoberto em repiques curtos com alvo na queda intradiária.`
      : `Fluxo comprador e estrutura de giro em 24h (${changeFmt}) favorecem compra intradiária com controle de risco.`;

    const aiNote = aiNoteBySymbol.get(c.code);
    const trigger = aiNote ? `${triggerBase} IA: ${aiNote}` : triggerBase;

    const graphicCriteria = isShort
      ? `Queda acumulada de ${changeFmt} em 24h valida leitura vendedora (+${trendPts} pts), volatilidade intradiária ativa (+${flowPts} pts) e proteção de stop acima da entrada (+${rrPts} pts).`
      : `Comportamento em 24h (${changeFmt}) sustenta leitura de compra (+${trendPts} pts), liquidez global ativa (+${flowPts} pts) e relação risco/retorno favorável (+${rrPts} pts).`;

    return {
      symbol: c.pair,
      code: c.code,
      name: `${c.name} (${changeFmt} 24h)`,
      marketType: 'CRYPTO',
      price: c.price,
      changePct,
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
        formulaText: `Base ${basePts} | Fluxo 24h +${flowPts} | Direção ${isShort ? 'Short' : 'Long'} +${trendPts} | Risco/Retorno +${rrPts} | Notícia ${newsPts >= 0 ? '+' : ''}${newsPts}`,
        graphicCriteria,
        aiReason: aiNote || null,
        matchedHeadline: matchedHeadline || null
      }
    };
  });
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
  const fin
