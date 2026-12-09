<div align="center">

<img src="./docs/assets/header.svg" alt="SEAL Mexico Unified AutoBot" width="100%"/>

<br/>

<img src="https://readme-typing-svg.demolab.com/?font=JetBrains+Mono&size=20&pause=1000&color=4F46E5&center=true&vCenter=true&width=760&lines=SEAL+Mexico+Unified+AutoBot+%E2%80%94+SEAL;Mexico+%E2%86%92+Ireland+%26+United+Kingdom+Automation;Centers%3A+Monterrey%2C+San+Nicolas;Real-Time+Telegram+%26+WhatsApp+Alerts;TypeScript+%2B+Playwright+Automation+Core" alt="Typing SVG"/>

<br/><br/>

<img src="https://img.shields.io/badge/STATUS-ACTIVE-10B981?style=for-the-badge&labelColor=1E1B4B"/>
<img src="https://img.shields.io/badge/PORTAL-SEAL-4F46E5?style=for-the-badge&labelColor=1E1B4B"/>
<img src="https://img.shields.io/badge/PLATFORM-WINDOWS%20%7C%20LINUX%20%7C%20MAC-0EA5E9?style=for-the-badge&logo=windows&logoColor=white&labelColor=1E1B4B"/>
<img src="https://img.shields.io/badge/STACK-TypeScript%20%2B%20Playwright-6366F1?style=for-the-badge&logo=typescript&logoColor=white&labelColor=1E1B4B"/>

<br/><br/>

<img src="https://img.shields.io/badge/RUNTIME-Node.js%2018+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=1E1B4B"/>
<img src="https://img.shields.io/badge/AUTOMATION-Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white&labelColor=1E1B4B"/>
<img src="https://img.shields.io/badge/ALERTS-Telegram%20%26%20WhatsApp-2AABEE?style=for-the-badge&logo=telegram&logoColor=white&labelColor=1E1B4B"/>
<img src="https://img.shields.io/badge/SECURITY-Local%20.env%20Vault-10B981?style=for-the-badge&labelColor=1E1B4B"/>

</div>

---

<div align="center">

## 🧭 What is SEAL Mexico Unified AutoBot?

</div>

**SEAL Mexico Unified AutoBot** (`Mexico-SEAL-Appointment-Bot`) is a dedicated automated visa appointment monitoring and booking engine built for **SEAL** in **Mexico** (targeting **Ireland & United Kingdom**).

It manages the complete appointment lifecycle — session persistence, center and visa category targeting, anti-ban jittered slot polling, MFA/OTP verification handling, and real-time notifications — with **human-in-the-loop** confirmation before final booking submission.

> 📡 Instant alerts via **Telegram** and **WhatsApp** the exact second a new appointment slot opens — zero manual refreshing, zero missed slots.

---

<br/>

## ⚡ Core Features

<div align="center">

| | Feature | Description |
|:---:|---|---|
| ⚡ | **Auto-Monitor & Booking** | Polls **SEAL** (**Mexico**) 24/7 with configurable intervals and instant slot locking. |
| 🌍 | **Destination & Center Routing** | Pre-configured routing for **Ireland & United Kingdom** across 2 supported center(s). |
| 🔐 | **Verification Gate** | Interactive MFA / OTP and verification handling with user review before booking submission. |
| 🔁 | **Anti-Ban Jitter Polling** | Randomized polling intervals (30–60s default) with exponential backoff to avoid rate limits. |
| 💾 | **Session Persistence** | Caches browser context and cookies to minimize repeated logins and session drops. |
| 🔔 | **Dual Real-Time Alerts** | Instant **Telegram** & **WhatsApp** notifications on slot detection and booking status. |
| 📸 | **Audit Logs & Receipts** | Captures confirmation screenshots and timestamped logs for every reservation attempt. |
| 🔒 | **Local `.env` Security** | All credentials, target preferences, and alert tokens stay local inside untracked `.env`. |

</div>

<br/>

---

## 🗺️ How It Works

```mermaid
flowchart LR
    A([🚀 Launch Bot]) --> B[Load .env & Route Config]
    B --> C{Session Valid?}
    C -->|Yes| E[Select Center & Visa Category]
    C -->|No| D[Authenticate on SEAL]
    D --> E
    E --> F[🔄 Jittered Slot Polling Loop]
    F -->|No Slot| F
    F -->|Slot Found!| G[Lock Slot & Verify]
    G --> H[User Review Gate]
    H -->|Confirmed| I([✅ Appointment Booked])
    I --> J((📨 Telegram Alert))
    I --> K((📱 WhatsApp Alert))
```

<br/>

```mermaid
stateDiagram-v2
    [*] --> INITIALIZING : Load Mexico Config
    INITIALIZING --> AUTHENTICATING : Portal Login
    AUTHENTICATING --> MONITORING : Center & Category Ready
    MONITORING --> MONITORING : Jitter Polling (30-60s)
    MONITORING --> SLOT_FOUND : Open Slot Detected
    SLOT_FOUND --> VERIFYING : OTP / Review Gate
    VERIFYING --> BOOKED : Confirmed
    BOOKED --> [*]
```

<br/>

---

## 📍 Supported Destinations, Centers & Categories

### Unified Multi-Destination Routes (`Mexico`)

| Destination | Portal Login URL | Supported Centers | Visa Categories |
|---|---|---|---|
| **Ireland** | [www.sealinternacional.com](https://www.sealinternacional.com/irlanda) | Monterrey | English Language Programs (Summer, Annual, University) |
| **United Kingdom** | [www.sealinternacional.com](https://www.sealinternacional.com/reino-unido) | Monterrey · San Nicolas | Academic Summer · English + Culture · University Preparation |

<br/>

---

## 🏗️ Project Architecture

```
Mexico-SEAL-Appointment-Bot/
│
├── 📄 README.md                    ← Project documentation & setup guide
├── 📄 config.ts                    ← Portal URLs, centers & visa category routes
├── 📄 index.ts                     ← Main automation runner & lifecycle
├── 📄 package.json                 ← Node.js / TypeScript scripts & dependencies
├── 📄 tsconfig.json                ← TypeScript compiler configuration
├── 📄 .env.example                 ← Environment variable template
└── 📁 docs/assets/                 ← Custom SVG header & footer banners
    ├── header.svg
    └── footer.svg
```

<br/>

---

## 🖥️ Tech Stack

<div align="center">

<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
<img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white"/>
<img src="https://img.shields.io/badge/Chromium-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white"/>
<img src="https://img.shields.io/badge/dotenv-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black"/>
<img src="https://img.shields.io/badge/Telegram%20Bot%20API-2AABEE?style=for-the-badge&logo=telegram&logoColor=white"/>
<img src="https://img.shields.io/badge/WhatsApp%20Alerts-25D366?style=for-the-badge&logo=whatsapp&logoColor=white"/>

</div>

<br/>

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18.0.0+ & **npm**
- Valid **SEAL** account credentials

### 2. Installation

```bash
cd "Mexico-SEAL-Appointment-Bot"
npm install
npx playwright install chromium
copy .env.example .env
```

### 3. Configuration (`.env`)

```env
# Target Destination (ireland | uk)
TARGET_DESTINATION=ireland
USER_EMAIL=your_email@example.com
USER_PASSWORD=your_secure_password
PREFERRED_CENTER=Monterrey
VISA_CATEGORY=English Language Programs (Summer, Annual, University)
POLL_INTERVAL_MIN=30
POLL_INTERVAL_MAX=60
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
WHATSAPP_PHONE=+201200655872
```

### 4. Run the Bot

```bash
# Development mode
npm run dev

# Production build & start
npm run build
npm start
```

<br/>

---

## 🛡️ Safety & Security

> [!IMPORTANT]
> Credentials, session cookies, and alert tokens remain strictly local inside untracked `.env` files. Critical reservation steps use human-in-the-loop review checkpoints.

| Policy | Implementation |
|---|---|
| **Local Credentials** | Stored exclusively in `.env` (excluded via `.gitignore`) |
| **Rate-Limit Respect** | Randomized jitter intervals prevent portal throttling |
| **Human Checkpoint** | Final confirmation before locking irreversible bookings |

<br/>

---

## 📬 Contact & Support

<div align="center">

**Questions, custom setups, or priority integrations? Connect directly:**

<br/>

<a href="https://wa.me/201200655872" target="_blank">
  <img src="https://img.shields.io/badge/WhatsApp-Chat%20Now-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&labelColor=075E54"/>
</a>
&nbsp;&nbsp;
<a href="https://t.me/iqrouter" target="_blank">
  <img src="https://img.shields.io/badge/Telegram-@iqrouter-2AABEE?style=for-the-badge&logo=telegram&logoColor=white&labelColor=1A1F36"/>
</a>

<br/><br/>

<sub>Response time: typically within a few hours · 24/7 dedicated support</sub>

</div>

<br/>

---

<div align="center">

<img src="./docs/assets/footer.svg" alt="SEAL Mexico Unified AutoBot Footer" width="100%"/>

<sub>Built with ⚙️ precision automation and clean architecture by <strong>SoftwaresHug</strong>.</sub>

</div>
