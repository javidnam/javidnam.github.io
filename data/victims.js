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
    totalVerified: 4,
    primarySource: "Iran Human Rights (IHRNGO) — iranhr.net",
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

    // ── VERIFIED ENTRIES — Source: Iran Human Rights (IHRNGO) ─

    {
      id:             "bahareh-shahmehri",
      name:           "Bahareh Shahmehri",
      nameFA:         "بهاره شاه‌مهری",
      age:            17,
      gender:         "female",
      city:           "Nishapur",
      cityFA:         "نیشابور",
      province:       "Razavi Khorasan",
      date:           "2026-01-09",
      year:           2026,
      status:         "killed",
      causeOfDeath:   "Sniper gunshot — single bullet entering from the back, striking beneath the left breast",
      causeOfDeathFA: "اصابت گلوله تک‌تیرانداز — گلوله از پشت وارد بدن شد و به زیر سینه سمت چپ اصابت کرد",
      description:    "Bahareh Shahmehri was a 17-year-old 12th-grade graphic design student (born 8 May 2008) who also worked as a beautician in Nishapur. On the evening of 9 January 2026, after security forces dispersed protesters with gunfire, she and her mother sheltered in a neighbour's house. When the shooting subsided and they attempted to return home, they encountered approximately 20 IRGC and Basij forces in anti-riot gear near Azadi Square. A sniper fired, striking Bahareh from behind. She was rushed to Hakim Hospital in Nishapur, where she was declared dead on arrival — one of over 300 wounded and killed that night. Her body was registered under the alias Zahra Oladi as number 287. She was buried at Shadmehrak village. Security forces later pressured the family to engrave 'Shahideh' on her gravestone and forbade terms like 'Javidnameh' or 'Daughter of Iran.'",
      descriptionFA:  "بهاره شاه‌مهری، دانش‌آموز ۱۷ ساله سال دوازدهم رشته گرافیک (متولد ۱۹ اردیبهشت ۱۳۸۷) بود که در کنار تحصیل به کار آرایشگری مشغول بود. شامگاه ۱۹ دی ۱۴۰۴ پس از متفرق شدن معترضان، با مادرش در خانه همسایه پناه گرفت. هنگام بازگشت، در محدوده میدان آزادی با حدود ۲۰ نیروی سپاه و بسیج مواجه شدند. تک‌تیراندازی از پشت به بهاره شلیک کرد. او را به بیمارستان حکیم نیشابور رساندند اما پیش از رسیدن جان باخته بود. پیکر او با نام مستعار زهرا اولادی به‌عنوان نفر ۲۸۷ ثبت شد. خانواده پس از فشارهای امنیتی، پیکر او را در روستای شادمهرک به خاک سپردند.",
      photo:          null,
      sources: [
        { title: "IHR — Victim Accounts: 17-Year-Old Student Bahareh Shahmehri Shot Dead by Sniper", url: "https://iranhr.net/en/articles/8631/" },
      ],
    },

    {
      id:             "shahabeddin-sameni",
      name:           "Shahabeddin Sameni",
      nameFA:         "شهاب‌الدین سامنی",
      age:            46,
      gender:         "male",
      city:           "Tehran",
      cityFA:         "تهران",
      province:       "Tehran",
      date:           "2026-01-08",
      year:           2026,
      status:         "killed",
      causeOfDeath:   "Single sniper bullet to the left eye fired with a high-precision rifle — instant death",
      causeOfDeathFA: "اصابت یک گلوله تک‌تیرانداز به چشم چپ با تفنگ تیراندازی دقیق — مرگ آنی",
      description:    "Shahabeddin Sameni (born 1979) was a 46-year-old protester and former world martial arts champion. He was shot at approximately 10:30 pm on 8 January 2026, at Haft Hoz Square in Tehran. A single sniper bullet struck his left eye, killing him instantly. His family located his body hours later in the patio of Al-Ghadir Hospital. He was buried on 9 January 2026 in Section 18 of a Tehran cemetery, in the same grave as his grandfather. The Foundation of Martyrs later repeatedly pressured the family to register him as a 'martyr' — the family firmly refused. Sameni had been a martial arts champion since childhood and won the 2001 Pancration (Mixed Martial Arts) World Championship in Brazil. He is survived by a teenage son, a 13-year-old daughter, and a younger brother.",
      descriptionFA:  "شهاب‌الدین سامنی (متولد ۱۳۵۸) از معترضان ۴۶ ساله‌ای بود که شامگاه ۱۸ دی ۱۴۰۴ حدود ساعت ۲۲:۳۰ در میدان هفت‌حوض تهران با اصابت یک گلوله تک‌تیرانداز به چشم چپ کشته شد. گلوله با تفنگ تیراندازی دقیق شلیک شده بود و مرگ آنی بود. خانواده ساعت‌ها بعد پیکر او را در حیاط بیمارستان الغدیر یافتند. روز جمعه ۱۹ دی ۱۴۰۴ در قطعه ۱۸ قبرستان در کنار قبر پدربزرگش به خاک سپرده شد. بنیاد شهید بارها با خانواده تماس گرفت تا او را به‌عنوان «شهید» ثبت کنند اما خانواده قاطعانه رد کرد. سامنی قهرمان جهان مسابقات پانکراتیون ۲۰۰۱ در برزیل بود.",
      photo:          null,
      sources: [
        { title: "IHR — Victim Accounts: Shahabeddin Sameni Killed by Sniper Shot to the Eye; Family Under Threat", url: "https://iranhr.net/en/articles/8620/" },
      ],
    },

    {
      id:             "mohammad-rahmati",
      name:           "Mohammad Rahmati",
      nameFA:         "محمد رحمتی",
      age:            28,
      gender:         "male",
      city:           "Tehran",
      cityFA:         "تهران",
      province:       "Tehran",
      date:           "2026-01-08",
      year:           2026,
      status:         "killed",
      causeOfDeath:   "Multiple gunshot wounds to the abdomen (at least 3–4 bullets including live rounds), fired directly by security forces",
      causeOfDeathFA: "اصابت چند گلوله به شکم (حداقل ۳–۴ گلوله شامل گلوله جنگی) با شلیک مستقیم نیروهای امنیتی",
      description:    "Mohammad Rahmati (born 1997) was a 28-year-old unmarried man who lived with his elderly father in Tehran's Heravi neighbourhood. On the evening of 8 January 2026, he left home to join protests and was shot near his residence. At least three or four bullets struck his abdomen. His father transferred him to Labafinejad Hospital, where he died. The body was then secretly moved to the Kahrizak facility without the family's knowledge. After three days of searching and witnessing thousands of unidentified bodies at Kahrizak, the family identified Mohammad by a code number. To receive the body, they were forced under duress to sign a statement falsely declaring that 'terrorists' had killed him, and to promise not to speak to media. Mohammad had previously intervened when women were harassed by the morality police.",
      descriptionFA:  "محمد رحمتی (متولد ۱۳۷۶)، مرد مجرد ۲۸ ساله‌ای بود که با پدر سالخورده‌اش در محله هروی تهران زندگی می‌کرد. شامگاه ۱۸ دی ۱۴۰۴ در نزدیکی محل سکونتش با شلیک مستقیم نیروهای امنیتی حداقل ۳–۴ گلوله به شکمش اصابت کرد. پدرش او را به بیمارستان لبافی‌نژاد رساند اما محمد جان باخت. پیکر بدون اطلاع خانواده به کهریزک منتقل شد. پس از سه روز جستجو و مشاهده هزاران پیکر ناشناس، پیکر محمد با یک کد شناسایی شد. خانواده برای تحویل پیکر مجبور شد تعهدنامه‌ای مبنی بر مسئولیت «تروریست‌ها» امضا کند.",
      photo:          null,
      sources: [
        { title: "IHR — Victim Accounts: Mohammad Rahmati's Family Pressured to Declare \"Terrorists\" Responsible", url: "https://iranhr.net/en/articles/8622/" },
      ],
    },

    {
      id:             "mohammad-ranjbar-hosseinabadi",
      name:           "Mohammad Ranjbar Hosseinabadi",
      nameFA:         "محمد رنجبر حسین‌آبادی",
      age:            31,
      gender:         "male",
      city:           "Arak",
      cityFA:         "اراک",
      province:       "Markazi",
      date:           "2026-01-09",
      year:           2026,
      status:         "killed",
      causeOfDeath:   "Three gunshot wounds to the chest and abdomen, fired by security forces",
      causeOfDeathFA: "سه گلوله به قفسه سینه و شکم، شلیک‌شده توسط نیروهای امنیتی",
      description:    "Mohammad Ranjbar Hosseinabadi, 31, was a married father of a three-year-old son who owned an auto parts shop in Arak. On the evening of 9 January 2026, he joined protesters at Shoora Square (Bagh-e Melli). Security forces opened fire and he was shot three times in the chest and abdomen. The intensity of gunfire prevented bystanders from reaching him; forces removed his body. Four days later, the family was contacted by the Legal Medicine Organisation. To receive the body they were required to sign a form falsely identifying Mohammad as a Basiji member, and to pay 600 million tomans (approx. US$4,000). The family refused the false declaration but paid under duress. He was buried at 4:30 am in darkness at Arak cemetery, in the presence of only 13 security force members and three family members (his father, mother, and wife). The family was threatened with property confiscation and arrest if they spoke publicly.",
      descriptionFA:  "محمد رنجبر حسین‌آبادی، ۳۱ ساله، مرد متاهل و پدر یک پسر سه‌ساله بود که در اراک صاحب مغازه لوازم یدکی بود. شامگاه ۱۹ دی ۱۴۰۴ در تجمع معترضان در میدان شورا (باغ ملی) اراک با سه گلوله به قفسه سینه و شکم کشته شد. چهار روز بعد خانواده اطلاع یافت. برای تحویل پیکر مجبور شدند فرمی مبنی بر بسیجی بودن او امضا کنند و ۶۰۰ میلیون تومان بپردازند. خاکسپاری ساعت ۴:۳۰ بامداد در تاریکی در قبرستان اراک در حضور ۱۳ نیروی امنیتی و سه عضو خانواده انجام شد. خانواده تهدید شد در صورت صحبت علنی، اموال مصادره و همه بازداشت خواهند شد.",
      photo:          null,
      sources: [
        { title: "IHR — Nighttime Burial of Mohammad Ranjbar Hosseinabadi in Arak Under Security Forces' Watch", url: "https://iranhr.net/en/articles/8627/" },
      ],
    },

    // ── Add more entries above this line ─────────────────────
  ],
};
