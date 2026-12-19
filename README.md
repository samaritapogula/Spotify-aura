# Spotify Aura 🎧✦

**Making every moment a discovery opportunity.** Spotify Aura is an AI-powered approach to finding meaningful new music. It recommends from your *context* (mood, activity, energy, intent), not only from your listening history.

> Product case study and MVP by **Samarita Pogula**. **Live demo: https://spotify-aura-mvp.vercel.app**

---

## The problem

Spotify users aged 22–35 who actively look for new music have trouble finding it on Spotify. Recommendations lean heavily on **historical listening behaviour**, which leads to **repetitive recommendation loops**. So these users go to Instagram, YouTube and Reddit to discover music instead, and Spotify loses ownership of discovery.

- **Business objective:** increase meaningful music discovery and reduce repetitive listening.
- **Target segment:** context-driven discovery seekers (age 22–35): mood-driven, looking for hidden gems, emotionally connected, exploring across platforms.
- **Evidence:** about 1,800 feedback data points from the App Store, Play Store, Reddit, forums and social media were analysed with AI (GPT-4o + Python), plus 15 user interviews. **92%** of interviewees confirmed the core problem.

> "I choose my music based on my mood, activity or vibe. Spotify doesn't get that." (Respondent #4, 33)

## Why Aura (vs. alternatives)

| Criteria | Discovery Mode Playlist | AI Chatbot | **Spotify Aura** |
|---|---|---|---|
| Personalization | Medium | High | **High** |
| Ease of use | Medium | Medium | **High** |
| Context awareness | Low | Medium | **High** |
| AI-native | No | Partial | **Yes** |

Spotify asks *"What have you listened to?"* Aura asks *"Who are you right now?"*

## How it works

```
1. Context input      → mood, activity, energy, exploration level, intent, personality, genres, artists to avoid
2. Aura understanding → builds a unified context profile (sliders nudged by intent/personality)
3. Aura engine        → context matching · emotional matching · novel-artist discovery · exploration-variance optimisation
4. Output             → ranked tracks, each with a "why", a tag (Familiar / Adjacent / Exploratory) and Novelty/Diversity/Energy metrics
5. Feedback loop      → likes, saves, skips and "more adventurous / more like this" retune the next session
```

## App screens (MVP flow)

| Route | Screen | What it does |
|---|---|---|
| `/` | **Home** | Time-based greeting, quick mood + activity picks, energy & exploration sliders, Start Discovery |
| `/context` | **Context Input** | Full preferences: mood, activity, sliders, discovery intent (0/5), personality (0/5), genres (0/5), artists to avoid (0/10), live context summary |
| `/conversation` | **Voice Discovery** | Tap the mic (Web Speech API) or type, e.g. *"high energy workout music"*; one-tap suggestion chips |
| `/results` | **Your Discovery** | Strategy, Novelty / Diversity / Energy metrics, genre seeds, 8 explained tracks tagged Familiar / Adjacent / Exploratory, like / save / skip, Artists to Explore, Curated for You playlists, open in Spotify |
| `/feedback` | **Discovery Feedback** | More like this · More adventurous · Less similar · Change my mood · Discover again |

## Run it locally

Requires **Node.js 18+**.

```bash
git clone https://github.com/samaritapogula/Spotify-aura.git
cd Spotify-aura
npm install
npm run dev        # open http://localhost:5173
```

Other scripts:

```bash
npm test           # engine self-tests
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Deploy

Live on Vercel at https://spotify-aura-mvp.vercel.app. To deploy your own copy, import the repo on [Vercel](https://vercel.com/new); the framework preset is Vite, no settings to change. `vercel.json` already rewrites routes so deep links like `/results` work.

## Project structure

```
src/
  engine.js       # context parsing, scoring and explanations, plus the demo track catalog
  engine.test.js  # assertions for the engine (npm test)
  main.jsx        # React app: routes, screens and shared context state
  styles.css      # Spotify-style dark UI
```

## Success metrics

- **North Star:** Meaningful Discovery Rate (MDR), the % of users who discover, save and repeatedly engage with new music surfaced by Aura.
- **Discovery:** conversion rate, hidden-artist discovery rate, exploration diversity
- **Engagement:** save rate, playlist additions, session length
- **Retention:** weekly active discovery users, less repetitive listening
- **AI quality:** context accuracy, emotional match, serendipity and novelty scores

## MVP scope: rule-based now, AI in the full Spotify app

This is an **MVP**. The full Spotify app's integrations (user history, catalog, audio features) can't be plugged in here, so the Aura engine is **rule-based over a 42-track demo catalog** and runs with no API keys. The engine's interface (`context in → ranked, explained tracks out`) is built so that in the full Spotify app the rules can be replaced by the **AI layer** described in the case study: mood detection, context representation, behavioural pattern learning and preference learning over Spotify's real catalog.

**Other MVP limits:**
- Preferences and feedback are saved in the browser (`localStorage`), so learning is per device. The full app would store them server-side per user.
- "Play" opens a Spotify search for the track; there is no in-app playback.

---
*Concept project for a product-management case study. Not affiliated with Spotify.*
