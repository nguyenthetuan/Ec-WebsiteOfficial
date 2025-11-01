import React from "react";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  step = 1,
  disabled = false,
}: QuantitySelectorProps) {
  const clamp = (num: number) => Math.min(max, Math.max(min, num));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value.replace(/[^0-9]/g, ""); // only numbers
    if (inputValue === "") {
      onChange(min);
      return;
    }
    const num = clamp(Number(inputValue));
    onChange(num);
  };

  const decrement = () => {
    if (disabled) return;
    onChange(clamp(value - step));
  };

  const increment = () => {
    if (disabled) return;
    onChange(clamp(value + step));
  };

  return (
    <div className="flex items-center rounded-xl overflow-hidden border border-white/20 bg-white/10 backdrop-blur-sm">
      <button
        type="button"
        onClick={decrement}
        disabled={disabled || value <= min}
        className={`py-1 px-2 text-white text-lg font-bold transition-all hover:bg-white/20 active:scale-95 ${
          disabled || value <= min ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        –
      </button>

      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={`w-16 text-center text-white bg-transparent focus:outline-none focus-glow ring-0 font-semibold tracking-wide py-1 ${
          disabled ? "opacity-60 cursor-not-allowed" : ""
        }`}
      />

      <button
        type="button"
        onClick={increment}
        disabled={disabled || value >= max}
        className={`py-1 px-2 text-white text-lg font-bold transition-all hover:bg-white/20 active:scale-95 ${
          disabled || value >= max ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        +
      </button>
    </div>
  );
}
