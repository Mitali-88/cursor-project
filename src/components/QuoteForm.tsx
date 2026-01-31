"use client";

import { useState, FormEvent } from "react";
import type { QuoteRequest, VehicleType } from "@/types/quote";
import type { QuoteResponse } from "@/types/quote";

interface QuoteFormProps {
  onQuoteReceived: (quote: QuoteResponse) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export default function QuoteForm({ onQuoteReceived }: QuoteFormProps) {
  const [vehicleType, setVehicleType] = useState<VehicleType>("auto");
  const [year, setYear] = useState<string>(String(CURRENT_YEAR));
  const [value, setValue] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(): boolean {
    const next: Record<string, string> = {};
    const yearNum = parseInt(year, 10);
    if (Number.isNaN(yearNum)) {
      next.year = "Year must be a number.";
    } else if (yearNum < 1900 || yearNum > CURRENT_YEAR + 1) {
      next.year = `Year must be between 1900 and ${CURRENT_YEAR + 1}.`;
    }
    const valueNum = parseFloat(value);
    if (value === "" || Number.isNaN(valueNum)) {
      next.value = "Value must be a number.";
    } else if (valueNum < 0) {
      next.value = "Value cannot be negative.";
    }
    setErrors(next);
    setSubmitError(null);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSubmitError(null);

    try {
      const body: QuoteRequest = {
        vehicleType,
        year: parseInt(year, 10),
        value: parseFloat(value),
      };
      const res = await fetch("/api/quote/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error ?? data.details ?? "Failed to get quote.");
        return;
      }
      onQuoteReceived(data as QuoteResponse);
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-semibold text-gray-800">
        Vehicle details
      </h2>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="vehicleType"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Vehicle type
          </label>
          <select
            id="vehicleType"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value as VehicleType)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            disabled={loading}
          >
            <option value="auto">Auto</option>
            <option value="rv">RV</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="year"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Year
          </label>
          <input
            id="year"
            type="number"
            min={1900}
            max={CURRENT_YEAR + 1}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
            disabled={loading}
          />
          {errors.year && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.year}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="value"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Value ($)
          </label>
          <input
            id="value"
            type="number"
            min={0}
            step="0.01"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 25000"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
            disabled={loading}
          />
          {errors.value && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.value}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
      >
        {loading ? "Calculating…" : "Get quote"}
      </button>
    </form>
  );
}
