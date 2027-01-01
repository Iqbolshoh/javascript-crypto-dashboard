// Simulated market data: nothing here comes from a real exchange.
const UPDATE_MS = 2000;
const MOOD_THRESHOLD = 1; // % change of Bitcoin that flips the mood

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Each coin starts from an opening price and a random move of up to ±3 %,
// then follows a small random walk that is gently pulled back toward the open.
function createCoin(priceId, changeId, open, volatility) {
  return {
    priceEl: document.getElementById(priceId),
    changeEl: document.getElementById(changeId),
    open,
    volatility,
    price: open * (1 + (Math.random() * 2 - 1) * 0.03),
  };
}

const coins = {
  btc: createCoin("btc", "btc-change", 62500, 0.004),
  eth: createCoin("eth", "eth-change", 3150, 0.005),
};

const moodEl = document.getElementById("mood");

function step(coin) {
  const shock = (Math.random() * 2 - 1) * coin.volatility;
  const pullBack = ((coin.open - coin.price) / coin.open) * 0.05;
  coin.price *= 1 + shock + pullBack;
}

function changePercent(coin) {
  return ((coin.price - coin.open) / coin.open) * 100;
}

function render(coin) {
  const change = changePercent(coin);
  const sign = change > 0 ? "+" : "";
  coin.priceEl.textContent = usd.format(coin.price);
  coin.changeEl.textContent = `${sign}${change.toFixed(2)}% today`;
  coin.changeEl.className = change > 0 ? "up" : change < 0 ? "down" : "";
}

function renderMood() {
  const change = changePercent(coins.btc);
  let mood = "neutral";
  if (change > MOOD_THRESHOLD) mood = "bullish";
  else if (change < -MOOD_THRESHOLD) mood = "bearish";

  const labels = {
    bullish: "🔥 Bullish",
    neutral: "😐 Neutral",
    bearish: "⚠️ Bearish",
  };
  moodEl.textContent = labels[mood];
  moodEl.dataset.mood = mood;
}

function updateData(advance = true) {
  Object.values(coins).forEach((coin) => {
    if (advance) step(coin);
    render(coin);
  });
  renderMood();
}

updateData(false);
setInterval(updateData, UPDATE_MS);
