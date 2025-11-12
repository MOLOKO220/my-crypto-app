export async function getBitcoinData() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1"
  );
  const data = await res.json();
  return data;
}

export async function getSolanaData() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=1"
  );
  const data = await res.json();
  return data;
}
