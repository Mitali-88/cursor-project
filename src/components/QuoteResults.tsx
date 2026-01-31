"use client";

import { useState, useEffect } from "react";
import type { QuoteResponse, PaymentPlan } from "@/types/quote";

interface QuoteResultsProps {
  quote: QuoteResponse;
}

export default function QuoteResults({ quote }: QuoteResultsProps) {
  const [plans, setPlans] = useState<PaymentPlan[]>([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [plansError, setPlansError] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setPlansLoading(true);
    setPlansError(null);
    fetch("/api/quote/plans")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load plans");
        return res.json();
      })
      .then((data: PaymentPlan[]) => {
        if (!cancelled) {
          setPlans(data);
          if (data.length > 0 && !selectedPlanId) {
            setSelectedPlanId(data[0].id);
          }
        }
      })
      .catch(() => {
        if (!cancelled) setPlansError("Could not load payment plans.");
      })
      .finally(() => {
        if (!cancelled) setPlansLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedPlan = plans.find((p) => p.id === selectedPlanId);
  const finalAmount =
    selectedPlan != null
      ? Math.round(quote.premium * selectedPlan.multiplier * 100) / 100
      : quote.premium;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">
        Quote results
      </h2>

      <div className="mb-4">
        <p className="text-2xl font-bold text-gray-900">
          Premium: ${quote.premium.toFixed(2)}
        </p>
      </div>

      <div className="mb-4 rounded-md bg-gray-50 p-3">
        <p className="mb-2 text-sm font-medium text-gray-700">Breakdown</p>
        <ul className="space-y-1 text-sm text-gray-600">
          <li className="flex justify-between">
            <span>Base rate</span>
            <span>${quote.breakdown.baseRate.toFixed(2)}</span>
          </li>
          <li className="flex justify-between">
            <span>Age discount</span>
            <span>-${quote.breakdown.ageDiscount.toFixed(2)}</span>
          </li>
          <li className="flex justify-between">
            <span>Value charge (0.5%)</span>
            <span>${quote.breakdown.valueCharge.toFixed(2)}</span>
          </li>
        </ul>
      </div>

      <div className="mb-4">
        <p className="mb-2 text-sm font-medium text-gray-700">
          Payment plan
        </p>
        {plansLoading && (
          <p className="text-sm text-gray-500">Loading plans…</p>
        )}
        {plansError && (
          <p className="text-sm text-red-600" role="alert">
            {plansError}
          </p>
        )}
        {!plansLoading && !plansError && plans.length > 0 && (
          <div className="space-y-2">
            {plans.map((plan) => (
              <label
                key={plan.id}
                className="flex cursor-pointer items-center gap-2 rounded border border-gray-200 p-2 hover:bg-gray-50"
              >
                <input
                  type="radio"
                  name="plan"
                  value={plan.id}
                  checked={selectedPlanId === plan.id}
                  onChange={() => setSelectedPlanId(plan.id)}
                  className="h-4 w-4 text-blue-600"
                />
                <span className="text-sm font-medium text-gray-800">
                  {plan.name}
                </span>
                <span className="text-sm text-gray-500">
                  ({plan.frequency}, {plan.multiplier}x)
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {selectedPlan != null && (
        <div className="rounded-md border border-blue-200 bg-blue-50 p-3">
          <p className="text-sm font-medium text-blue-900">
            Final amount ({selectedPlan.name}): ${finalAmount.toFixed(2)}
          </p>
        </div>
      )}
    </div>
  );
}
