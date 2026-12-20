/* Content data. Only facts with a cited source are marked verified.
   Image slots: put a file at the listed path and it appears automatically. */
window.LIBONA = {
  center: { lat: 8.3333, lng: 124.7433, note: "Approximate municipal centre (Wikipedia / Wikidata GPS value)" },
  barangays: [
    { name: "Capihan", pop: 2832 }, { name: "Crossing", pop: null }, { name: "Gango", pop: 6284 },
    { name: "Kiliog", pop: 2860 }, { name: "Kinawe", pop: null }, { name: "Laturan", pop: 3419 },
    { name: "Maambong", pop: null }, { name: "Nangka", pop: null }, { name: "Palabucan", pop: null },
    { name: "Poblacion", pop: 3887 }, { name: "Pongol", pop: 4195 }, { name: "San Jose", pop: null },
    { name: "Santa Fe", pop: 2371 }, { name: "Sil-ipon", pop: null }
  ],
  destinations: [
    { slug: "kinawe-blooming-farm", name: "Kinawe Blooming Farm", cat: "Farms & recreation", verified: true,
      img: "images/tourism/farms/kinawe-blooming-farm.webp", barangay: "Kinawe",
      short: "A sunflower and flower farm with a café, set along the Indahag–Libona road.",
      long: "Kinawe Blooming Farm is known for its sunflowers, and also grows Vietnam roses and organic vegetables. Visitors can eat at the Blooming Farm Café. Sources describe it as still developing, with cottages under construction, so facilities may have changed.",
      details: { "Barangay": "Kinawe", "Access": "Along the Indahag–Libona road; about a 30–40 minute drive from Cagayan de Oro City (per vismin.ph)", "Contact (as listed)": "kinawebloomingfarm@gmail.com", "Fees and hours": "Not verified. Confirm with the farm before visiting.", "Map": "Exact coordinates not yet verified, so no pin is placed." },
      src: ["https://vismin.ph/?p=3623", "vismin.ph"], query: "Kinawe Blooming Farm Libona Bukidnon" },
    { slug: "mount-kitanglad-range", name: "Mount Kitanglad Range", cat: "Mountains & viewpoints", verified: true,
      img: "images/tourism/mountains/kitanglad-range.webp", barangay: "Municipal boundary (shared)",
      short: "A 2,899 m mountain that rises over five Bukidnon localities, Libona among them.",
      long: "Mount Kitanglad soars 2,899 metres over Malaybalay City and the towns of Lantapan, Libona, Impasug-ong and Sumilao (PCIJ). It is a regional landmark rather than a Libona-only site; access is governed by protected-area and community rules, so any visit must be arranged through the proper offices.",
      details: { "Barangay": "Not specified in our sources", "Access": "Protected area. Arrangements through official offices are required; not yet verified here.", "Map": "Summit coordinates not placed on the map." },
      src: ["https://pcij.org/tag/bukidnon/", "PCIJ"], query: "Mount Kitanglad Bukidnon" }
  ],
  leads: [
    ["Mount Tampolong","Mountains & viewpoints"],["Mount Kilagas (Kiliog)","Mountains & viewpoints"],["Bonawan View Point (Kinawe)","Mountains & viewpoints"],
    ["Libona View Point","Mountains & viewpoints"],["Libona Tourism Hall (Kala-Kala)","Mountains & viewpoints"],
    ["Kawayanan Falls (Gango)","Waterfalls & nature"],["Bigaan Falls","Waterfalls & nature"],["Kibol-os Falls","Waterfalls & nature"],["Wapo Longka Waterfalls","Waterfalls & nature"],
    ["Libona Family Park","Farms & recreation"],["River Valley Bike Park","Farms & recreation"],["Thrill Playgrounds & Tipi Café","Farms & recreation"],["Hidden Creek Ranch","Farms & recreation"],["Vista West Café","Farms & recreation"]
  ],
  timeline: [
    { yr: "1956", t: "Effective date of regular-municipality status", ok: false, d: "Our project brief lists 1 July 1956 as the effective date in Executive Order No. 272. This is a research lead; the legal text must be checked against the Official Gazette before we state it as settled." },
    { yr: "1957", t: "Executive Order No. 272 (4 October 1957)", ok: true, d: "Dated 4 October 1957, the order declared Libona a regular municipality and, by that order, the 14th municipality of Bukidnon. Signing date and effective date are different things; see the note above." },
    { yr: "2020", t: "2020 Census of Population and Housing", ok: true, d: "Libona recorded 48,965 residents (PSA)." },
    { yr: "2024", t: "2024 Census of Population (POPCEN)", ok: true, d: "Libona recorded 51,555 residents. The PSA announced the official counts on 17 July 2025." },
    { yr: "2025", t: "Libona Pasalubong Center reported opened", ok: false, d: "Reported to have opened during the 68th Founding Anniversary. Not yet confirmed with a primary source. Note: 68 years from 1957 is 2025, but from 1956 would be 69, so the anniversary count itself needs checking." }
  ],
  gallery: [
    { f: "images/gallery/libona-01.webp", alt: "Libona landscape" }, { f: "images/gallery/libona-02.webp", alt: "Libona landscape" },
    { f: "images/gallery/libona-03.webp", alt: "Libona landscape" }, { f: "images/gallery/libona-04.webp", alt: "Libona landscape" },
    { f: "images/gallery/libona-05.webp", alt: "Libona landscape" }, { f: "images/gallery/libona-06.webp", alt: "Libona landscape" }
  ]
};
