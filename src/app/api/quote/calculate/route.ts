import { NextRequest, NextResponse } from "next/server";
import type { QuoteRequest, QuoteResponse, VehicleType } from "@/types/quote";

const BASE_RATES: Record<VehicleType, number> = {
  auto: 500,
  rv: 800,
};

const CURRENT_YEAR = new Date().getFullYear();
const AGE_THRESHOLD_YEARS = 5;
const AGE_DISCOUNT_PERCENT = 0.1;
const VALUE_CHARGE_PERCENT = 0.005;

function validateBody(body: unknown): body is QuoteRequest {
  if (body === null || typeof body !== "object") return false;
  const o = body as Record<string, unknown>;
  if (o.vehicleType !== "auto" && o.vehicleType !== "rv") return false;
  if (typeof o.year !== "number" || !Number.isInteger(o.year)) return false;
  if (typeof o.value !== "number" || o.value < 0) return false;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (!validateBody(body)) {
      return NextResponse.json(
        {
          error: "Invalid request body",
          details:
            "vehicleType must be 'auto' or 'rv', year must be an integer, value must be a non-negative number",
        },
        { status: 400 }
      );
    }

    const { vehicleType, year, value } = body;

    if (year < 1900 || year > CURRENT_YEAR + 1) {
      return NextResponse.json(
        {
          error: "Validation error",
          details: `year must be between 1900 and ${CURRENT_YEAR + 1}`,
        },
        { status: 400 }
      );
    }

    const baseRate = BASE_RATES[vehicleType];
    const vehicleAge = CURRENT_YEAR - year;
    const isOlderThan5Years = vehicleAge > AGE_THRESHOLD_YEARS;
    const ageDiscount = isOlderThan5Years
      ? baseRate * AGE_DISCOUNT_PERCENT
      : 0;
    const valueCharge = value * VALUE_CHARGE_PERCENT;
    const premium = Math.round(
      (baseRate - ageDiscount + valueCharge) * 100
    ) / 100;

    const response: QuoteResponse = {
      premium,
      breakdown: {
        baseRate,
        ageDiscount,
        valueCharge: Math.round(valueCharge * 100) / 100,
      },
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON or server error" },
      { status: 400 }
    );
  }
}
