import { useState, useEffect } from "react";
import { getBitcoinData, getSolanaData } from "../fetches/cryptoApi";

type Currency = "bitcoin" | "solana";

interface ChartPoint {
  time: string;
  price: number;
}

export function useCryptoData(currency: Currency) {
  const [data, setData] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAndFormat() {
      setLoading(true);
      let rawData;
      if (currency === "bitcoin") rawData = await getBitcoinData();
      else rawData = await getSolanaData();

      //make formatted data, date and price
      const formatted = rawData.prices.map((p: [number, number]) => {
        const date = new Date(p[0]);
        const hours = date.getHours().toString().padStart(2, "0");
        const minutes = date.getMinutes().toString().padStart(2, "0");
        return { time: `${hours}:${minutes}`, price: Number(p[1].toFixed(2)) };
      });

      setData(formatted);
      //this timeout needs to be here to show the loading..))
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }

    fetchAndFormat();
  }, [currency]);

  return { data, loading };
}
