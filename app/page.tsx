"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GiTwoCoins } from "react-icons/gi";

import { useCryptoData } from "./hooks/useCryptoData";

import CryptoChart from "./components/CryptoChart/CryptoChart";
import Header from "./components/Header/Header";

export default function Page() {
  const [currency, setCurrency] = useState<"bitcoin" | "solana">("bitcoin");
  const { data: chartData, loading } = useCryptoData(currency);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          <GiTwoCoins className="text-5xl text-white" />
        </motion.div>
      </div>
    );
  }

  return (
    <main className="flex flex-col items-center justify-center w-full gap-6">
      <Header currency={currency} setCurrency={setCurrency} />
      <CryptoChart data={chartData} />
    </main>
  );
}
