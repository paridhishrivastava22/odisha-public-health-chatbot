# Swasthya Mitra — Public Health AI Chatbot (Government of Odisha Initiative)

A responsive, real-time public health chatbot frontend designed to automate citizen health inquiries, disease awareness, and emergency guidance for a **Government of Odisha** public health initiative.

## Key Features
- **Real-Time Public Health Guidance:** Pre-indexed inverted token lookup and an LRU response cache deliver sub-millisecond local responses for high-volume public health campaigns, with an optional Python backend hook (`window.PUBLIC_HEALTH_API_URL`).
- **Multilingual Accessibility:** Full UI and structured health responses in **English**, **Odia (ଓଡ଼ିଆ)**, and **Hindi (हिंदी)**, plus dynamic text-size controls (`A-` / `A+`), voice inquiry (`SpeechRecognition`), and read-aloud (`speechSynthesis`).
- **Emergency Red-Flag Triage:** Automatically highlights urgent medical situations (chest pain, breathing distress, unconsciousness, snakebite) with direct **108 Ambulance** and **104 State Health Helpline** actions.
- **Disease & Scheme Coverage:** Dengue & Malaria, Diarrhea & safe ORS preparation, Universal Immunization / Mission Indradhanush, Tuberculosis (TB) & DOTS, Heatwave Safety, Typhoid & Jaundice, and Odisha health schemes (BSKY / Gopabandhu Jan Arogya Yojana, Niramaya, Nidan, Mamata Yojana).
- **Futuristic Medical AI HUD:** Glassmorphic clinical HUD featuring an animated Neural Health Core SVG, `PATIENT` / `AI DOCTOR` consultation cards, and responsive desktop/tablet/mobile drawer layouts.

## Project Structure
```text
odisha-public-health-chatbot/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── knowledge-base.js
    ├── chatbot-engine.js
    └── app.js
```

## Run Locally
Open `index.html` directly in a browser or start a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
