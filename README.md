# ServeFirst CSAT Survey Builder & CX Platform (React)

An enterprise Customer Experience (CX) intelligence platform and 5-Step Campaign Builder built with **React**, **TypeScript**, **Vite**, and the **ServeFirst Design System**.

---

## ✨ Features

- **Campaigns Hub**: Real-time campaign tracking, response statistics, and status management.
- **5-Step Campaign Builder**:
  1. **Delivery Channel & Questionnaire**: SMS, WhatsApp Business, Website On-Site Widget, In-App Mobile, and Email with question cap rules.
  2. **Audience & Segment Engine**: Dynamic multi-rule AND/OR condition builders, automated privacy/consent guardrails, and masked sample data tables.
  3. **Trigger & Placement Engine**: Recurring schedule, one-off sends, data refresh triggers, on-site behavioral rules (exit intent, time on page, after checkout), and interactive simulated device preview.
  4. **Volume & Frequency Guardrails**: Sample percentages, fixed recipient targets, response quotas, cooldown windows, lifetime rolling caps, and carrier SMS cost projections.
  5. **Review & Pre-Flight Verification**: Automated compliance checks, configuration summary cards, and immediate vs. scheduled activation workflows.
- **Surveys Library & Question Studio**: Complete template catalog with interactive question editor (CSAT 1–5, NPS 0–10, Single Choice, Multiple Choice, Free Text).
- **CX Analytics Dashboard**: Overall CSAT score, Response rate, NPS, Sentiment distribution, and touchpoint driver rankings.
- **Integrations & Feeds**:
  - **Data Sources**: Database connectors, CRM feeds, field schema mapper, and IT request modal.
  - **SMS & WhatsApp**: Twilio API credentials, number selection, Meta WhatsApp business verification, and live test message sender.
  - **Website Widget**: Embed code snippet, test mode toggle, and live injection validator.
- **EVA AI Copilot**: Omnipresent AI assistant for CSAT driver summaries, prompt recommendations, and report generation.
- **Command Palette (⌘K)**: Global keyboard shortcut navigation and quick actions.
- **Design System Tokens**: Full theme support for Light / Dark modes (`data-sf-theme`) and Multi-Tenant branding (`data-sf-tenant="aramark"`).

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The app will launch at `http://localhost:3000`.

### 3. Production Build
```bash
npm run build
```
The production bundle will be generated in `dist/`.

---

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 6
- **Language**: TypeScript
- **Icons**: Lucide React
- **Design System**: ServeFirst Design Tokens (`#4a2257` SF Plum, zinc neutrals, Poppins & Inter typography)
