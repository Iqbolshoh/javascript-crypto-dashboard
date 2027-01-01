# 📊 javascript-crypto-dashboard

**Crypto Mood — JavaScript Crypto Dashboard**: a one-page crypto dashboard in plain HTML, CSS and JavaScript. It shows Bitcoin and Ethereum price cards and a **Market Mood** card (🔥 Bullish, 😐 Neutral or ⚠️ Bearish) on a dark glassmorphism background. The prices refresh every 2 seconds.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![No build](https://img.shields.io/badge/build-none-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

![Crypto Mood Dashboard on a desktop](screenshots/01-desktop.webp)

> 🎲 **Simulated data.** The prices are random numbers generated in the browser (`Math.random()`); the app calls no API and needs no key. It is a UI demo, not market data.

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

- 💹 **Two price cards**: Bitcoin and Ethereum, each with a daily change line.
- 🔁 **Auto refresh**: new simulated prices every 2 seconds, with no page reload.
- 📈 **Market Mood card**: the Bitcoin price picks 🔥 Bullish (green), 😐 Neutral (yellow) or ⚠️ Bearish (red), with a pulsing dot in the same colour.
- 🪟 **Glassmorphism cards**: translucent background, `backdrop-filter` blur and an animated light line along the top edge.
- ✨ **Hover effect**: a card lifts and gets a green glow under the pointer.
- 🌌 **Glow background**: two blurred green and cyan spots on a dark radial gradient.
- 📱 **Responsive**: three columns on wide screens, one column below 768 px.
- ⚡ **No dependencies**: one HTML file, one stylesheet, one script. Nothing to install or build.

## 📸 Screenshots

| 🖥 Desktop | ✨ Card hover |
|---|---|
| ![Dashboard on a desktop](screenshots/01-desktop.webp) | ![Bitcoin card lifted on hover](screenshots/02-card-hover.webp) |

| 📟 Tablet (820 px) | 📱 Mobile (390 px) |
|---|---|
| ![Dashboard on a tablet](screenshots/03-tablet.webp) | ![Dashboard on a phone](screenshots/04-mobile.webp) |

The numbers differ between shots because every load generates new random prices.

## 🕹 How It Works

1. On load, `script.js` calls `updateData()` once, then every 2000 ms with `setInterval`.
2. `updateData()` picks a Bitcoin price between $60,000 and $65,000 and an Ethereum price between $3,000 and $3,300, and writes them into the cards.
3. The mood depends on the Bitcoin price: above $62,000 is Bullish, below $58,000 is Bearish, anything else is Neutral.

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
├── script.js       # updateData(): simulated prices + mood, refreshed every 2 s
├── screenshots/    # README images
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 HTML5
- 🎨 CSS3 (Grid, radial gradients, `backdrop-filter`, keyframe animations)
- ⚙️ JavaScript ES6 (DOM updates, `setInterval`)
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

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me here:

<div align="center">
  <table>
    <tr>
      <td>
        <a href="https://iqbolshoh.uz" target="_blank">
          <img src="https://img.icons8.com/color/48/domain.png"
               height="40" width="40" alt="Website" title="Website" />
        </a>
      </td>
      <td>
        <a href="mailto:iilhomjonov777@gmail.com" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/gmail.svg"
               height="40" width="40" alt="Email" title="Email" />
        </a>
      </td>
      <td>
        <a href="https://github.com/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg"
               height="40" width="40" alt="GitHub" title="GitHub" />
        </a>
      </td>
      <td>
        <a href="https://linkedin.com/in/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/linkedin.svg"
               height="40" width="40" alt="LinkedIn" title="LinkedIn" />
        </a>
      </td>
      <td>
        <a href="https://t.me/+998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/telegram.svg"
               height="40" width="40" alt="Telegram" title="Telegram" />
        </a>
      </td>
      <td>
        <a href="https://wa.me/998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/whatsapp.svg"
               height="40" width="40" alt="WhatsApp" title="WhatsApp" />
        </a>
      </td>
      <td>
        <a href="https://instagram.com/iqbolshoh.dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
               height="40" width="40" alt="Instagram" title="Instagram" />
        </a>
      </td>
      <td>
        <a href="https://x.com/iqbolshoh_dev" target="_blank">
          <img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white"
               height="40" width="40" alt="X" title="X (Twitter)" />
        </a>
      </td>
      <td>
        <a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg"
               height="40" width="40" alt="YouTube" title="YouTube" />
        </a>
      </td>
    </tr>
  </table>
</div>
