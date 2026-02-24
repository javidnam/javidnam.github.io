// ============================================================
// Iran Protest Victims Documentation Project
// data/victims.js — Victim records database
//
// HOW TO ADD A NEW ENTRY:
//   1. Copy the template below (the object inside the array)
//   2. Fill in all fields you have information for
//   3. Set "id" to a unique slug (e.g., "firstname-lastname")
//   4. Set "photo" to a path like "images/firstname-lastname.jpg" or null
//   5. Add at least one source with a verifiable URL
//   6. Update meta.lastUpdated to today's date
//
// REQUIRED: id, name, status, date
// OPTIONAL (but important): nameFA, age, city, photo, sources, description
// ============================================================

const VICTIMS_DATA = {

  meta: {
    lastUpdated: "2026-02-24",
    description: "Documentation of individuals killed and injured during protests in Iran — January 2026",
  },

  // ──────────────────────────────────────────────────────────
  // VICTIM RECORDS — Add new entries below this line
  // ──────────────────────────────────────────────────────────
  victims: [

    // ── TEMPLATE (copy this block to add a new person) ──────
    // {
    //   id:              "firstname-lastname",       // Unique ID, no spaces
    //   name:            "Full Name",                // English name
    //   nameFA:          "نام کامل",                 // Persian (Farsi) name
    //   age:             0,                          // Age at time of incident (null if unknown)
    //   gender:          "male",                     // "male", "female", or null
    //   city:            "City",                     // City in English
    //   cityFA:          "شهر",                      // City in Persian
    //   province:        "Province",                 // Province/state
    //   date:            "2026-01-00",               // Date in YYYY-MM-DD format
    //   year:            2026,                       // Year (integer)
    //   status:          "killed",                   // "killed" or "injured"
    //   causeOfDeath:    "Shot by security forces",  // English
    //   causeOfDeathFA:  "شلیک نیروهای امنیتی",      // Persian
    //   description:     "...",                      // English biography/context
    //   descriptionFA:   "...",                      // Persian biography/context
    //   photo:           null,                       // "images/filename.jpg" or null
    //   sources: [
    //     { title: "Source Name", url: "https://..." },
    //   ],
    // },
    // ── END TEMPLATE ─────────────────────────────────────────

    // ── SAMPLE ENTRY — Replace with real verified data ───────
    {
      id:             "sample-001",
      name:           "Sample Person (Replace This)",
      nameFA:         "نمونه — این را جایگزین کنید",
      age:            null,
      gender:         null,
      city:           "Unknown",
      cityFA:         "نامشخص",
      province:       "Unknown",
      date:           "2026-01-01",
      year:           2026,
      status:         "killed",
      causeOfDeath:   "This is a placeholder entry. Please replace with real verified data.",
      causeOfDeathFA: "این یک ورودی نمونه است. لطفاً با داده‌های تأییدشده واقعی جایگزین کنید.",
      description:    "This entry is a placeholder to demonstrate the data structure. Replace it with a real documented case, including biographical information, the circumstances of the incident, and verified sources.",
      descriptionFA:  "این ورودی یک نمونه است تا ساختار داده را نشان دهد. آن را با یک پرونده واقعی مستند جایگزین کنید، از جمله اطلاعات زندگی‌نامه‌ای، شرایط حادثه و منابع تأییدشده.",
      photo:          null,
      sources: [
        { title: "Add a real source here", url: "https://example.com" },
      ],
    },

    // ── Add more entries above this line ─────────────────────
  ],
};
