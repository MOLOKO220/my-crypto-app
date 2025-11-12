"use client";
import { FaBitcoin } from "react-icons/fa";
import { SiSolana } from "react-icons/si";
import { GiTwoCoins } from "react-icons/gi";

interface HeaderProps {
  currency: "bitcoin" | "solana";
  setCurrency: (value: "bitcoin" | "solana") => void;
}

export default function Header({ currency, setCurrency }: HeaderProps) {
  const buttons = [
    { id: "bitcoin", label: "Bitcoin", icon: <FaBitcoin /> },
    { id: "solana", label: "Solana", icon: <SiSolana /> },
  ] as const;

  return (
    <header className="w-[98vw] max-w-[1200px] flex items-center justify-between p-4">
      <div className="flex items-center gap-2 text-white text-2xl font-bold">
        My Crypto App
        <GiTwoCoins className="text-white text-3xl" />
      </div>

      <div className="flex gap-3 mt-[10px]">
        {buttons.map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => setCurrency(id)}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${
              currency === id
                ? "bg-green-700 text-white scale-105"
                : "text-gray-300 hover:text-white hover:bg-green-900"
            }`}
          >
            {label} {icon}
          </button>
        ))}
      </div>
    </header>
  );
}
