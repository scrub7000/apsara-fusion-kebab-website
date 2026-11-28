/* =====================================================================
   SITE DATA — the ONE place to update business details.
   ---------------------------------------------------------------------
   Unofficial concept for Apsara Fusion Kebab House (Phnom Penh).
   Every value below was either seen on the restaurant's own public
   profiles (Facebook, Instagram, TikTok, Foodpanda) in November 2026,
   or is left as `null` = "owner to confirm". A `null` value renders as
   a clearly marked placeholder on the page — never as an invented fact.

   The 27 Nov 2026 Facebook post announces a "BIG UPGRADE". If the
   address or hours change, edit ONLY this file.
   ===================================================================== */

window.SITE_DATA = {
  name: "Apsara Fusion Kebab House",

  /* Khmer name exactly as it appears in the restaurant's existing logo. */
  nameKm: "អប្សរា ហ្វូហ្សិន",

  phone: {
    display: "093 660 401",      /* as written on Facebook */
    intl: "+85593660401"         /* used for tel: links */
  },

  email: "apsarafusionkebab@gmail.com",

  address: {
    /* From the restaurant's own Facebook / Instagram / TikTok bios. */
    street: "Street 135, between St 456 & St 454",
    area: "Toul Tompoung I, Phnom Penh",
    /* Listings disagree ("9e0", "No 63"). Leave null until confirmed. */
    houseNumber: null,
    /* Google Maps link from the restaurant's TikTok bio. */
    mapUrl: "https://maps.app.goo.gl/vvmVjp2qJizt3WoM6",
    /* Optional Google Maps embed URL — add once the location is confirmed. */
    mapEmbedUrl: null
  },

  /* Opening hours — OWNER TO CONFIRM.
     Format when known:
       hours: [
         { days: "Monday – Thursday", open: "09:00", close: "23:30" },
         { days: "Friday",            open: "…",     close: "…" }
       ]
     Leave as null to show the "awaiting confirmation" placeholder. */
  hours: null,

  /* Optional short notice shown above the Visit details,
     e.g. "We've moved! Find us at …". null = hidden. */
  notice: null,

  ordering: {
    foodpanda: "https://www.foodpanda.com.kh/en/restaurant/w1hg/apsara-fusion-kebab-house-ttp-i",
    foodpandaReviews: "https://www.foodpanda.com.kh/en/restaurant/w1hg/apsara-fusion-kebab-house-ttp-i/reviews"
  },

  social: {
    facebook: "https://www.facebook.com/p/Apsara-Fusion-Kebab-House-61575988597688/",
    instagram: "https://www.instagram.com/apsara_fusion/",
    tiktok: "https://www.tiktok.com/@apsara.fusion.keb"
  },

  /* Public ratings as seen on 28 Nov 2026. Update the numbers and the
     "asOf" date together. */
  ratings: [
    {
      source: "Google",
      score: "4.6",
      outOf: "5",
      count: "79 reviews",
      asOf: "Nov 2026",
      url: "https://maps.app.goo.gl/vvmVjp2qJizt3WoM6",
      linkLabel: "Read on Google Maps"
    },
    {
      source: "foodpanda",
      score: "5",
      outOf: "5",
      count: "1000+ ratings",
      asOf: "Nov 2026",
      url: "https://www.foodpanda.com.kh/en/restaurant/w1hg/apsara-fusion-kebab-house-ttp-i/reviews",
      linkLabel: "Read on foodpanda"
    }
  ],

  /* In-store prices — OWNER TO CONFIRM.
     Keys match data-price-id attributes in index.html.
     Example: "chicken-single": "$3.00"
     Any key left out shows "Price TBC". */
  prices: {
    /* Kebabs */
    "chicken-single": null, "chicken-double": null, "chicken-triple": null,
    "beef-single": null,    "beef-double": null,    "beef-triple": null,
    "special-single": null, "special-double": null, "special-triple": null,
    "combo-upgrade": null,
    /* Plates & pita */
    "chicken-plate": null, "beef-plate": null,
    "chicken-pita": null,  "chicken-pita-set": null,
    "beef-pita": null,     "beef-pita-set": null,
    /* Sides & sauces */
    "fries": null, "garlic-sauce": null, "spicy-sauce": null,
    /* Drinks */
    "water": null, "ayran": null, "coca-cola": null, "fanta": null
  }
};
