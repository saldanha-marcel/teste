"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"

interface CurrencyInputProps {
  value?: number
  onChange?: (value: number) => void
  placeholder?: string
  className?: string
}

function formatCents(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

export function CurrencyInput({
  value,
  onChange,
  placeholder,
  className,
}: CurrencyInputProps) {
  const [cents, setCents] = useState(() => Math.round((value ?? 0) * 100))

  useEffect(() => {
    setCents(Math.round((value ?? 0) * 100))
  }, [value])

  return (
    <Input
      inputMode="numeric"
      value={cents === 0 ? "" : formatCents(cents)}
      placeholder={placeholder ?? "R$ 0,00"}
      className={className}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "")
        const newCents = digits ? parseInt(digits, 10) : 0
        setCents(newCents)
        onChange?.(newCents / 100)
      }}
    />
  )
}
