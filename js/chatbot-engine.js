/**
 * Real-Time Public Health Chatbot Engine
 * - Pre-indexes intents via an inverted token map for O(1) candidate lookup.
 * - Uses an LRU cache to serve high-volume campaign queries instantaneously.
 * - Supports optional Python backend API integration with automatic local fallback.
 */
window.PublicHealthEngine = (() => {
  const { INTENTS, EMERGENCY_TERMS } = window.HEALTH_KB;

  const MAX_CACHE_SIZE = 60;
  const responseCache = new Map();

  // Pre-build inverted index: normalized token -> Set of intent indices
  const invertedIndex = new Map();

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(text) {
    const clean = normalize(text);
    return clean ? clean.split(' ') : [];
  }

  function buildIndex() {
    INTENTS.forEach((intent, idx) => {
      intent.keywords.forEach((kw) => {
        const tokens = tokenize(kw);
        tokens.forEach((token) => {
          if (!invertedIndex.has(token)) {
            invertedIndex.set(token, new Set());
          }
          invertedIndex.get(token).add(idx);
        });
      });
    });
  }

  buildIndex();

  function isEmergencyQuery(normalizedText) {
    return EMERGENCY_TERMS.some((term) => normalizedText.includes(term.toLowerCase()));
  }

  function setCache(key, value) {
    if (responseCache.size >= MAX_CACHE_SIZE) {
      const oldestKey = responseCache.keys().next().value;
      responseCache.delete(oldestKey);
    }
    responseCache.set(key, value);
  }

  function matchLocalIntent(query, lang) {
    const start = performance.now();
    const normalized = normalize(query);
    const cacheKey = `${lang}:${normalized}`;

    if (responseCache.has(cacheKey)) {
      const cached = responseCache.get(cacheKey);
      // Refresh LRU position
      responseCache.delete(cacheKey);
      responseCache.set(cacheKey, cached);
      return {
        ...cached,
        latencyMs: Math.max(1, Math.round(performance.now() - start)),
        fromCache: true
      };
    }

    const emergency = isEmergencyQuery(normalized);
    if (emergency) {
      const triage = INTENTS.find((i) => i.id === 'emergency_triage');
      const payload = formatIntent(triage, lang, true, performance.now() - start, false);
      setCache(cacheKey, payload);
      return payload;
    }

    const tokens = tokenize(query);
    const scores = new Map();

    // Exact token lookup via inverted index
    tokens.forEach((token) => {
      const matched = invertedIndex.get(token);
      if (matched) {
        matched.forEach((idx) => {
          scores.set(idx, (scores.get(idx) || 0) + 3);
        });
      }
    });

    // Multi-word phrase & substring boost for partial matches (e.g., "dengu" -> "dengue")
    INTENTS.forEach((intent, idx) => {
      intent.keywords.forEach((kw) => {
        const normKw = normalize(kw);
        if (!normKw) return;
        if (normalized.includes(normKw)) {
          scores.set(idx, (scores.get(idx) || 0) + (normKw.includes(' ') ? 6 : 4));
        } else if (tokens.some((t) => t.length >= 4 && normKw.startsWith(t))) {
          scores.set(idx, (scores.get(idx) || 0) + 2);
        }
      });
    });

    let bestIdx = -1;
    let bestScore = 0;
    scores.forEach((score, idx) => {
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    const elapsed = performance.now() - start;
    const payload =
      bestIdx >= 0 && bestScore >= 2
        ? formatIntent(INTENTS[bestIdx], lang, INTENTS[bestIdx].urgent, elapsed, false)
        : buildFallbackResponse(lang, elapsed);

    setCache(cacheKey, payload);
    return payload;
  }

  function formatIntent(intent, lang, urgent, elapsedMs, fromCache) {
    const safeLang = ['en', 'or', 'hi'].includes(lang) ? lang : 'en';
    return {
      id: intent.id,
      urgent: Boolean(urgent),
      category: intent.category[safeLang] || intent.category.en,
      title: intent.title[safeLang] || intent.title.en,
      summary: intent.summary[safeLang] || intent.summary.en,
      sections: intent.sections.map((sec) => ({
        heading: sec.heading[safeLang] || sec.heading.en,
        items: sec.items[safeLang] || sec.items.en
      })),
      source: intent.source,
      followups: intent.followups || [],
      latencyMs: Math.max(1, Math.round(elapsedMs)),
      fromCache
    };
  }

  function buildFallbackResponse(lang, elapsedMs) {
    const safeLang = ['en', 'or', 'hi'].includes(lang) ? lang : 'en';
    const copy = {
      en: {
        category: 'General Health Desk',
        title: 'How Can We Assist Your Public Health Inquiry?',
        summary:
          'I could not match a specific disease or scheme from that message. Try asking about Dengue, Malaria, Diarrhea/ORS, TB, Heatwave safety, Child Immunization, BSKY/Niramaya schemes, or dial 104 for live medical advice.',
        heading: 'Suggested Topics',
        items: [
          'Dengue & Malaria symptoms, testing, and prevention',
          'Diarrhea management & safe home ORS preparation',
          'Odisha schemes: BSKY / Gopabandhu Jan Arogya, Niramaya, Nidan, Mamata',
          'Call 104 (Health Helpline) or 108 (Emergency Ambulance)'
        ]
      },
      or: {
        category: 'ସାଧାରଣ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟତା',
        title: 'ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନ ପାଇଁ ସୂଚନା',
        summary:
          'ଆପଣଙ୍କ ପ୍ରଶ୍ନରୁ ନିର୍ଦ୍ଦିଷ୍ଟ ରୋଗ କିମ୍ବା ଯୋଜନା ଚିହ୍ନଟ ହୋଇପାରିଲା ନାହିଁ। ଦୟାକରି ଡେଙ୍ଗୁ, ମ୍ୟାଲେରିଆ, ORS, TB, ଟୀକାକରଣ କିମ୍ବା BSKY ବିଷୟରେ ପଚାରନ୍ତୁ, ଅଥବା ୧୦୪ ରେ କଲ୍ କରନ୍ତୁ।',
        heading: 'ଉପଲବ୍ଧ ବିଷୟ',
        items: [
          'ଡେଙ୍ଗୁ ଓ ମ୍ୟାଲେରିଆ ଲକ୍ଷଣ ଏବଂ ପ୍ରତିରୋଧ',
          'ଡାଇରିଆ ଚିକିତ୍ସା ଓ ORS ପ୍ରସ୍ତୁତି',
          'ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା (BSKY, ନିରାମୟ, ନିଦାନ, ମମତା)',
          '୧୦୪ ସ୍ୱାସ୍ଥ୍ୟ ହେଲ୍ପଲାଇନ୍ କିମ୍ବା ୧୦୮ ଆମ୍ବୁଲାନ୍ସ'
        ]
      },
      hi: {
        category: 'सामान्य स्वास्थ्य सहायता',
        title: 'हम आपकी स्वास्थ्य पूछताछ में कैसे मदद करें?',
        summary:
          'आपके संदेश से कोई विशिष्ट रोग या योजना पहचान नहीं हो सकी। कृपया डेंगू, मलेरिया, ORS, टीबी, टीकाकरण या BSKY योजनाओं के बारे में पूछें, या 104 पर कॉल करें।',
        heading: 'सुझाए गए विषय',
        items: [
          'डेंगू और मलेरिया के लक्षण, जांच व बचाव',
          'डायरिया देखभाल और ORS बनाने की विधि',
          'ओडिशा योजनाएं: BSKY, निरामय, निदान, ममता',
          '104 स्वास्थ्य हेल्पलाइन या 108 एम्बुलेंस'
        ]
      }
    }[safeLang];

    return {
      id: 'fallback',
      urgent: false,
      category: copy.category,
      title: copy.title,
      summary: copy.summary,
      sections: [{ heading: copy.heading, items: copy.items }],
      source: 'Swasthya Mitra • Government of Odisha Public Health Desk',
      followups: [
        'What are the symptoms and prevention steps for Dengue and Malaria?',
        'How do I treat diarrhea and make ORS safely at home?',
        'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.'
      ],
      latencyMs: Math.max(1, Math.round(elapsedMs)),
      fromCache: false
    };
  }

  /**
   * Resolves a user query:
   * If `window.PUBLIC_HEALTH_API_URL` is configured (e.g., Python Flask/FastAPI server),
   * attempts a fast network call first, then seamlessly falls back to the local indexed engine.
   */
  async function query(text, lang = 'en') {
    const apiEndpoint = window.PUBLIC_HEALTH_API_URL;
    if (apiEndpoint) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);
      try {
        const res = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, language: lang }),
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          const data = await res.json();
          if (data && data.title && data.summary) {
            return data;
          }
        }
      } catch (_) {
        clearTimeout(timeoutId);
        // Fall through to real-time local engine
      }
    }

    return matchLocalIntent(text, lang);
  }

  return {
    query,
    getIntentCount: () => INTENTS.length
  };
})();
