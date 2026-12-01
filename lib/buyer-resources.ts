export const BUYER_RESOURCES = [
  {
    id: "floor-plans",
    title: "Floor Plans",
    action: "Get floor plans",
    preview: "plan",
    description:
      "Request Orchard Park townhome and detached floor plans to compare bedrooms, room dimensions, garage space and layout options as Caivan releases them.",
  },
  {
    id: "price-list",
    title: "Price List & Availability",
    action: "Request price list",
    preview: "document",
    description:
      "Ask for the Orchard Park price list and available lots. Compare prices by home type and check whether lot premiums, upgrades or incentives affect the total.",
  },
  {
    id: "site-plan",
    title: "Site Plan",
    action: "Get site plan",
    preview: "plan",
    description:
      "Request the Orchard Park site plan to check lot locations, street layout and how a specific homesite sits relative to the planned pond and trails.",
  },
  {
    id: "deposit-structure",
    title: "Deposit Structure",
    action: "Get deposit details",
    preview: "document",
    description:
      "Ask for the deposit schedule so you can budget for the amount due at signing and each payment milestone before closing.",
  },
  {
    id: "features-finishes",
    title: "Features & Finishes",
    action: "Get feature sheets",
    preview: "document",
    description:
      "Request Caivan’s specifications for the home type you’re considering. Check which kitchen, flooring and bathroom finishes are included and which are upgrades.",
  },
  {
    id: "brochure-incentives",
    title: "Brochure & Incentives",
    action: "Request brochure & offers",
    preview: "document",
    description:
      "Ask for the Orchard Park community brochure and any confirmed builder incentives, including eligibility, eligible homes and offer expiry dates.",
  },
] as const;

export type BuyerResource = (typeof BUYER_RESOURCES)[number];
