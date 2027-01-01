# 📊 javascript-crypto-dashboard

**Crypto Mood — JavaScript Crypto Dashboard**: a one-page crypto dashboard in plain HTML, CSS and JavaScript. It shows Bitcoin and Ethereum price cards with their change for the day, and a **Market Mood** card (🔥 Bullish, 😐 Neutral or ⚠️ Bearish) on a dark glassmorphism background. The prices move every 2 seconds.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![No build](https://img.shields.io/badge/build-none-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

![Crypto Mood Dashboard on a desktop](screenshots/01-desktop.webp)

> 🎲 **Simulated data.** The prices are a random walk generated in the browser (`Math.random()`); the app calls no API and needs no key. The page says so in a badge under the title. It is a UI demo, not market data.

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How It Works](#-how-it-works)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 💹 **Two price cards**: Bitcoin and Ethereum, formatted like `$62,976.69`.
- 📊 **Change for the day**: each card shows the percentage against its opening price, green when up and red when down.
- 🔁 **Auto refresh**: the prices take a small random step every 2 seconds, with no page reload.
- 📈 **Market Mood card**: Bitcoin up more than 1 % is 🔥 Bullish (green), down more than 1 % is ⚠️ Bearish (red), anything between is 😐 Neutral (yellow), with a pulsing dot in the same colour. All three states really occur.
- 🎲 **Honest label**: a "Simulated prices · updates every 2 s" badge under the title.
- 🪟 **Glassmorphism cards**: translucent background, `backdrop-filter` blur and an animated light line along the top edge.
- ✨ **Hover effect**: a card lifts and gets a green glow under the pointer.
- 🌌 **Glow background**: two blurred green and cyan spots on a dark radial gradient, fixed so they never widen the page.
- 📱 **Responsive**: three columns on wide screens, one column below 768 px, scrollable on short screens.
- ♿ **Accessible touches**: the mood is announced by screen readers (`aria-live`), animations stop with `prefers-reduced-motion`.
- ⚡ **No dependencies**: one HTML file, one stylesheet, one script. Nothing to install or build.

## 📸 Screenshots

### 🖥 Desktop

| 🏠 Dashboard | ✨ Card hover |
|---|---|
| ![Dashboard on a desktop](screenshots/01-desktop.webp) | ![Bitcoin card lifted on hover](screenshots/02-card-hover.webp) |

| 🔥 Bullish | 😐 Neutral | ⚠️ Bearish |
|---|---|---|
| ![Bullish mood](screenshots/03-bullish.webp) | ![Neutral mood](screenshots/04-neutral.webp) | ![Bearish mood](screenshots/05-bearish.webp) |

### 📟 Tablet and 📱 phone

| Tablet (820 px) | Phone (390 × 844) | Short phone (390 × 600, full page) | Phone landscape (844 × 390) |
|---|---|---|---|
| ![Dashboard on a tablet](screenshots/06-tablet.webp) | ![Dashboard on a phone](screenshots/07-mobile.webp) | ![Dashboard on a short phone screen](screenshots/08-mobile-short.webp) | ![Dashboard on a phone in landscape](screenshots/09-landscape.webp) |

Every shot is a fresh page load, so the numbers differ. The three mood shots were taken by reloading until that mood came up.

## 🕹 How It Works

1. Each coin gets an opening price (Bitcoin $62,500, Ethereum $3,150) and starts up to ±3 % away from it.
2. Every 2000 ms `updateData()` moves each price by a small random step (±0.4 % for Bitcoin, ±0.5 % for Ethereum) with a gentle pull back toward the open, so it wanders but never runs away.
3. The cards show the price with `Intl.NumberFormat` and the change against the open.
4. The mood follows Bitcoin's change: above +1 % Bullish, below −1 % Bearish, otherwise Neutral.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-crypto-dashboard.git
cd javascript-crypto-dashboard
```

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🗂 Structure

```text
javascript-crypto-dashboard/
├── index.html      # header + three cards (Bitcoin, Ethereum, Market Mood)
├── style.css       # dark theme, glow background, glass cards, animations, breakpoint
├── script.js       # random-walk prices, daily change and mood, refreshed every 2 s
├── screenshots/    # README images
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 HTML5
- 🎨 CSS3 (Grid, radial gradients, `backdrop-filter`, keyframe animations)
- ⚙️ JavaScript ES6 (DOM updates, `setInterval`, `Intl.NumberFormat`)
- 🔤 [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts

## 🤝 Contributing

Ideas and fixes are welcome:

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. 💾 Commit your changes and push the branch.
4. 🔁 Open a pull request.

Some ideas: real prices from a free keyless API, a price chart, more coins, a light theme.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
