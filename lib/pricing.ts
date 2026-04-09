import { Prisma } from "@prisma/client"

export type MemberTier = "Standard" | "Silver" | "Gold" | "Diamond";

const TIER_DISCOUNTS: Record<MemberTier, number> = {
  Standard: 1,      // 0% off
  Silver: 0.95,    // 5% off
  Gold: 0.9,       // 10% off
  Diamond: 0.85,   // 15% off
};

export function calculateFinalPrice(
  originalPrice: number | Prisma.Decimal,
  memberPrice: number | Prisma.Decimal,
  tier: string = "Standard",
  customizations: { type: string; price: number }[] = []
) {
  const basePrice = Number(memberPrice) > 0 ? Number(memberPrice) : Number(originalPrice);
  const discount = TIER_DISCOUNTS[tier as MemberTier] || 1;
  
  let finalPrice = basePrice * discount;

  // Add customization costs
  customizations.forEach((c) => {
    finalPrice += c.price;
  });

  return Number(finalPrice.toFixed(2));
}

// For use in both frontend and backend to stay consistent
export const ENGRAVING_BASE_PRICE = 50; 
export const CUSTOM_IMAGE_PRICE = 100;
