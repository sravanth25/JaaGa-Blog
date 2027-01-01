export interface BlogSEO {
  title: string;
  description: string;
  h1: string;
  keywords: string;
  schemaType: string;
  /** Short answer shown in a box at the top of the post. */
  quickAnswer?: string;
  /** Official government sources the post relies on. */
  sources?: { name: string; url: string }[];
}

export const blogSEOMap: Record<string, BlogSEO> = {
  "sethwar-khasra-pahani-sesala-pahani-telangana": {
    title: "Sethwar & Khasra Pahani 1954-55 Telangana: Year & Copy",
    description: "Sethwar ('A' Register), Khasra Pahani 1954-55 and Se-Sala Pahani explained: which year, what each proves and how to get a certified copy in Telangana.",
    h1: "Sethwar, Khasra Pahani (1954-55) and Se-Sala Pahani in Telangana: Year, Meaning and How to Get a Copy",
    keywords: "sethwar, sethwar pahani, sethwar pahani year, khasra pahani, khasra pahani 1954-55, sesala pahani, chesala pahani, old pahani telangana",
    schemaType: "Article",
    quickAnswer: "The Sethwar ('A' Register) is the settlement-time register of a Telangana village, listing each survey number's area, holder, land nature, soil and irrigation. The Khasra Pahani is the village pahani for 1954-55, and the Se-Sala (Chesala) Pahani covers 1956-57 to 1958-59. Sethwars come from the district Survey and Land Records office and old pahanis from the Tahsildar office; JaaGa can also get the Sethwar for a survey number.",
    sources: [
      { name: "Bhu Bharati, Government of Telangana", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "ptin-number-search-apply-telangana-andhra-pradesh": {
    title: "PTIN Number: Search & Apply in Telangana and AP (2026)",
    description: "Find your PTIN by door number or owner name in GHMC, Telangana towns and AP, apply for a new PTIN or VLTIN, and check it before buying property.",
    h1: "PTIN Number: How to Search and Apply in Telangana and Andhra Pradesh (2026)",
    keywords: "ptin number, ptin search, ghmc ptin search, how to get ptin number, new ptin apply online, vltin, assessment number property tax ap",
    schemaType: "HowTo",
    quickAnswer: "A PTIN (Property Tax Identification Number) is the property tax ID a municipal body gives a building; open plots get a VLTIN. Find it on an old tax receipt, or search by door number or owner name on the GHMC site, the CDMA Telangana portal or cdma.ap.gov.in. A new property gets a PTIN after self-assessment, inspection and payment of the first demand. In Hyderabad it is now needed to book a registration slot.",
    sources: [
      { name: "Greater Hyderabad Municipal Corporation", url: "https://www.ghmc.gov.in" },
      { name: "CDMA Telangana eMunicipal services", url: "https://emunicipal.telangana.gov.in" },
      { name: "CDMA Andhra Pradesh", url: "https://cdma.ap.gov.in" }
    ]
  },
  "fmb-sketch-ap-bhunaksha-download-survey-number": {
    title: "FMB Sketch AP & Bhunaksha AP: Download by Survey Number",
    description: "Download the FMB sketch, LP map or village map in Andhra Pradesh by survey or LP number on Meebhoomi and Bhunaksha AP. Steps, resurvey changes and checks.",
    h1: "FMB Sketch AP and Bhunaksha AP: Download the Land Map by Survey or LP Number (2026)",
    keywords: "fmb sketch ap, bhunaksha ap, ap fmb map download, fmb map ap with survey number, bhunaksha ap gov in fmb, lp map andhra pradesh, meebhoomi fmb",
    schemaType: "HowTo",
    quickAnswer: "The FMB (Field Measurement Book) sketch is the official survey drawing of a survey number in Andhra Pradesh. Get it on meebhoomi.ap.gov.in under LP Map / FMB / Village Map by selecting the district, mandal, village and survey number, or on Bhunaksha AP by clicking the plot and generating a Map Report. In resurveyed villages, search with the new LP (Land Parcel) number from the passbook. JaaGa can also fetch it for any survey number.",
    sources: [
      { name: "Meebhoomi, Government of Andhra Pradesh", url: "https://meebhoomi.ap.gov.in" },
      { name: "Bhunaksha Andhra Pradesh", url: "https://bhunaksha.ap.gov.in" }
    ]
  },
  "hidden-costs-buying-property-hyderabad": {
    title: "Hidden Costs of Buying a Flat in Hyderabad (2026 Checklist)",
    description: "Beyond the price: 7.5% registration charges, GST, parking, corpus fund, maintenance, brokerage and loan fees. See a ₹60 lakh example and plan your budget.",
    h1: "Hidden Costs of Buying a Property in Hyderabad: Full Checklist Beyond the Price (2026)",
    keywords: "hidden costs of buying property, extra charges when buying a flat, total cost of buying a flat in hyderabad, gst on under construction flat, corpus fund apartment, registration charges hyderabad",
    schemaType: "Article",
    quickAnswer: "On top of the price, plan for 7.5% registration charges (on the market value or price, whichever is higher), 5% GST on under-construction flats (1% for affordable housing, nil on ready flats), parking, clubhouse and location charges, a corpus fund and advance maintenance, brokerage, legal verification and home-loan fees. On a ₹60 lakh under-construction flat, registration and GST alone add about ₹7.5 lakh.",
    sources: [
      { name: "IGRS Telangana, Registration & Stamps Department", url: "https://registration.telangana.gov.in" },
      { name: "GST Council: FAQ on real estate sector", url: "https://www.gstcouncil.gov.in/sites/default/files/2024-02/faq_ii_real-estate-sector.pdf" },
      { name: "CBIC Circular 109/28/2019-GST (RWA maintenance)", url: "https://cbic-gst.gov.in/pdf/circular-cgst-109n.pdf" }
    ]
  },
  "sub-registrar-offices-hyderabad-sro-list": {
    title: "SRO Hyderabad: Sub-Registrar Office List & Areas Covered",
    description: "Find your Sub-Registrar office in Hyderabad. SRO list for Rangareddy, Medchal and Sangareddy with codes and the areas each covers, plus how to check yours.",
    h1: "Sub-Registrar Offices (SRO) in Hyderabad: Full List and How to Find Yours (2026)",
    keywords: "sro telangana, sub registrar office hyderabad, know your sro telangana, sro list hyderabad, kukatpally sub registrar office, uppal sro, gandipet sro, ranga reddy sro",
    schemaType: "Article",
    quickAnswer: "A property must be registered at the Sub-Registrar office that covers its village or locality. Greater Hyderabad spans offices in Rangareddy, Medchal-Malkajgiri, Sangareddy and Hyderabad districts: for example, Gachibowli and Madhapur fall under Ranga Reddy (R.O.), Kokapet and Narsingi under Gandipet, and Uppal and Nagole under Uppal. Find yours from your last deed or EC, JaaGa's Know Your SRO tool, or the slot booking screen on registration.telangana.gov.in.",
    sources: [
      { name: "IGRS Telangana, Registration & Stamps Department", url: "https://registration.telangana.gov.in" }
    ]
  },
  "ap-prohibited-properties-list-22a-check-online": {
    title: "AP Prohibited Properties List (22A): Check Online 2026",
    description: "Check if land is on the AP 22A prohibited properties list for free on IGRS AP, see the categories removed in 2026, and learn how to remove a wrong entry.",
    h1: "Prohibited Properties List (22A) in Andhra Pradesh: How to Check Online and Remove Land (2026)",
    keywords: "prohibited properties ap, ap prohibited properties list, 22a prohibited list andhra pradesh, 22a land ap, igrs ap prohibited property check, remove land from 22a list ap, section 22a registration act",
    schemaType: "HowTo",
    quickAnswer: "Land on Andhra Pradesh's Section 22A prohibited list cannot be registered. Check it free on registration.ap.gov.in under Prohibited Properties: choose Rural or Urban, then district, mandal, village and survey number, and check every sub-division. In January 2026, five categories including private patta lands were removed from the list. A wrong entry is removed by revenue authorities (an application to the District Collector, commonly via MeeSeva), not by the Sub-Registrar.",
    sources: [
      { name: "IGRS Andhra Pradesh, Registration & Stamps Department", url: "https://registration.ap.gov.in" }
    ]
  },
  "telangana-land-details-search-by-name-bhu-bharati": {
    title: "Telangana Land Details Search by Name: Bhu Bharati Guide",
    description: "Can you search Telangana land details by owner name? What Bhu Bharati allows, how to search by survey number, and 5 ways to find land records from a name.",
    h1: "Telangana Land Details Search by Name: What Works on Bhu Bharati (2026)",
    keywords: "telangana land details search by name, land details telangana, bhu bharati land details search, land owner details by survey number telangana, telangana land records, pattadar name search, land details search by name free",
    schemaType: "HowTo",
    quickAnswer: "The public Land Details Search on Bhu Bharati does not search the state by owner name. Choose district, mandal and village, then search by survey number and khata, or by pattadar passbook number; the result shows the pattadar's name, extent and land type. Know only a name? Read the survey numbers from the passbook, sale deed or EC, find the number from the land's location, or ask JaaGa to trace it. For Hyderabad houses, GHMC property tax can be searched by owner name.",
    sources: [
      { name: "Bhu Bharati, Government of Telangana", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "rental-housing-india-rental-agreement-property-verification": {
    title: "Rental Housing in India: Rent Agreements & Owner Checks",
    description: "Rental housing is booming in Indian cities. How to verify the owner before renting, what a rental agreement must include, deposit rules, and digital property checks.",
    h1: "Rental Housing in India: Why Transparent Documentation and Digital Property Verification Are Becoming Essential",
    keywords: "rental housing in india, rental agreement, rent agreement documents, how to verify property owner before renting, security deposit rules india, model tenancy act, 11 month rent agreement, tenant landlord dispute, property verification",
    schemaType: "BlogPosting",
    quickAnswer: "Rental demand is rising in Hyderabad, Bengaluru, Mumbai and Pune, but many deals still run on unverified ownership and incomplete agreements. Before renting, check the landlord's sale deed, ID and property tax receipt, and get a written agreement covering rent, deposit refund, increases, repairs and notice. Leases over one year must be registered; the Model Tenancy Act caps deposits at two months' rent where states have adopted it. Buyers can use JaaGa's digital Property Audit Report to check documents before paying.",
    sources: [
      { name: "Model Tenancy Act, 2021 (Ministry of Housing and Urban Affairs)", url: "https://mohua.gov.in" },
      { name: "IGRS Telangana, Registration & Stamps Department", url: "https://registration.telangana.gov.in" }
    ]
  },
  "property-registration-hyderabad-process-documents-charges-2026": {
    title: "Property Registration in Hyderabad 2026: Process & Charges",
    description: "How to register property in Hyderabad in 2026: step-by-step process on registration.telangana.gov.in, documents required, 7.5% charges, slot booking and PTIN rule.",
    h1: "Property Registration in Hyderabad (2026): Step-by-Step Process, Documents, Charges and Slot Booking",
    keywords: "property registration in hyderabad, property registration process in telangana, documents required for property registration in hyderabad, registration charges in hyderabad 2026, slot booking telangana registration, sub registrar office hyderabad, igrs telangana, flat registration hyderabad",
    schemaType: "HowTo",
    quickAnswer: "To register property in Hyderabad, enter the deal on registration.telangana.gov.in, pay 7.5% of the market value or sale price (whichever is higher: 5.5% stamp duty, 1.5% transfer duty, 0.5% registration fee), and book a slot at the Sub-Registrar office for the property's area. Seller, buyer and two witnesses attend with original ID; the deed is normally returned the same day. Since November 2026, a PTIN or VLTIN is mandatory in the Core Urban Region.",
    sources: [
      { name: "IGRS Telangana, Registration & Stamps Department", url: "https://registration.telangana.gov.in" }
    ]
  },
  "bank-lost-original-property-documents-rights-compensation": {
    title: "Bank Lost Your Title Deeds? ₹5,000/Day Rule & What to Do",
    description: "Bank lost your original property documents after loan repayment? RBI's ₹5,000-a-day rule, the 2026 SBI court orders, and how to claim and rebuild your title.",
    h1: "Bank Lost Your Original Title Deeds? Your Rights, ₹5,000-a-Day Compensation and What to Do",
    keywords: "bank lost title deeds, sbi lost title deeds compensation, lost original property documents, rbi 5000 per day, documents after loan closure, lost sale deed, mother deed, certified copy of sale deed, title deed",
    schemaType: "BlogPosting",
    quickAnswer: "Under RBI's 2023 circular, as reported, a lender must return your original property documents within 30 days of full repayment or pay Rs 5,000 for each day of delay; if it lost them, it must get you certified copies at its cost within an extra 30 days. In November 2026, the Karnataka High Court ordered SBI to pay over Rs 50 lakh on this basis and held that certified copies alone are not compliance. Get the loss confirmed in writing, claim the compensation, escalate to the RBI Ombudsman, and rebuild your title with certified copies and an EC.",
    sources: [
      { name: "Reserve Bank of India (circulars and notifications)", url: "https://www.rbi.org.in" },
      { name: "RBI Complaint Management System (Ombudsman)", url: "https://cms.rbi.org.in" }
    ]
  },
  "bengaluru-e-khata-whatsapp-download-correct-2026": {
    title: "Bengaluru e-Khata on WhatsApp: Get, Check & Correct",
    description: "GBA is sending free e-Khatas to 24 lakh Bengaluru owners on WhatsApp. What to check, how to correct errors with your ePID, and the e-Khata-before-A-Khata rule.",
    h1: "Bengaluru e-Khata on WhatsApp: How to Get, Check and Correct Your e-Khata (2026)",
    keywords: "e-khata bengaluru, e-khata whatsapp, gba e-khata, bbmp e-khata download, e-aasthi, epid, e-khata correction, my e-khata my right, b khata to a khata",
    schemaType: "BlogPosting",
    quickAnswer: "The Greater Bengaluru Authority is sending free e-Khata certificates to around 24 lakh owners on WhatsApp as a PDF with the property's ePID and a link to the GBA e-Aasthi portal. Check the owner name, address, area and Khata type; use the ePID on the portal to apply for corrections. You now need an e-Khata before applying for an A-Khata. No message? Get help at your ARO office, call 9480683695, or get it online from JaaGa.",
    sources: [
      { name: "BBMP / GBA e-Aasthi (e-Khata portal)", url: "https://bbmpeaasthi.karnataka.gov.in" }
    ]
  },
  "ghmc-property-tax-search-house-number-owner-name-pay-online": {
    title: "GHMC Property Tax Search by House No. & Pay Online",
    description: "Search GHMC property tax by PTIN, house/door number or owner name, find your corporation after the GHMC split, and pay online. Or let JaaGa find it for you.",
    h1: "GHMC Property Tax Search by House Number, Owner Name or PTIN, and How to Pay Online (2026)",
    keywords: "ghmc property tax search by house number, property tax search by house number, ghmc property tax search by name, ghmc property tax online payment, pay property tax hyderabad, what is property tax, ptin search, ఆస్తి పన్ను",
    schemaType: "BlogPosting",
    quickAnswer: "Search your property tax on your corporation's official website using the PTIN, house (door) number or owner name; for GHMC, use Know Your Property Tax Details at ghmc.gov.in. Since February 2026, Hyderabad's core area is split between GHMC, Cyberabad and Malkajgiri corporations, so check which one your property falls under first. Can't find it? JaaGa can trace your record by house number, door number or owner name and send you the receipt.",
    sources: [
      { name: "GHMC (Greater Hyderabad Municipal Corporation)", url: "https://www.ghmc.gov.in" },
      { name: "e-Municipal Telangana (CDMA)", url: "https://emunicipal.telangana.gov.in" }
    ]
  },
  "tg-rera-penalties-november-2026-lessons-homebuyers": {
    title: "TG-RERA Fines Builders ₹2.13 Crore: Lessons for Buyers",
    description: "TG-RERA fined Aliens, Akshita and ELV and ordered refunds on 25 Nov 2026. What each builder did wrong, and 6 checks to make before you book a flat or plot.",
    h1: "TG-RERA Fines Builders ₹2.13 Crore: What the November 2026 Orders Mean for Homebuyers",
    keywords: "tg rera penalty, telangana rera orders november 2026, aliens developers rera, rera 10 percent advance, rera registration check telangana, delayed possession interest, rera refund telangana, tg rera complaint",
    schemaType: "BlogPosting",
    quickAnswer: "On 25 November 2026, TG-RERA fined Aliens Developers Rs 2 crore, Akshita Infra about Rs 10.07 lakh and ELV Developers about Rs 3.2 lakh, and ordered refunds and delayed-possession interest for buyers in other projects. Two of the fines were for taking more than the 10% advance allowed before a registered agreement. Before you book, check RERA registration, pay no more than 10% before a registered agreement, and verify the title and approved plan.",
    sources: [
      { name: "TG RERA (Telangana Real Estate Regulatory Authority)", url: "https://rera.telangana.gov.in" }
    ]
  },
  "buying-plot-future-city-rrr-hyderabad-checks": {
    title: "Plots Near Future City & RRR Hyderabad: 10 Checks",
    description: "Plots near Hyderabad's Future City and RRR are being sold hard. FCDA and layout approvals, RERA, conversion, 22-A, title, lakes: 10 checks before you pay.",
    h1: "Buying a Plot Near Future City or the Regional Ring Road? 10 Checks Before You Pay",
    keywords: "plots near future city hyderabad, future city plots, fcda approved plots, regional ring road plots, rrr plots hyderabad, open plots checklist, hmda approved layout, dtcp layout telangana, lrs telangana",
    schemaType: "BlogPosting",
    quickAnswer: "Before buying a plot near Bharat Future City or the Regional Ring Road, verify the layout approval and LP number with HMDA, DTCP or FCDA, the project's TG RERA registration, and that the land is converted from agricultural use. Then check the 22-A status, Pahani, ROR 1B, EC, Tippon map and any lake buffer, ULC or acquisition issues. FCDA has told the NGT it has granted no layout permissions, and the RRR is still awaiting approvals, so treat price-jump promises as sales talk.",
    sources: [
      { name: "HMDA (Hyderabad Metropolitan Development Authority)", url: "https://www.hmda.gov.in" },
      { name: "TG RERA (Telangana Real Estate Regulatory Authority)", url: "https://rera.telangana.gov.in" },
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "bhu-bharati-correction-option-unavailable-resurvey-villages": {
    title: "Bhu Bharati Correction Unavailable? What to Do (2026)",
    description: "Bhu Bharati corrections now work only in 2,720 resurvey pilot villages. Who is affected, why, and what Telangana landowners can do while the option is closed.",
    h1: "Bhu Bharati Correction Option Unavailable? Why It Is Limited to Resurvey Villages and What You Can Do",
    keywords: "bhu bharati correction, bhu bharati correction option not available, bhu bharati pilot villages, land record correction telangana, pahani correction, bhu bharati application rejected, bhu bharati portal problems",
    schemaType: "BlogPosting",
    quickAnswer: "Since mid-October 2026, Bhu Bharati's online correction option works only in the roughly 2,720 villages where the land resurvey pilot is under way; the other 8,234 villages will be covered in phases, with no date announced. If your village is not in the pilot, save copies of your Pahani and ROR 1B now, gather proof of the error, and ask your Tahsildar office how urgent cases are being handled.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "hmda-land-auction-checks-before-you-bid": {
    title: "HMDA Land Auction 2026: Checks Before You Bid",
    description: "HMDA is auctioning Hyderabad plots till 27 Nov 2026. EMD, payment deadlines, zoning, FTL, court cases and land records: what to check before you bid.",
    h1: "Buying at the HMDA Land Auction? Checks to Make Before You Bid",
    keywords: "hmda auction, hmda land auction 2026, hmda e-auction, hmda plots auction hyderabad, mstc hmda auction, hmda emd, neopolis auction, moosapet auction, hmda auction checklist",
    schemaType: "BlogPosting",
    quickAnswer: "HMDA is auctioning plots in Hyderabad from 12 to 27 November 2026 through the MSTC e-auction portal; Neopolis and Moosapet bid on 27 November, with registration and EMD closing on 26 November. Before you bid, confirm the EMD and payment deadlines (reportedly 25% within 7 days, the rest within 60 days), visit the plot, and check zoning, lake buffer zones, court cases, 22A status and the EC of its survey numbers.",
    sources: [
      { name: "HMDA (Hyderabad Metropolitan Development Authority)", url: "https://www.hmda.gov.in" },
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" },
      { name: "IGRS Telangana (Registration & Stamps)", url: "https://registration.telangana.gov.in" }
    ]
  },
  "tippon-map-telangana-guide": {
    title: "Tippon Map Telangana: What It Shows & How to Get It",
    description: "A Tippon is the original field sketch of a Telangana survey number. What it shows, how to read it, and how to download your Tippon map instantly online.",
    h1: "Tippon Map in Telangana: What It Shows, How to Get It and How to Use It",
    keywords: "tippon map telangana, tippan map, tippani, tippon map download, survey sketch telangana, fmb telangana, village map telangana, sethwar, certified tippon copy",
    schemaType: "BlogPosting",
    quickAnswer: "A Tippon (also Tippan or Tippani) is the original field sketch of a single survey number in Telangana, showing its shape, boundary lengths and neighbouring survey numbers. You can download it instantly from JaaGa using your district, mandal, village and survey number, or apply for a certified copy at MeeSeva or your Mandal Revenue Office. It does not prove ownership, so always read it with the Pahani, ROR 1B and sale deed.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "telangana-land-resurvey-2026-process-landowners": {
    title: "Telangana Land Resurvey 2026: 6-Phase Process Explained",
    description: "Telangana issued a 6-phase land resurvey procedure on 20 Nov 2026: 4-day notice, on-the-spot measurement, village camps. What changes and how to prepare.",
    h1: "Telangana Land Resurvey 2026: The 6-Phase Process and What Landowners Must Do",
    keywords: "telangana land resurvey, land resurvey telangana 2026, bhu bharati resurvey, land resurvey sop telangana, resurvey notice pattadar, pahani mismatch, village camp tahsildar, survey and boundaries act 1923, bhu bharati act 2025",
    schemaType: "BlogPosting",
    quickAnswer: "On 20 November 2026, Telangana issued a six-phase procedure for resurveying land in every district except Hyderabad. You get notice at least four days before the survey, the measured extent is told to you on the spot, and mismatches go to Tahsildar village camps before the survey is notified in the Gazette and your Bhu Bharati record is updated. Download your current Pahani and ROR 1B now so you can check the results.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "ptin-mandatory-property-registration-hyderabad": {
    title: "PTIN Must for Property Registration in Hyderabad | JaaGa",
    description: "Telangana now requires a PTIN or VLTIN to book property registration slots in Hyderabad's CURE limits. What changed, who is affected and how to get a PTIN.",
    h1: "PTIN Now Mandatory for Property Registration in Hyderabad: What Buyers and Sellers Must Know",
    keywords: "PTIN mandatory for property registration, PTIN Hyderabad, VLTIN Hyderabad, property tax identification number, PTIN registration Telangana, CURE property registration, property registration Hyderabad 2026, how to get PTIN Hyderabad, PTIN self assessment, My CURE App, GHMC PTIN, Cyberabad Municipal Corporation property tax, Malkajgiri Municipal Corporation property tax, vacant land tax Hyderabad, PTIN for under construction flat, slot booking property registration Telangana, mutation after registration Hyderabad",
    schemaType: "BlogPosting"
  },
  "power-of-attorney-for-property-india-gpa-spa": {
    title: "Power of Attorney for Property in India: GPA vs SPA | JaaGa",
    description: "Can a GPA holder sell your property? Learn GPA vs SPA, registration and stamp duty in Telangana and AP, NRI rules, and how to verify a POA before you buy.",
    h1: "Power of Attorney for Property in India: GPA vs SPA, Registration and Risks",
    keywords: "power of attorney for property, GPA vs SPA, general power of attorney, special power of attorney, power of attorney registration Telangana, GPA stamp duty Telangana, power of attorney Andhra Pradesh, NRI power of attorney India, can GPA holder sell property, power of attorney cancellation, GPA sale validity, Suraj Lamps judgment, how to verify power of attorney, POA property fraud",
    schemaType: "BlogPosting"
  },
  "telangana-ulc-cases-fast-track-2026": {
    title: "Telangana ULC Cases Fast-Tracked: What It Means in 2026",
    description: "Telangana has ordered a fast-track review of pending Urban Land Ceiling applications. What ULC land is, why it blocks registration, and what owners should do.",
    h1: "Telangana Will Fast-Track Pending Urban Land Ceiling Cases: What It Means for Your Property",
    keywords: "urban land ceiling telangana, ulc land telangana, ulc regularisation, ulc 22a telangana, urban land ceiling act 1976, ulc land registration hyderabad, ceiling surplus land telangana, ulc memo 2026, ulc colonies hyderabad, what is ulc land",
    schemaType: "BlogPosting"
  },
  "ap-property-tax-receipt-download": {
    title: "AP Property Tax: Rates, Receipt & Download Online 2026",
    description: "What property tax is, how Andhra Pradesh calculates it, what your city charges, and how to get your AP property tax receipt as a soft copy from JaaGa.",
    h1: "Property Tax in Andhra Pradesh: What It Is, How It's Calculated, and How to Get Your Receipt",
    keywords: "property tax ap, ap property tax, property tax, andhra pradesh property tax, what is a property tax, cdma property tax, cdma ap property tax, property tax online, online property tax, property tax payment, municipal property tax, municipal tax, house tax, house property tax, property tax receipt, property tax download, search property tax, gvmc property tax, ap property tax payment",
    schemaType: "BlogPosting"
  },
  "telangana-22a-property-registration-valid-approvals-2026": {
    title: "Telangana 22-A Properties Can Now Be Registered: New Rule",
    description: "Telangana now allows registration of 22-A listed plots, houses and flats with valid GHMC, HMDA or DTCP approvals. The link-document rule and how to apply.",
    h1: "Telangana Allows Registration of 22-A Properties That Have Valid Approvals",
    keywords: "22a registration telangana, section 22a new rules 2026, 22a property registration order, register 22a property telangana, 22a valid approvals ghmc hmda dtcp, link document 22a registration, 22a district committee collector, prohibited property list telangana, 22a plots houses flats registration, telangana revenue department 22a order",
    schemaType: "BlogPosting"
  },
  "tgspdcl-electricity-bill-name-change-hyderabad": {
    title: "TGSPDCL Name Change Online: Electricity Bill Name Change",
    description: "How to change the name on your electricity bill in Telangana (TGSPDCL title transfer) online or at the office: documents, steps and timeline.",
    h1: "TGSPDCL Name Change: How to Change the Name on Your Electricity Bill in Telangana",
    keywords: "tgspdcl name change, tgspdcl name change online, tgspdcl title transfer online, name change in electricity bill telangana, how to change name in electricity bill in telangana, electricity bill name change",
    schemaType: "HowTo",
    quickAnswer: "To change the name on a TGSPDCL electricity bill, apply on the TGSPDCL portal under Name Change / Title Transfer using your Unique Service Number (USC), or at your local sub-division office. Keep the registered sale deed, ID proof, latest electricity bill and house tax receipt ready. After approval, the new name usually appears within one or two billing cycles.",
    sources: [
      { name: "TGSPDCL (Southern Power Distribution Company of Telangana)", url: "https://tgsouthernpower.org" }
    ]
  },
  "how-to-check-22a-prohibited-land-in-telangana": {
    title: "Bhu Bharathi Prohibited Land Details: 22A Lands in Telangana",
    description: "Check Bhu Bharathi prohibited land details and 22A lands in Telangana by survey number. Steps, IGRS prohibited properties search, buying risks and removal.",
    h1: "Bhu Bharathi Prohibited Land Details: How to Check 22A Lands in Telangana (2027)",
    keywords: "bhu bharathi prohibited land details, 22a lands in telangana, how to check 22a lands in telangana, bhu bharathi prohibited list, prohibited properties telangana, igrs telangana prohibited properties",
    schemaType: "HowTo",
    quickAnswer: "To check 22A prohibited land in Telangana, open the Bhu Bharati portal (bhubharati.telangana.gov.in) or the IGRS Telangana prohibited property search, select your district, mandal and village, and search by survey number. If the survey number is listed under Section 22A, the Sub-Registrar will refuse to register a sale, and banks will not lend against it, so check before you pay any advance.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" },
      { name: "IGRS Telangana (Registration & Stamps)", url: "https://registration.telangana.gov.in" }
    ]
  },
  "tamil-nadu-land-records-complete-guide": {
    title: "Tamil Nadu Land Records: Complete Guide 2026 | Patta, Chitta, FMB",
    description: "Complete guide to Tamil Nadu land records — Patta, Chitta, Adangal, FMB Sketch. How to access, verify, and download documents online.",
    h1: "Tamil Nadu Land Records: Complete Guide to Patta, Chitta, Adangal & FMB Sketch",
    keywords: "Tamil Nadu land records, Patta Chitta, Tamil Nadu property documents",
    schemaType: "Article"
  },
  "karnataka-khata-extract-complete-guide-property-owners": {
    title: "Karnataka Khata Extract: Complete Guide for Property Owners",
    description: "Everything property owners need to know about Karnataka Khata Extract — what it is, how to get it, and why it matters for buying or selling property.",
    h1: "Karnataka Khata Extract: Complete Guide for Property Owners",
    keywords: "Karnataka Khata Extract, Khata certificate Karnataka, BBMP Khata",
    schemaType: "Article"
  },
  "property-card-online-7-12-download-maharashtra": {
    title: "Mahabhulekh Property Card & 7/12 Utara Online (Maharashtra)",
    description: "Get the property card (city survey utara) and 7/12 utara in Maharashtra online. Which one you need, download steps, and how to read Ferfar and 8A.",
    h1: "Mahabhulekh Property Card and 7/12 Utara Online: Maharashtra Land Records Guide (2027)",
    keywords: "mahabhulekh property card, mahabhulekh property card online, 7/12 property card online, city survey utara, city survey utara online maharashtra, 7/12 utara download",
    schemaType: "HowTo",
    quickAnswer: "In Maharashtra, the Property Card is the ownership record for urban (CTS) property, while the 7/12 Utara is the record for agricultural land. Both are available online through Mahabhulekh, with related services on Aapli Chawadi. Check the Ferfar (mutation entries) as well to see how ownership changed over time.",
    sources: [
      { name: "Mahabhulekh (Maharashtra land records)", url: "https://bhulekh.mahabhumi.gov.in" },
      { name: "Mahabhumi (Maharashtra Land Records Department)", url: "https://mahabhumi.gov.in" }
    ]
  },
  "how-to-research-land-in-telangana": {
    title: "How to Research Land in Telangana: Records, Portals & Checks",
    description: "A complete guide to researching land in Telangana — checking Pahani, Adangal, EC, mutation records, and prohibited land status before purchase.",
    h1: "How to Research Land in Telangana: A Complete Buyer's Guide",
    keywords: "research land Telangana, Telangana land verification, Dharani portal",
    schemaType: "Article"
  },
  "red-flags-property-documents-lawyers-must-never-miss": {
    title: "Red Flags in Property Documents Lawyers Must Never Miss",
    description: "Critical red flags in property documents that every buyer and lawyer must check — title defects, encumbrances, missing links, and fraudulent records.",
    h1: "Red Flags in Property Documents: What Lawyers and Buyers Must Never Miss",
    keywords: "property document red flags, property fraud India, title defects property",
    schemaType: "Article"
  },
  "title-search-report-and-legal-opinion-guide": {
    title: "Title Search Report & Legal Opinion: Complete Property Guide",
    description: "Understand the difference between a title search report and legal opinion in Indian property transactions. What they cover, who prepares them, and why you need both.",
    h1: "Title Search Report and Legal Opinion: Complete Guide for Property Buyers",
    keywords: "title search report, legal opinion property India, property title verification",
    schemaType: "Article"
  },
  "rera-has-become-a-shield-for-defaulting-builders-not-homebuyers-supreme-court-flags-institutional-failure": {
    title: "RERA Shields Defaulting Builders, Not Homebuyers: Supreme Court",
    description: "Supreme Court flags RERA's institutional failure — how the law meant to protect homebuyers has become a tool for defaulting builders to delay accountability.",
    h1: "RERA Has Become a Shield for Defaulting Builders, Not Homebuyers: Supreme Court Flags Institutional Failure",
    keywords: "RERA Supreme Court, RERA homebuyers, builder default India",
    schemaType: "NewsArticle"
  },
  "download-telangana-ec-ror-pahani-jaaga-app": {
    title: "Pahani Telangana: Download Pahani, ROR 1B & EC Online",
    description: "Download Pahani (Adangal), ROR 1B and EC in Telangana online: which record you need, what each shows, and how to get certified copies.",
    h1: "Pahani Telangana: How to Download Pahani, ROR 1B and EC Online (2027)",
    keywords: "pahani telangana, 1b adangal, ror telangana, 1b telangana, pahani download telangana, telangana ec download, ror 1b download",
    schemaType: "HowTo",
    quickAnswer: "Telangana has three key land records: the Pahani (Adangal) shows how agricultural land is used, the ROR 1B shows who owns it, and the Encumbrance Certificate (EC) lists registered transactions such as sales and mortgages. Pahani and ROR 1B come from Bhu Bharati and the EC from IGRS Telangana; JaaGa fetches all three for you online.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" },
      { name: "IGRS Telangana (Registration & Stamps)", url: "https://registration.telangana.gov.in" }
    ]
  },
  "telangana-government-core-urban-act-cure-ghmc-replacement": {
    title: "CURE Act Full Form: The Law Replacing GHMC in Telangana",
    description: "CURE stands for Core Urban Region. Telangana's draft CURE Act 2026 will replace the 70-year-old GHMC Act — what it changes for property owners and buyers.",
    h1: "CURE Act Full Form: The Law Replacing GHMC in Telangana",
    keywords: "cure full form telangana, cure full form, what is cure in ghmc",
    schemaType: "Article"
  },
  "encumbrance-certificate-guide-india": {
    title: "Encumbrance Certificate (EC) Guide India: Meaning, Types & Download",
    description: "Complete guide to Encumbrance Certificate (EC) in India — what it is, types, how to read it, and how to download it state-wise for property verification.",
    h1: "Encumbrance Certificate (EC) Complete Guide: Meaning, Types & How to Download",
    keywords: "encumbrance certificate India, EC property, download EC online India",
    schemaType: "Article"
  },
  "how-to-download-encumbrance-certificate-ec-in-telangana": {
    title: "EC Telangana: Download by Document Number (TS EC Online)",
    description: "Download EC in Telangana (TS EC) online from IGRS by document or survey number. Steps, what to check in the encumbrance certificate and common mistakes.",
    h1: "EC Telangana: How to Download Encumbrance Certificate by Document Number Online (2027)",
    keywords: "ec telangana, ts ec, ec download telangana by document number, encumbrance certificate telangana, ec download telangana, igrs telangana ec",
    schemaType: "HowTo",
    quickAnswer: "To download an Encumbrance Certificate (EC) in Telangana, go to the IGRS Telangana registration portal, open Encumbrance Certificate services, and search by document number or by property details. A clean EC only shows registered transactions, so always check it together with the sale deed and land records.",
    sources: [
      { name: "IGRS Telangana (Registration & Stamps)", url: "https://registration.telangana.gov.in" }
    ]
  },
  "adangal-ror-1b-land-records-guide": {
    title: "ROR Full Form & Meaning: Record of Rights in Every State",
    description: "ROR full form is Record of Rights. What ROR is called in each state (1B, Adangal, 7/12, RTC, Jamabandi, Khatian), what it shows, and how to download it.",
    h1: "ROR Full Form and Meaning: Record of Rights in Every State (1B, Adangal, 7/12, RTC, Jamabandi)",
    keywords: "ror full form, ror meaning, ror full form in land records, record of rights, ror 1b, 1b adangal, jamabandi, 7/12 extract, rtc pahani, khatauni, khatian",
    schemaType: "Article",
    quickAnswer: "ROR stands for Record of Rights, the land revenue register of who holds land, how much and on what terms. It goes by different names: ROR-1B and Adangal in Telangana and Andhra Pradesh, 7/12 in Maharashtra and Gujarat, RTC in Karnataka, Patta-Chitta in Tamil Nadu, Khatauni in Uttar Pradesh, Jamabandi in Rajasthan, Haryana and Himachal, and Khatian in Odisha and West Bengal. Before buying, make sure the owner name, survey number and extent match across these records.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" },
      { name: "Meebhoomi (Andhra Pradesh land records)", url: "https://meebhoomi.ap.gov.in" }
    ]
  },
  "bhoomi-rtc-pahani-karnataka-guide": {
    title: "i-RTC Bhoomi Karnataka: Download RTC Pahani Online (2027)",
    description: "Download i-RTC, the digitally signed Bhoomi RTC Pahani, in Karnataka by survey number. Free RTC vs i-RTC for banks, steps, and how to read each field.",
    h1: "i-RTC and Bhoomi RTC Pahani Karnataka: How to Download a Bank-Valid RTC (2027)",
    keywords: "i rtc, i-rtc, rtc bhoomi, bhoomi rtc pahani, i rtc bhoomi, pahani rtc karnataka, bhoomi rtc download, digitally signed rtc karnataka",
    schemaType: "HowTo",
    quickAnswer: "i-RTC is the digitally signed version of the Bhoomi RTC (Pahani), with a government signature and QR code. Banks, courts and registration offices accept it, while the free RTC you can view on landrecords.karnataka.gov.in is unsigned and often rejected. To get one, use the signed-document option on the Bhoomi portal, enter your district, taluk, hobli, village and survey number, and pay the fee.",
    sources: [
      { name: "Bhoomi (Karnataka land records)", url: "https://landrecords.karnataka.gov.in" }
    ]
  },
  "fmb-sketch-in-tamil-nadu-how-to-view-download-check-fmb-map-online-complete-guide-2026": {
    title: "FMB Sketch Tamil Nadu: How to View & Download FMB Map Online 2026",
    description: "Complete 2026 guide to FMB (Field Measurement Book) Sketch in Tamil Nadu — how to view, download, and verify FMB maps online for land boundary checks.",
    h1: "FMB Sketch in Tamil Nadu: How to View & Download FMB Map Online (2026)",
    keywords: "FMB sketch Tamil Nadu, FMB map download, Field Measurement Book Tamil Nadu",
    schemaType: "HowTo"
  },
  "what-is-investment-property-selection-and-why-it-matters": {
    title: "Investment Property Selection in India: What It Is & Why It Matters",
    description: "What makes a property a good investment in India? Key factors for investment property selection — location, legal status, documentation, and returns.",
    h1: "What Is Investment Property Selection and Why It Matters in India",
    keywords: "investment property India, property selection criteria, real estate investment India",
    schemaType: "Article"
  },
  "bhu-aadhaar-ulpin-guide": {
    title: "Bhu-Aadhaar (ULPIN) Guide: What It Is & How to Get Your Land ID",
    description: "What is Bhu-Aadhaar (ULPIN)? India's unique land parcel identification number explained — how it works, which states have it, and how to apply.",
    h1: "Bhu-Aadhaar (ULPIN): Complete Guide to India's Unique Land Parcel ID",
    keywords: "Bhu-Aadhaar, ULPIN India, unique land parcel identification number",
    schemaType: "Article"
  },
  "what-is-sale-deed-and-what-is-sale-agreement": {
    title: "Sale Deed vs Sale Agreement: Key Differences Explained India",
    description: "What is the difference between a Sale Deed and Sale Agreement in India? Legal significance, when each is used, and what to check before signing.",
    h1: "Sale Deed vs Sale Agreement: Key Differences Every Buyer Must Know",
    keywords: "sale deed India, sale agreement property, difference sale deed agreement",
    schemaType: "Article"
  },
  "buying-property-in-parents-name-india": {
    title: "Buying Property in Parents' Name in India: Tax & Legal Guide",
    description: "Is buying property in your parents' name in India a good idea? Tax benefits, legal implications, gift deed rules, and what documents you need.",
    h1: "Buying Property in Parents' Name in India: Complete Tax and Legal Guide",
    keywords: "buy property parents name India, property gift deed parents, tax benefit property parents",
    schemaType: "Article"
  },
  "title-verification-legal-opinion-guide": {
    title: "Property Title Verification & Legal Opinion Guide India 2026",
    description: "How to verify property title and get a legal opinion in India. What a lawyer checks, documents needed, costs, and how to avoid title fraud.",
    h1: "Property Title Verification and Legal Opinion: Complete Guide for Indian Buyers",
    keywords: "property title verification India, legal opinion property, title search India",
    schemaType: "Article"
  },
  "bhu-bharati-portal-scam-telangana": {
    title: "Bhu Bharati Portal Scam in Telangana: What Buyers Must Know",
    description: "Warning: Fake Bhu Bharati portals are targeting Telangana property buyers. How to identify scams, protect yourself, and use only the official portal.",
    h1: "Bhu Bharati Portal Scam in Telangana: How to Protect Yourself",
    keywords: "Bhu Bharati scam Telangana, fake land portal Telangana, property fraud Telangana",
    schemaType: "Article"
  },
  "what-is-a-khata-bangalore": {
    title: "What Is a Khata in Bangalore? BBMP Khata A, B & E Explained",
    description: "What is Khata in Bangalore? Difference between A Khata, B Khata, and E Khata — why it matters for property ownership, loans, and building plans.",
    h1: "What Is a Khata in Bangalore? A, B & E Khata Explained for Property Owners",
    keywords: "Khata Bangalore, BBMP Khata, A Khata B Khata Bangalore",
    schemaType: "Article"
  },
  "how-to-download-maharashtra-8a-agriculture-document-on-jaaga": {
    title: "Download Maharashtra 8A Agriculture Document on JaaGa",
    description: "How to download the Maharashtra 8A (Agriculture Land Record) using the JaaGa app. Step-by-step guide with screenshots for landowners and buyers.",
    h1: "How to Download Maharashtra 8A Agriculture Document Using JaaGa",
    keywords: "Maharashtra 8A document, agriculture land record Maharashtra, download 8A Maharashtra",
    schemaType: "HowTo"
  },
  "how-to-download-maharashtra-property-card-using-jaaga-app": {
    title: "Property Card Download Maharashtra: Digital Copy Online",
    description: "Download a digital property card (Malmatta Patrak) in Maharashtra online by district, taluka, village and CTS number. Steps and fixes for No Record Found.",
    h1: "Property Card Download Maharashtra: How to Get a Digital Property Card Online (2027)",
    keywords: "download property card, property card maharashtra, property card download, property card download maharashtra, digital property card download, property card online download, malmatta patrak",
    schemaType: "HowTo",
    quickAnswer: "To download a Maharashtra Property Card (Malmatta Patrak), select Property Card in the JaaGa app or on Mahabhulekh, choose your district, taluka and village or division, and enter the survey or CTS number. If you see \"No Record Found\", re-check the village selection and enter the number exactly as it appears in your documents.",
    sources: [
      { name: "Mahabhulekh (Maharashtra land records)", url: "https://bhulekh.mahabhumi.gov.in" }
    ]
  },
  "document-translation-for-property-documents": {
    title: "Property Document Translation in India: What You Need to Know",
    description: "When and why to get property documents translated in India — which documents need certified translation, languages covered, and how to avoid errors.",
    h1: "Property Document Translation in India: A Complete Guide",
    keywords: "property document translation India, certified translation property, land record translation",
    schemaType: "Article"
  },
  "what-is-legal-opinion-and-why-its-crucial-for-property-buyers-in-india": {
    title: "Legal Opinion for Property in India: What It Is & Why You Need It",
    description: "What is a legal opinion for property in India? What lawyers check, what's included in the report, cost, and why it's essential before any property purchase.",
    h1: "What Is a Legal Opinion and Why Is It Crucial for Property Buyers in India",
    keywords: "legal opinion property India, property lawyer opinion, legal opinion letter property",
    schemaType: "Article"
  },
  "how-to-download-odisha-plot-map-bhunaksha-simple-and-fast-using-jaaga": {
    title: "Bhunaksha Odisha Map: Plot Details & Map PDF Download",
    description: "Download the Bhunaksha Odisha map and plot details as a PDF by district, village and plot number. Step-by-step guide, khatiyan link and common fixes.",
    h1: "Bhunaksha Odisha Map: How to See Plot Details and Download the Map PDF (2027)",
    keywords: "bhunaksha odisha map, odisha bhunaksha, bhunaksha odisha plot details, bhu naksha odisha map, bhunaksha odisha map pdf, bhunaksha odisha plot details map village wise",
    schemaType: "HowTo",
    quickAnswer: "Bhunaksha is Odisha's digital plot map, showing a plot's shape, boundaries and location. To download it, choose Plot Map / Bhunaksha, select your district and block or village, then enter the khatiyan number and plot ID. Most errors come from a wrong village selection or plot ID, so copy them exactly from your land record.",
    sources: [
      { name: "Bhunaksha Odisha (plot maps)", url: "https://bhunakshaodisha.nic.in" }
    ]
  },
  "karnataka-khata-extract-how-to-download-khata-online-using-jaaga-portal": {
    title: "Download Karnataka Khata Extract Online Using JaaGa Portal",
    description: "Step-by-step guide to download Karnataka Khata Extract online using the JaaGa portal. Get your Khata certificate quickly without visiting government offices.",
    h1: "How to Download Karnataka Khata Extract Online Using the JaaGa Portal",
    keywords: "download Khata extract Karnataka, JaaGa Khata, Karnataka Khata online",
    schemaType: "HowTo"
  },
  "is-your-dream-home-a-legal-trap-how-to-avoid-real-estate-fraud-in-telangana": {
    title: "Avoid Real Estate Fraud in Telangana: Legal Traps to Watch Out For",
    description: "Is your dream home in Telangana a legal trap? Common real estate frauds, how to spot them, and the checks every buyer must do before signing anything.",
    h1: "Is Your Dream Home a Legal Trap? How to Avoid Real Estate Fraud in Telangana",
    keywords: "real estate fraud Telangana, property scam Hyderabad, legal trap property Telangana",
    schemaType: "Article"
  },
  "key-points-to-check-before-buying-property-in-telangana": {
    title: "Key Points to Check Before Buying Property in Telangana (2026)",
    description: "Essential checklist before buying property in Telangana — title verification, EC, Pahani, RERA registration, layout approvals, and prohibited land checks.",
    h1: "Key Points to Check Before Buying Property in Telangana",
    keywords: "buy property Telangana checklist, property checks Telangana, Telangana property buying guide",
    schemaType: "Article"
  },
  "must-known-facts-before-registering-property-in-telangana-a-complete-guide-by-jaaga": {
    title: "Before Registering Property in Telangana: 12 Legal Checks",
    description: "Registration doesn't prove the seller's title. 12 checks to do before registering property in Telangana: title chain, EC, 22A list, approvals, RERA, PTIN, court cases.",
    h1: "Before You Register Property in Telangana: 12 Legal Checks to Avoid Fraud (2026)",
    keywords: "before registering property in telangana, property verification before registration, legal checks before buying property hyderabad, property documents checklist telangana, title verification, encumbrance certificate, 22a prohibited list, property fraud telangana",
    schemaType: "Article",
    quickAnswer: "Registration records a transfer but does not prove the seller had a clean title. Before you register, confirm the seller's ownership and co-owners, trace a 30-year title chain, get an EC, check the 22A prohibited list, verify approvals and TG-RERA registration, clear property tax and get the PTIN, close any loan, search for court cases, check the market value and visit the site. Then follow the step-by-step registration process.",
    sources: [
      { name: "IGRS Telangana, Registration & Stamps Department", url: "https://registration.telangana.gov.in" },
      { name: "TG-RERA", url: "https://rerait.telangana.gov.in" },
      { name: "eCourts Services", url: "https://services.ecourts.gov.in" }
    ]
  },
  "how-to-download-andhra-pradesh-certified-copy-online-using-jaaga": {
    title: "AP Certified Copy Online: Nakal Document by Doc Number",
    description: "Get a certified copy (nakal document) of a registered deed in Andhra Pradesh online with the SRO, document number and year. Steps, uses and validity.",
    h1: "Andhra Pradesh Certified Copy (Nakal Document) Online: Download by Document Number",
    keywords: "ap certified copy, certified copy andhra pradesh, nakal document, ap nakal online, igrs ap certified copy, certified copy by document number ap",
    schemaType: "HowTo",
    quickAnswer: "A certified copy (Nakal) is an official copy of a document registered at a Sub-Registrar Office in Andhra Pradesh, and it is legally valid. To get one online, you need three details: the Sub-Registrar Office (SRO) where it was registered, the document number, and the registration year.",
    sources: [
      { name: "IGRS Andhra Pradesh (Registration & Stamps)", url: "https://registration.ap.gov.in" }
    ]
  },
  "tamil-nadu-fmb-sketch-guide": {
    title: "Tamil Nadu FMB Sketch Guide: View, Download & Verify Online",
    description: "How to view, download, and verify FMB (Field Measurement Book) sketches in Tamil Nadu. Official portal steps, what the map shows, and common issues.",
    h1: "Tamil Nadu FMB Sketch Guide: How to View, Download and Verify",
    keywords: "Tamil Nadu FMB sketch, FMB download Tamil Nadu, field measurement book TN",
    schemaType: "Article"
  },
  "jaaga-property-registration-services-one-stop-solution": {
    title: "JaaGa Property Registration Services: One-Stop Solution India",
    description: "JaaGa's end-to-end property registration services in India — document verification, legal opinion, stamp duty guidance, and registration support.",
    h1: "JaaGa Property Registration Services: Your One-Stop Solution",
    keywords: "JaaGa property registration, property registration service India, document verification service",
    schemaType: "Article"
  },
  "understanding-satbara-7-12-utara-land-records-maharashtra": {
    title: "Satbara (7/12 Utara) Land Records Maharashtra: Complete Guide",
    description: "What is Satbara or 7/12 Utara in Maharashtra? How to read, download, and use this land record for property verification, loans, and ownership proof.",
    h1: "Understanding Satbara (7/12 Utara) Land Records in Maharashtra",
    keywords: "Satbara Maharashtra, 7/12 Utara, Maharashtra land record 7 12",
    schemaType: "Article"
  },
  "transforming-banking-due-diligence-how-jaaga-ends-manual-verification-for-home-loans": {
    title: "How JaaGa Transforms Banking Due Diligence for Home Loans",
    description: "How JaaGa eliminates manual property verification for home loans — automated due diligence, faster approvals, and reduced risk for banks and borrowers.",
    h1: "Transforming Banking Due Diligence: How JaaGa Ends Manual Verification for Home Loans",
    keywords: "banking due diligence property, home loan verification, JaaGa banks",
    schemaType: "Article"
  },
  "hyderabad-property-valuers-professional-valuation-service": {
    title: "Hyderabad Property Valuers: Professional Valuation Service Guide",
    description: "How to find reliable property valuers in Hyderabad. What a professional valuation covers, costs, who needs it, and how JaaGa supports the process.",
    h1: "Hyderabad Property Valuers: Your Guide to Professional Property Valuation",
    keywords: "property valuer Hyderabad, property valuation Hyderabad, Hyderabad real estate valuation",
    schemaType: "Article"
  },
  "apply-for-property-mutation-in-telangana-complete-guide-2025": {
    title: "Property Mutation in Telangana: How to Apply — Complete Guide",
    description: "How to apply for property mutation in Telangana — documents required, online and offline process, fees, timeline, and common mistakes to avoid.",
    h1: "How to Apply for Property Mutation in Telangana: Complete Guide",
    keywords: "property mutation Telangana, mutation application Telangana, Dharani mutation",
    schemaType: "HowTo"
  },
  "tamil-nadu-patta-chitta-documents-a-complete-guide": {
    title: "Tamil Nadu Patta & Chitta Documents: Complete Guide 2026",
    description: "What are Patta and Chitta documents in Tamil Nadu? How to download, verify, and use them for property ownership proof and land transactions.",
    h1: "Tamil Nadu Patta and Chitta Documents: A Complete Guide",
    keywords: "Tamil Nadu Patta Chitta, Patta certificate Tamil Nadu, Chitta land record TN",
    schemaType: "Article"
  },
  "how-to-prove-legal-ownership-of-a-property-complete-guide-india-2025": {
    title: "How to Prove Legal Property Ownership in India: Complete Guide",
    description: "How to prove you legally own a property in India — which documents establish ownership, how to handle disputes, and what to do if records are missing.",
    h1: "How to Prove Legal Ownership of a Property: Complete Guide for India",
    keywords: "prove property ownership India, property ownership documents India, legal title property",
    schemaType: "Article"
  },
  "property-title-search-india-find-locate-property-ownership": {
    title: "Property Title Search in India: How Buyers Can Find and Locate Property Ownership Before Buying",
    description: "Learn how to find and locate property ownership, verify the title chain, check the right records, and spot red flags before you buy property in India.",
    h1: "Property Title Search in India: How Buyers Can Find and Locate Property Ownership Before Buying",
    keywords: "property title search, find and locate property, find property by name, locate property ownership, property ownership search, property record search, title verification, land records lookup, check property before buying",
    schemaType: "BlogPosting"
  },
  "telangana-stamp-duty-registration-charges-all-deed-types": {
    title: "Stamp Duty & Registration Charges in Telangana 2026 | All Deed Types",
    description: "Current Telangana stamp duty, transfer duty and registration fee for sale, gift, GPA, mortgage, lease, partition, will and settlement deeds. Verified against IGRS.",
    h1: "Stamp Duty and Registration Charges in Telangana (2026): Rates for Every Deed Type",
    keywords: "telangana stamp duty, registration charges in telangana, stamp duty telangana 2026, sale deed registration charges telangana, gift deed stamp duty telangana",
    schemaType: "BlogPosting"
  },
  "telangana-market-value-check-online-2026": {
    title: "Telangana Market Value 2026: How to Check New Land & Flat Rates",
    description: "Telangana revised property market values from 5 June 2026. How to check the new land and apartment rates on the IGRS portal, how they are calculated, and what they mean for your stamp duty.",
    h1: "Market Value of Property in Telangana (2026): How to Check the New Rates After the June Revision",
    keywords: "telangana market value 2026, market value search telangana, igrs telangana market value, telangana land market value, flat market value hyderabad, telangana revised market values june 2026, stamp duty deficit challan telangana",
    schemaType: "BlogPosting"
  },
  "pattadar-passbook-telangana-bhu-bharati-download-correction": {
    title: "Pattadar Passbook Download Telangana: Bhu Bharati Guide",
    description: "Download a Pattadar Passbook in Telangana on Bhu Bharati by survey or passbook number, get a duplicate and fix errors. Dharani was replaced in 2025.",
    h1: "Pattadar Passbook Download in Telangana: Bhu Bharati Steps, Duplicate and Correction (2027)",
    keywords: "pattadar passbook, pattadar passbook download, patta passbook download telangana, patta passbook download, telangana pattadar passbook, bhu bharati passbook, passbook data correction",
    schemaType: "BlogPosting",
    quickAnswer: "Telangana land records moved from Dharani to Bhu Bharati on 14 April 2025. To download your Pattadar Passbook, go to bhubharati.telangana.gov.in, open Land Details Search, and search by survey number or passbook number. Passbooks issued under Dharani stay valid; new corrections and duplicates are handled on Bhu Bharati.",
    sources: [
      { name: "Bhu Bharati (Telangana land records)", url: "https://bhubharati.telangana.gov.in" }
    ]
  },
  "ap-freehold-land-registration-ban-lifted-2026": {
    title: "AP Freehold Land Registration Ban Lifted: 9 Lakh Acres",
    description: "Andhra Pradesh has reopened registration for about 9 lakh acres of freehold land. What changed, which lands are still barred, and how to check yours.",
    h1: "Andhra Pradesh Lifts the Freehold Land Registration Ban: What It Means for 9 Lakh Acres",
    keywords: "ap freehold land registration, freehold lands andhra pradesh, assigned land registration ap, ap assigned lands act 1977, webland freehold status, 22a prohibited list andhra pradesh, chukkala dotted lands ap, village service inam lands, d patta land sale ap, ap land registration 2026",
    schemaType: "BlogPosting"
  }
};
