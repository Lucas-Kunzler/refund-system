import React from "react";
import InputText from "./input-text";

interface InputCurrencyProps {
  value?: number; // valor em centavos
  onChange?: (value: number) => void;
  label?: string;
  error?: React.ReactNode;
}

export default function InputCurrency({
  value,
  onChange,
  label,
  error,
}: InputCurrencyProps) {
  const formattedValue =
    value === undefined
      ? ""
      : new Intl.NumberFormat("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const digits = event.target.value.replace(/\D/g, "");

    if (!digits) {
      onChange?.(0);
      return;
    }

    const value = Number(digits) / 100;

    onChange?.(value);
  }

  return (
    <InputText
      label={label}
      value={formattedValue}
      onChange={handleChange}
      inputMode="numeric"
      placeholder="0,00"
      error={error}
    />
  );
}
