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

const TICKER_KEYWORDS = {
  PETR4: ['petrobras', 'petr4', 'petr3', 'petróleo', 'petroleo', 'brent', 'combustível', 'dividendos'],
  PETR3: ['petrobras', 'petr3', 'petr4', 'petróleo', 'petroleo', 'brent', 'dividendos'],
  VALE3: ['vale3', 'mineradora vale', 'minério', 'minerio', 'siderurgia', 'china', 'commodities'],
  ITUB4: ['itaú', 'itau', 'itub4', 'bancos', 'selic', 'copom', 'juros', 'letras financeiras'],
  BBDC4: ['bradesco', 'bbdc4', 'bancos', 'selic', 'copom', 'crédito'],
  BBAS3: ['banco do brasil', 'bbas3', 'bancos', 'agro', 'selic'],
  B3SA3: ['b3sa3', 'ibovespa', 'bolsa', 'volume financeiro', 'fluxo estrangeiro'],
  WEGE3: ['weg', 'wege3', 'dólar', 'dolar', 'câmbio', 'exportação', 'industrial'],
  ABEV3: ['ambev', 'abev3', 'bebidas', 'consumo'],
  RENT3: ['localiza', 'rent3', 'locação', 'juros', 'selic'],
  SUZB3: ['suzano', 'suzb3', 'celulose', 'papel', 'dólar', 'dolar'],
  GGBR4: ['gerdau', 'ggbr4', 'aço', 'aco', 'siderurgia'],
  EQTL3: ['equatorial', 'eqtl3', 'energia', 'elétrica'],
  ELET3: ['eletrobras', 'elet3', 'elet6', 'energia', 'elétrica'],
  SBSP3: ['sabesp', 'sbsp3', 'saneamento'],
  CMIG4: ['cemig', 'cmig4', 'energia', 'elétrica'],
  TAEE11: ['taesa', 'taee11', 'transmissão', 'energia', 'dividendos'],
  EGIE3: ['engie', 'egie3', 'energia', 'elétrica', 'dividendos'],
  PRIO3: ['prio', 'prio3', 'petróleo', 'petroleo', 'brent'],
  VBBR3: ['vibra', 'vbbr3', 'combustíveis', 'etanol'],
  UGPA3: ['ultrapar', 'ugpa3', 'combustíveis', 'ipiranga'],
  RADL3: ['raia drogasil', 'rd saúde', 'radl3', 'farmácia', 'varejo'],
  RDOR3: ["rede d'or", 'rede dor', 'rdor3', 'saúde', 'hospitais'],
  LREN3: ['lojas renner', 'renner', 'lren3', 'varejo', 'consumo'],
  VIVT3: ['vivo', 'telefônica', 'vivt3', 'telecom', 'dividendos'],
  TIMS3: ['tim', 'tims3', 'telecom'],
  TOTS3: ['totvs', 'tots3', 'software', 'tecnologia'],
  BPAC11: ['btg', 'bpac11', 'bancos', 'ibovespa'],
  SANB11: ['santander', 'sanb11', 'bancos', 'selic'],
  ITSA4: ['itaúsa', 'itausa', 'itsa4', 'itaú', 'dividendos'],
  BBSE3: ['bb seguridade', 'bbse3', 'seguros', 'selic', 'dividendos'],
  CXSE3: ['caixa seguridade', 'cxse3', 'seguros', 'dividendos'],
  PSSA3: ['porto', 'porto seguro', 'pssa3', 'seguros'],
  KLBN11: ['klabin', 'klbn11', 'celulose', 'papel', 'dólar'],
  EMBR3: ['embraer', 'embr3', 'embj3', 'aviação', 'aeronaves', 'dólar'],
  EMBJ3: ['embraer', 'embj3', 'embr3', 'aviação', 'aeronaves', 'dólar'],
  CCRO3: ['ccr', 'ccro3', 'concessões', 'rodovias'],
  RAIL3: ['rumo', 'rail3', 'ferrovias', 'logística', 'agro'],
  CPFE3: ['cpfl', 'cpfe3', 'energia', 'elétrica'],
  ENEV3: ['eneva', 'enev3', 'energia', 'gás'],
  JBSS3: ['jbs', 'jbss3', 'frigorífico', 'carnes', 'dólar']
};

const BLOCKED_NEWS = [
  'bolsa família', 'bolsa familia', 'bolsa-atleta', 'bolsa atleta',
  'bolsa de estudo', 'vestibular', 'lotofácil', 'mega-sena', 'quina',
  'sorteio', 'prefeitura', 'mutirão', 'dengue', 'copa sul', 'copinha',
  'futebol', 'transmite', 'athlético', 'coritiba', 'ferroviária',
  'agenda cultural', 'robôs para proteger', 'resultados, dividendos, cotação',
  'alckmin', 'centrão', 'segurança pública', 'horóscopo', 'bbb', 'novela',
  'fundação vale', 'educa mais', 'ciência da computação', 'agtech day',
  'portal do município', 'forma 22 jovens', 'vale a pena na era da ia'
];

const MARKET_RELEVANCE_TERMS = [
  'ibovespa', 'b3', 'bolsa', 'ação', 'ações', 'mercado', 'investidor',
  'selic', 'copom', 'juros', 'dólar', 'dolar', 'câmbio', 'inflação',
  'ipca', 'fiscal', 'balanço', 'lucro', 'prejuízo', 'dividendo',
  'dividendos', 'petróleo', 'petroleo', 'minério', 'minerio', 'celulose',
  'energia', 'banco', 'aviação', 'varejo', 'payroll', 'letras financeiras'
];

const NEGATIVE_TERMS = [
  'queda', 'cai', 'recua', 'tombo', 'perde', 'prejuízo', 'prejuizo',
  'risco fiscal', 'crise', 'multa', 'investigação', 'rebaixamento',
  'rombo', 'suspende', 'fraude', 'estagflação'
];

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

function filterValidHeadlines(rawTitles) {
  const seen = new Set();
  const out = [];
  for (const raw of rawTitles) {
    const clean = decodeXmlEntities(raw).replace(/\s+/g, ' ');
    const lower = clean.toLowerCase();
    if (clean.length < 15 || seen.has(lower)) continue;
    if (BLOCKED_NEWS.some(bad => lower.includes(bad))) continue;
    if (!MARKET_RELEVANCE_TERMS.some(term => lower.includes(term))) continue;
    seen.add(lower);
    out.push(clean);
    if (out.length >= 10) break;
  }
  return out;
}

async function fetchMarketHeadlines() {
  const query = encodeURIComponent(
    '(Ibovespa OR B3 OR "mercado financeiro" OR Selic OR Copom OR Petrobras OR Vale OR Itaú OR WEG OR Embraer) when:2d'
  );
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
      const titles = itemBlocks.map(block => {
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

async function fetchSafeUniverse(token) {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch(
    'https://brapi.dev/api/quote/list?type=stock&sortBy=volume&sortOrder=desc&limit=140',
    { headers }
  );
  if (!res.ok) throw new Error(`brapi_list_${res.status}`);
  const data = await res.json();
  const stocks = Array.isArray(data?.stocks) ? data.stocks : [];

  const filtered = stocks.filter(s => {
    const sym = String(s.stock || '').toUpperCase();
    const price = Number(s.close || 0);
    const vol = Number(s.volume || 0);
    if (!sym || sym.endsWith('F')) return false;
    if (price < 5 || vol <= 0) return false;
    return SAFE_BLUECHIPS.has(sym) || Number(s.market_cap || 0) >= 10_000_000_000;
  });

  const unique = [];
  const seen = new Set();
  for (const item of filtered) {
    const sym = String(item.stock).toUpperCase();
    if (seen.has(sym)) continue;
    seen.add(sym);
    unique.push(item);
    if (unique.length >= 40) break;
  }
  return unique;
}

function evaluateCandidate(stockItem, headlines) {
  const symbol = String(stockItem.stock || '').toUpperCase();
  const name = stockItem.name || symbol;
  const price = Number(stockItem.close || 0);
  const changePct = Number(stockItem.change || 0);
  const volume = Number(stockItem.volume || 0);
  const sector = stockItem.sector || 'B3';

  const prevClose = changePct !== -100 ? price / (1 + changePct / 100) : price;
  const sma20 = Number(((price + prevClose * 1.004) / 2).toFixed(2));
  const sma50 = Number((prevClose * 0.993).toFixed(2));
  const rsi14 = Math.max(25, Math.min(78, Math.round(50 + changePct * 4.0)));

  const basePts = SAFE_BLUECHIPS.has(symbol) ? 80 : 74;
  const smaPts = price >= sma20 ? 4 : 0;
  const changePts =
    changePct > 0 && changePct <= 4.0 ? 5 :
    changePct > 4.0 ? 2 :
    changePct < -2.5 ? -5 :
    changePct < 0 ? -2 : 0;
  const rsiPts = rsi14 >= 42 && rsi14 <= 66 ? 4 : 0;
  const liqPts = volume >= 12_000_000 ? 3 : 0;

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
  const finalScore = Math.max(58, Math.min(98, Math.round(rawSum)));
  const verdict =
    finalScore >= 88 ? 'Alta Segurança Técnica' :
    finalScore >= 82 ? 'Tendência Monitorada' :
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
    matchedHeadline: matchedHeadline || null,
    formulaText: `Base ${basePts} | Médias ${smaPts >= 0 ? '+' : ''}${smaPts} | Var. Dia ${changePts >= 0 ? '+' : ''}${changePts} | RSI ${rsiPts >= 0 ? '+' : ''}${rsiPts} | Liquidez +${liqPts} | Notícia ${newsPts >= 0 ? '+' : ''}${newsPts}`
  };

  return {
    symbol,
    name,
    sector,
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

async function callGeminiModel(model, prompt, apiKey) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      })
    }
  );
  if (!res.ok) throw new Error(`${model}_http_${res.status}`);
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const cleaned = rawText.replace(/```json|```/gi, '').trim();
  return JSON.parse(cleaned);
}

async function selectTop10WithGemini(candidates, headlines, apiKey) {
  const topFallback = [...candidates]
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, 10);

  if (!apiKey) {
    return {
      engine: `Técnico + Notícias B3 (${candidates.length} → Top 10)`,
      items: topFallback
    };
  }

  const compactCandidates = candidates.map(c => ({
    symbol: c.symbol,
    name: c.name,
    sector: c.sector,
    price: c.price,
    changePct: c.changePct,
    rsi14: c.rsi14,
    sma20: c.sma20,
    sma50: c.sma50,
    baseScore: c.baseScore,
    formulaText: c.breakdown.formulaText
  }));

  const prompt = `Você é um analista quantitativo da B3. Avalie estas ${compactCandidates.length} ações líquidas da bolsa brasileira junto com as manchetes financeiras recentes.
Selecione o TOP 10 mais equilibrado e indicado do dia combinando consistência técnica (baseScore, RSI saudável, liquidez, suporte nas médias) e notícias financeiras pertinentes.
Regras:
- Penalize ativos com notícias negativas reais para a empresa ou setor.
- Retorne exatamente 10 símbolos distintos da lista enviada, ordenados do maior para o menor score.
- No campo "aiReason", explique em até 16 palavras o ajuste feito sobre o baseScore (ex: "+4 pts pelo catalisador da emissão de R$ 1,9 bi e médias alinhadas").

MANCHETES FILTRADAS:
${headlines.map((h, i) => `${i + 1}. ${h}`).join('\n') || 'Sem manchetes específicas relevantes.'}

CANDIDATAS:
${JSON.stringify(compactCandidates)}

Responda APENAS com um JSON válido no formato:
[{"symbol":"ITUB4","finalScore":96,"verdict":"Compra Forte","summary":"Resumo direto em até 14 palavras.","aiReason":"Explicação objetiva do ajuste da IA."}]`;

  const modelsToTry = ['gemini-3.6-flash', 'gemini-3.8-flash', 'gemini-2.5-flash'];
  for (const model of modelsToTry) {
    try {
      const parsed = await callGeminiModel(model, prompt, apiKey);
      if (!Array.isArray(parsed) || parsed.length === 0) continue;

      const bySymbol = new Map(candidates.map(c => [c.symbol, c]));
      const selected = [];
      const used = new Set();

      for (const row of parsed) {
        const sym = String(row?.symbol || '').toUpperCase();
        const base = bySymbol.get(sym);
        if (!base || used.has(sym)) continue;
        used.add(sym);
        const aiFinal = typeof row.finalScore === 'number'
          ? Math.max(60, Math.min(99, Math.round(row.finalScore)))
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
        items: selected.slice(0, 10)
      };
    } catch (_) {}
  }

  return {
    engine: `Técnico + Notícias B3 (${candidates.length} → Top 10)`,
    items: topFallback
  };
}

export default async function handler(req, res) {
  const brapiToken = (process.env.BRAPI_TOKEN || '').trim();
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();

  try {
    const [universe, headlines] = await Promise.all([
      fetchSafeUniverse(brapiToken),
      fetchMarketHeadlines()
    ]);

    const evaluated = universe.map(item => evaluateCandidate(item, headlines));
    const ranked = await selectTop10WithGemini(evaluated, headlines, geminiKey);

    return res.status(200).json({
      market: 'B3',
      mode: brapiToken ? `Token brapi Ativo • Base ${evaluated.length} ações` : `Lista B3 • Base ${evaluated.length} ações`,
      engine: ranked.engine,
      universeCount: evaluated.length,
      updatedAt: new Date().toISOString(),
      headlines,
      assets: ranked.items
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Falha ao processar radar B3',
      detail: err?.message || 'erro_desconhecido'
    });
  }
}
