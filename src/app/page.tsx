"use client";

import { useState } from "react";
import QuoteForm from "@/components/QuoteForm";
import QuoteResults from "@/components/QuoteResults";
import type { QuoteResponse } from "@/types/quote";

export default function Home() {
  const [quote, setQuote] = useState<QuoteResponse | null>(null);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-8 text-2xl font-bold text-gray-900">
        Vehicle insurance quote
      </h1>
      <div className="grid gap-6 md:grid-cols-2">
        <QuoteForm onQuoteReceived={setQuote} />
        {quote ? (
          <QuoteResults quote={quote} />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
            <p>Submit the form to see your quote and payment options.</p>
          </div>
        )}
      </div>
    </main>
  );
}
