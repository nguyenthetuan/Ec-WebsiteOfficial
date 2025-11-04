"use client";

import { useState } from "react";

type RateTableProps = {
  onSelectRate?: (service: string, price: number, weight: string) => void;
};

export default function RateTable({ onSelectRate }: RateTableProps) {
  const [selectedCountry, setSelectedCountry] = useState("United States");
  const [zip, setZip] = useState("");
  const [selectedRate, setSelectedRate] = useState<{
    service: string;
    price: number;
    weight: string;
  } | null>(null);

  const rateData = [
    {
      weight: "0.5-1.0",
      ems: 28.0,
      air: 24.0,
      surface: 17.0,
    },
    {
      weight: "1.0-1.5",
      ems: 35.0,
      air: 30.0,
      surface: 22.0,
    },
    {
      weight: "1.5-2.0",
      ems: 42.0,
      air: 36.0,
      surface: 27.0,
    },
    {
      weight: "2.0-2.5",
      ems: 49.0,
      air: 42.0,
      surface: 32.0,
    },
  ];

  const handleSelectRate = (service: string, price: number, weight: string) => {
    setSelectedRate({ service, price, weight });
    if (onSelectRate) {
      onSelectRate(service, price, weight);
    }
  };

  const cheapest = rateData.reduce((min, row) => {
    return row.surface < min.price ? { price: row.surface, service: "SURFACE" } : min;
  }, { price: Infinity, service: "" });

  return (
    <div className="p-6">
      <div className="space-y-4">
        {/* Country + ZIP selector */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <select
            className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="United States">United States</option>
            <option value="Japan">Japan</option>
            <option value="Australia">Australia</option>
          </select>
          <input
            className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
            placeholder="ZIP/Postal code"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
          />
        </div>

        {/* Rate Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-4 py-3 text-left font-bold">Weight (kg)</th>
                <th className="px-4 py-3 text-center font-bold">EMS (USD)</th>
                <th className="px-4 py-3 text-center font-bold">Air (USD)</th>
                <th className="px-4 py-3 text-center font-bold">Surface (USD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rateData.map((row, idx) => {
                const isHighlighted = idx === 0;
                return (
                  <tr
                    key={row.weight}
                    className={isHighlighted ? "bg-cyan-500/20" : ""}
                  >
                    <td className="px-4 py-3 font-medium">{row.weight}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleSelectRate("EMS", row.ems, row.weight)}
                        className={`w-full py-2 px-3 rounded font-bold transition-all ${
                          selectedRate?.service === "EMS" && selectedRate?.weight === row.weight
                            ? "bg-cyan-500 text-black"
                            : "hover:bg-white/10 text-white"
                        }`}
                      >
                        ${row.ems.toFixed(2)}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleSelectRate("Air", row.air, row.weight)}
                        className={`w-full py-2 px-3 rounded font-bold transition-all ${
                          selectedRate?.service === "Air" && selectedRate?.weight === row.weight
                            ? "bg-cyan-500 text-black"
                            : "hover:bg-white/10 text-white"
                        }`}
                      >
                        ${row.air.toFixed(2)}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleSelectRate("Surface", row.surface, row.weight)}
                        className={`w-full py-2 px-3 rounded font-bold transition-all ${
                          selectedRate?.service === "Surface" && selectedRate?.weight === row.weight
                            ? "bg-cyan-500 text-black"
                            : "hover:bg-white/10 text-white"
                        }`}
                      >
                        ${row.surface.toFixed(2)}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 pt-4 flex items-center justify-between">
          <div className="text-white/80">
            Cheapest → <span className="font-semibold text-cyan-400">{cheapest.service} ${cheapest.price.toFixed(2)}</span>
          </div>
          <button
            type="button"
            className="px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!selectedRate}
            onClick={() => {
              if (selectedRate && onSelectRate) {
                onSelectRate(selectedRate.service, selectedRate.price, selectedRate.weight);
              }
            }}
          >
            Select Service
          </button>
        </div>
      </div>
    </div>
  );
}

