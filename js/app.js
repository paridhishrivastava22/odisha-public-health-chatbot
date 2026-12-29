/**
 * Swasthya Mitra — Frontend Controller
 * Optimized for responsiveness, low-bandwidth access, and high-volume public health campaigns.
 */
(() => {
  const { UI_STRINGS, WELCOME_PROMPTS, QUICK_CHIPS } = window.HEALTH_KB;
  const Engine = window.PublicHealthEngine;

  const STORAGE_KEY = 'odisha_health_chat_state_v1';
  const MAX_STORED_MESSAGES = 40;

  const state = {
    lang: 'en',
    fontScale: 1,
    messages: [],
    isBusy: false,
    speakingId: null
  };

  // DOM References
  const el = {
    chatMessages: document.getElementById('chat-messages'),
    chatForm: document.getElementById('chat-form'),
    chatInput: document.getElementById('chat-input'),
    sendBtn: document.getElementById('send-btn'),
    quickPrompts: document.getElementById('quick-prompts'),
    clearChatBtn: document.getElementById('clear-chat-btn'),
    menuToggle: document.getElementById('menu-toggle'),
    closeSidebar: document.getElementById('close-sidebar'),
    sidebar: document.getElementById('sidebar-drawer'),
    backdrop: document.getElementById('sidebar-backdrop'),
    emergencyBanner: document.getElementById('emergency-banner'),
    dismissEmergency: document.getElementById('dismiss-emergency'),
    fontInc: document.getElementById('font-inc'),
    fontDec: document.getElementById('font-dec'),
    voiceBtn: document.getElementById('voice-btn'),
    metricLatency: document.getElementById('metric-latency'),
    metricTopics: document.getElementById('metric-topics'),
    langButtons: document.querySelectorAll('.lang-btn')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (['en', 'or', 'hi'].includes(parsed.lang)) state.lang = parsed.lang;
      if (typeof parsed.fontScale === 'number') {
        state.fontScale = Math.min(1.25, Math.max(0.85, parsed.fontScale));
      }
      if (Array.isArray(parsed.messages)) {
        state.messages = parsed.messages.slice(-MAX_STORED_MESSAGES);
      }
    } catch (_) {
      // Ignore corrupted local storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          fontScale: state.fontScale,
          messages: state.messages.slice(-MAX_STORED_MESSAGES)
        })
      );
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function t(key) {
    return (UI_STRINGS[state.lang] && UI_STRINGS[state.lang][key]) || UI_STRINGS.en[key] || key;
  }

  function applyFontScale() {
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key);
    });

    el.chatInput.placeholder = t('placeholder');

    el.langButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === state.lang);
    });

    renderQuickChips();
    if (state.messages.length === 0) {
      renderWelcome();
    }
  }

  function renderQuickChips() {
    const chips = QUICK_CHIPS[state.lang] || QUICK_CHIPS.en;
    const frag = document.createDocumentFragment();
    chips.forEach((label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.textContent = label;
      btn.dataset.prompt = label;
      frag.appendChild(btn);
    });
    el.quickPrompts.replaceChildren(frag);
  }

  function renderWelcome() {
    const prompts = WELCOME_PROMPTS[state.lang] || WELCOME_PROMPTS.en;
    const card = document.createElement('section');
    card.className = 'welcome-card';
    card.innerHTML = `
      <span class="welcome-card__eyebrow">${escapeHtml(t('welcomeEyebrow'))}</span>
      <h2>${escapeHtml(t('welcomeTitle'))}</h2>
      <p>${escapeHtml(t('welcomeBody'))}</p>
      <div class="sample-hud-dialogue" aria-label="Sample Medical AI consultation">
        <div class="sample-pill sample-pill--patient">
          <strong>${escapeHtml(t('samplePatient'))}:</strong>
          <span>${escapeHtml(t('samplePatientText'))}</span>
        </div>
        <div class="sample-pill sample-pill--doctor">
          <strong>${escapeHtml(t('sampleDoctor'))}:</strong>
          <span>${escapeHtml(t('sampleDoctorText'))}</span>
        </div>
      </div>
      <div class="welcome-grid">
        ${prompts
          .map(
            (item) => `
          <button type="button" class="welcome-prompt" data-prompt="${escapeAttr(item.prompt)}">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.desc)}</span>
          </button>`
          )
          .join('')}
      </div>
    `;
    el.chatMessages.replaceChildren(card);
  }

  function renderConversation() {
    if (state.messages.length === 0) {
      renderWelcome();
      return;
    }
    const frag = document.createDocumentFragment();
    state.messages.forEach((msg) => {
      frag.appendChild(createMessageNode(msg));
    });
    el.chatMessages.replaceChildren(frag);
    scrollToBottom();
  }

  function createMessageNode(msg) {
    const row = document.createElement('div');
    row.className = `msg-row ${msg.role === 'user' ? 'msg-row--user' : 'msg-row--bot'}`;

    if (msg.role === 'user') {
      row.innerHTML = `
        <div class="msg-bubble msg-bubble--user">
          <span class="msg-role-tag">${escapeHtml(t('you'))}</span>
          ${escapeHtml(msg.text)}
        </div>
        <div class="msg-avatar msg-avatar--user" aria-hidden="true">PT</div>
      `;
      return row;
    }

    const data = msg.payload;
    const urgentClass = data.urgent ? ' msg-bubble--urgent' : '';
    const catClass = data.urgent ? ' bot-category--urgent' : '';
    const sectionsHtml = (data.sections || [])
      .map(
        (sec) => `
      <div class="bot-section">
        <h4>${escapeHtml(sec.heading)}</h4>
        <ul class="bot-list">
          ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>`
      )
      .join('');

    const followupsHtml =
      data.followups && data.followups.length
        ? `<div class="followups">
            ${data.followups
              .map(
                (q) =>
                  `<button type="button" class="followup-pill" data-prompt="${escapeAttr(q)}">${escapeHtml(q)}</button>`
              )
              .join('')}
          </div>`
        : '';

    row.innerHTML = `
      <div class="msg-avatar msg-avatar--bot" aria-hidden="true">AI</div>
      <article class="msg-bubble msg-bubble--bot${urgentClass}" aria-label="${escapeAttr(t('botName'))}">
        <div class="bot-header">
          <span class="bot-category${catClass}">${escapeHtml(data.category)}</span>
          <span class="bot-meta">${data.latencyMs} ms${data.fromCache ? ' • cached' : ''}</span>
        </div>
        <h3 class="bot-title">${escapeHtml(data.title)}</h3>
        <p class="bot-summary">${escapeHtml(data.summary)}</p>
        ${sectionsHtml}
        ${followupsHtml}
        <div class="bot-actions">
          <span class="bot-source">${escapeHtml(data.source || '')}</span>
          <div class="bot-tools">
            <button type="button" class="mini-btn" data-action="copy" data-msg-id="${escapeAttr(msg.id)}">${escapeHtml(t('copy'))}</button>
            <button type="button" class="mini-btn" data-action="speak" data-msg-id="${escapeAttr(msg.id)}">${escapeHtml(t('listen'))}</button>
          </div>
        </div>
      </article>
    `;
    return row;
  }

  function createTypingNode() {
    const row = document.createElement('div');
    row.className = 'msg-row msg-row--bot';
    row.id = 'typing-indicator';
    row.innerHTML = `
      <div class="msg-avatar msg-avatar--bot" aria-hidden="true">AI</div>
      <div class="msg-bubble msg-bubble--bot">
        <div class="typing-dots" aria-label="Generating real-time response">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    return row;
  }

  async function handleSend(rawText) {
    const text = String(rawText || '').trim();
    if (!text || state.isBusy) return;

    state.isBusy = true;
    el.sendBtn.disabled = true;
    el.chatInput.value = '';
    autoResizeTextarea();
    closeMobileSidebar();

    if (state.messages.length === 0) {
      el.chatMessages.replaceChildren();
    }

    const userMsg = {
      id: `u_${Date.now()}`,
      role: 'user',
      text
    };
    state.messages.push(userMsg);
    el.chatMessages.appendChild(createMessageNode(userMsg));

    const typingNode = createTypingNode();
    el.chatMessages.appendChild(typingNode);
    scrollToBottom();

    try {
      // Brief non-blocking yield so the user sees immediate feedback while keeping latency near real-time
      await new Promise((r) => setTimeout(r, 120));
      const response = await Engine.query(text, state.lang);

      typingNode.remove();

      if (response.urgent) {
        el.emergencyBanner.hidden = false;
      }

      if (el.metricLatency) {
        el.metricLatency.textContent = `${response.latencyMs} ms`;
      }

      const botMsg = {
        id: `b_${Date.now()}`,
        role: 'bot',
        payload: response
      };
      state.messages.push(botMsg);
      if (state.messages.length > MAX_STORED_MESSAGES) {
        state.messages = state.messages.slice(-MAX_STORED_MESSAGES);
      }
      el.chatMessages.appendChild(createMessageNode(botMsg));
      saveState();
      scrollToBottom();
    } finally {
      state.isBusy = false;
      el.sendBtn.disabled = false;
      el.chatInput.focus();
    }
  }

  function autoResizeTextarea() {
    el.chatInput.style.height = 'auto';
    el.chatInput.style.height = `${Math.min(el.chatInput.scrollHeight, 130)}px`;
  }

  function scrollToBottom() {
    el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }

  function openMobileSidebar() {
    el.sidebar.classList.add('is-open');
    el.backdrop.hidden = false;
    el.menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove('is-open');
    el.backdrop.hidden = true;
    el.menuToggle.setAttribute('aria-expanded', 'false');
  }

  function buildPlainText(payload) {
    const lines = [payload.title, '', payload.summary];
    (payload.sections || []).forEach((s) => {
      lines.push('', s.heading + ':');
      s.items.forEach((item) => lines.push(`- ${item}`));
    });
    if (payload.source) lines.push('', `Source: ${payload.source}`);
    return lines.join('\n');
  }

  function handleMessageTools(targetBtn) {
    const action = targetBtn.dataset.action;
    const msgId = targetBtn.dataset.msgId;
    const msg = state.messages.find((m) => m.id === msgId);
    if (!msg || !msg.payload) return;

    const text = buildPlainText(msg.payload);

    if (action === 'copy' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        targetBtn.textContent = t('copied');
        setTimeout(() => {
          targetBtn.textContent = t('copy');
        }, 1500);
      });
      return;
    }

    if (action === 'speak' && 'speechSynthesis' in window) {
      if (state.speakingId === msgId) {
        window.speechSynthesis.cancel();
        state.speakingId = null;
        targetBtn.textContent = t('listen');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`${msg.payload.title}. ${msg.payload.summary}`);
      utterance.lang = state.lang === 'hi' ? 'hi-IN' : state.lang === 'or' ? 'or-IN' : 'en-IN';
      utterance.onend = () => {
        state.speakingId = null;
        targetBtn.textContent = t('listen');
      };
      state.speakingId = msgId;
      targetBtn.textContent = t('stop');
      window.speechSynthesis.speak(utterance);
    }
  }

  function setupVoiceInput() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      el.voiceBtn.hidden = true;
      return;
    }

    const recognition = new SpeechRec();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      el.chatInput.value = transcript;
      autoResizeTextarea();
      handleSend(transcript);
    };

    recognition.onend = () => {
      el.voiceBtn.classList.remove('is-listening');
    };

    recognition.onerror = () => {
      el.voiceBtn.classList.remove('is-listening');
    };

    el.voiceBtn.addEventListener('click', () => {
      recognition.lang = state.lang === 'hi' ? 'hi-IN' : state.lang === 'or' ? 'or-IN' : 'en-IN';
      el.voiceBtn.classList.add('is-listening');
      recognition.start();
    });
  }

  function bindEvents() {
    el.chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSend(el.chatInput.value);
    });

    el.chatInput.addEventListener('input', autoResizeTextarea);

    el.chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend(el.chatInput.value);
      }
    });

    // Event delegation for all prompt buttons (sidebar, welcome grid, quick chips, follow-ups)
    document.addEventListener('click', (e) => {
      const promptBtn = e.target.closest('[data-prompt]');
      if (promptBtn) {
        handleSend(promptBtn.getAttribute('data-prompt'));
        return;
      }

      const toolBtn = e.target.closest('[data-action][data-msg-id]');
      if (toolBtn) {
        handleMessageTools(toolBtn);
      }
    });

    el.langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyLanguage();
      });
    });

    el.clearChatBtn.addEventListener('click', () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      state.messages = [];
      el.emergencyBanner.hidden = true;
      saveState();
      renderConversation();
      el.chatInput.focus();
    });

    el.fontInc.addEventListener('click', () => {
      state.fontScale = Number(Math.min(1.25, state.fontScale + 0.08).toFixed(2));
      applyFontScale();
      saveState();
    });

    el.fontDec.addEventListener('click', () => {
      state.fontScale = Number(Math.max(0.85, state.fontScale - 0.08).toFixed(2));
      applyFontScale();
      saveState();
    });

    el.menuToggle.addEventListener('click', openMobileSidebar);
    el.closeSidebar.addEventListener('click', closeMobileSidebar);
    el.backdrop.addEventListener('click', closeMobileSidebar);
    el.dismissEmergency.addEventListener('click', () => {
      el.emergencyBanner.hidden = true;
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function init() {
    loadState();
    applyFontScale();
    if (el.metricTopics) {
      el.metricTopics.textContent = String(Engine.getIntentCount());
    }
    applyLanguage();
    renderConversation();
    setupVoiceInput();
    bindEvents();
  }

  init();
})();
