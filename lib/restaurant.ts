// Central configuration for Barilotto — restaurant identity, contact info,
// brand tokens. Mirrors the architecture used in the Mokkos / Tuysqan builds.

export const restaurant = {
  name: "Barilotto",
  type: "Premium grill steakhouse & BBQ lounge",
  city: "Kokshetau",
  country: "Kazakhstan",
  address: "Абая 69, Кокшетау",
  addressKz: "Абай көшесі 69, Көкшетау",
  phone: "+7 778 145 67 95",
  phoneHref: "tel:+77781456795",
  instagram: "@barilotto__kokshetau",
  instagramUrl: "https://instagram.com/barilotto__kokshetau",
  whatsapp: "https://api.whatsapp.com/send/?phone=77781456795",
  hours: {
    open: "10:00",
    close: "24:00",
  },
  coordinates: {
    lat: 53.2839,
    lng: 69.3842,
  },
} as const;

export const brand = {
  colors: {
    primary: "#5B000A", // Deep Burgundy
    secondary: "#7A0D16", // Dark Red
    accent: "#D8B36A", // Gold
    background: "#0F0F0F",
    surface: "#171717",
    text: "#FFFFFF",
    muted: "#B8B8B8",
    glow: "#C11C18", // neon glow accent sampled from logo
  },
} as const;

export type Locale = "ru" | "kz";
