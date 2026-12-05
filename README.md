<!-- SPACEFORM README — Premium Institutional Template -->
<!-- Replace placeholder URLs with your actual repository links -->

<div align="center">

<!-- LOGO PLACEHOLDER: Upload your brand-mark.svg to /assets and reference it here -->
<img src="assets/brand-mark.svg" alt="SPACEFORM Apex Mark" width="72" height="72" />

# SPACEFORM

### Engineering Beyond Orbit.

**Architectures for the next frontier. Built for deep time.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-DFC099?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Status: Active Development](https://img.shields.io/badge/Status-Active_Development-DFC099?style=for-the-badge)](https://github.com/nikola36900-debug/Spaceform-website)

**A monolithic digital experience for a next-generation space infrastructure program.**  
Orbital habitats. Cislunar propulsion. Lunar power relays.

[Explore Missions](#-active-programs) · [Systems Architecture](#-engineering-pillars) · [Deploy Locally](#-quick-start) · [Report an Issue](https://github.com/nikola36900-debug/Spaceform-website/issues)

</div>

---

## 📡 Overview

**SPACEFORM** is the public-facing mission control surface for a fictional—yet rigorously engineered—space program. It is not a generic "space startup" landing page. It is a **dossier-style interface** designed to communicate the weight, precision, and permanence of orbital infrastructure.

The site presents three flagship programs:

| Program | Code | Regime | Status |
| :--- | :--- | :--- | :--- |
| **Aurelia-01** | `SF-HAB // 01` | LEO · 420 km | Q3 2027 Launch |
| **Helios-V** | `SF-PRP // 02` | Cislunar · ISP 410s | Flight Qualified |
| **Selena Gate** | `SF-LUN // 03` | Shackleton Rim | 2028 Deployment |

> *"We are not launching payloads. We are installing permanence."*

---

## ✦ Engineering Pillars

The interface is built around four interactive pillars that reflect the program's technical doctrine.

### 01 — Autonomous Orbital Assembly
LiDAR and neuromorphic vision arrays align 12-ton titanium-composite truss segments within **1.5 mm tolerance** without EVA intervention.  
`DOCKING TOLERANCE: 1.5 MM · TRL-8 VERIFIED`

### 02 — Zero-Boiloff Cryo Propulsion
Closed-cycle pulse-tube cryocoolers hold liquid methane and oxygen stable for **180+ days**, enabling multi-leg cislunar staging.  
`CRYO HOLD: 180+ DAYS · VACUUM ISP: 410S`

### 03 — Sintered Regolith Shielding
Lunar surface structures are built from **sintered basalt** over precision titanium frames, eliminating the need to lift heavy shielding from Earth.  
`SHIELDING: IN-SITU RESOURCE UTILIZATION`

### 04 — Deep-Space Optical Relay
The Selena Gate monolith beams **120 Gbps** continuous optical communications into shadowed lunar craters.  
`OPTICAL LINK: 120 GBPS · POWER: 400 kW CONTINUOUS`

---

## 🛠️ Tech Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Markup** | Semantic HTML5 | Accessible, crawlable, fast. |
| **Styling** | Vanilla CSS3 (Custom Properties) | Zero build step. Full control over the design token system. |
| **Interaction** | Vanilla JavaScript (ES6+) | No framework overhead. The interface is a **document**, not an app. |
| **Fonts** | Space Grotesk · Inter · JetBrains Mono | Self-hosted via `@font-face` or Google Fonts. |
| **Runtime Config** | `config.js` (Window global) | Drop-in configuration without a build pipeline. |
| **Auth** | Google Identity Services (Optional) | Verifies crew manifest. Can be disabled. |
| **Email** | Formspree / Custom SMTP endpoint | Dispatches payload inquiries to `recipientEmail`. |

> **Design Philosophy:** This project intentionally avoids frameworks. It is a **monolithic static site** that can be served from a single bucket, a Raspberry Pi, or a GitHub Pages branch. The only dependency is a browser.

---

## 🚀 Quick Start

### Prerequisites
- A modern browser (Chrome 90+, Firefox 90+, Safari 15+).
- A local static server (recommended for CORS-sensitive features like Google Sign-In).
- *Optional:* Python 3 or Node.js for the local server.

### 1. Clone the Repository
```bash
git clone https://github.com/nikola36900-debug/Spaceform-website.git
cd Spaceform-website
