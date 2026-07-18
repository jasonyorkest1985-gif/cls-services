// Single source of truth for the three CLS divisions.
// The public site, the dashboard, and the secretary bot all read from
// this file — change a phone number or add a service here and every
// surface picks it up. Do not duplicate this data elsewhere.

export const DIVISIONS = {
  hvac: {
    id: "hvac",
    name: "CLS HVAC",
    shortName: "HVAC",
    tagline: "Heating & Cooling",
    primary: true, // flagship — homepage leads with this
    phoneDisplay: "(682) 803-8346",
    phoneHref: "tel:+16828038346",
    services: ["Cooling", "Heating", "General Service"],
    serviceCallFee: "$85",
  },
  auto: {
    id: "auto",
    name: "CLS GARAGE",
    shortName: "Auto Body & Mechanic",
    tagline: "American Muscle & Restoration",
    primary: false,
    contactName: "Jamey Johnson",
    contactRole: "Manager, Body Shop & Restoration",
    phoneDisplay: "(817) 901-4909",
    phoneHref: "tel:+18179014909",
    services: [
      "Body Work",
      "Mechanical Repair",
      "Restoration",
      "Hot Rods & Motorcycles",
    ],
  },
  handyman: {
    id: "handyman",
    name: "CLS HANDYMAN",
    shortName: "Handyman & Remodeling",
    tagline: "Repairs & Remodels",
    primary: false,
    phoneDisplay: "(682) 803-8346",
    phoneHref: "tel:+16828038346",
    services: ["General Repairs", "Remodeling"],
  },
}

export const DIVISION_LIST = Object.values(DIVISIONS)

// Maps a service name back to its division — used by the booking form
// and (later) the secretary bot to route leads to the right dashboard
// section.
export function divisionForService(serviceName) {
  for (const div of DIVISION_LIST) {
    if (div.services.includes(serviceName)) return div.id
  }
  return "hvac"
}

export const COMPANY = {
  name: "CLS",
  fullName: "CLS Services",
  address: "14151 FM 730 North, Unit 100 · Azle, TX 76020",
  hours: "By Appointment Only",
  booking: "24/7 Online Booking",
}
