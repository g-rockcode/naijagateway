/**
 * NaijaGateway — Unified Nigerian Portal Hub
 * Categorized Directory, Red Deadline Countdown Alerts (<=5 Days),
 * Daily Trusted News per Category, and Social Media Job/Application Poster Studio.
 */

const CATEGORIES = [
  {
    id: "all",
    name: "All Portals",
    shortName: "All Portals",
    icon: "🇳🇬",
    description: "Complete directory of verified Nigerian government and institutional portals."
  },
  {
    id: "identity",
    name: "Identity, Passport & Voters Registration",
    shortName: "Passport & Civic ID",
    icon: "🛂",
    description: "International Passports, NIN self-service, INEC Voter Registration (CVR), and civil registry."
  },
  {
    id: "education",
    name: "Education, Scholarships & NYSC",
    shortName: "Scholarships & NYSC",
    icon: "🎓",
    description: "NYSC mobilization portal, Federal & PTDF scholarships, NELFUND student loans, and JAMB/TRCN."
  },
  {
    id: "finance",
    name: "Loans, House Mortgages & Grants",
    shortName: "Mortgages & Loans",
    icon: "🏠",
    description: "Federal Mortgage Bank (FMBN) housing loans, Bank of Industry, SMEDAN, CrediCorp, and NIRSAL."
  },
  {
    id: "security",
    name: "Military, Paramilitary & Security Portals",
    shortName: "Army, Customs & Security",
    icon: "🛡️",
    description: "Nigerian Army, Civil Defence (NSCDC), Nigeria Customs, Navy, Air Force, Police, and EFCC."
  },
  {
    id: "transport",
    name: "Driving License & Vehicle Portals",
    shortName: "Driving License & FRSC",
    icon: "🚗",
    description: "National Driver's License (FRSC), plate number verification, and vehicle registration."
  },
  {
    id: "health",
    name: "Health Insurance & Medical Services",
    shortName: "Health & NHIA",
    icon: "🏥",
    description: "National Health Insurance Authority (NHIA), NAFDAC, NCDC, and medical professional portals."
  },
  {
    id: "business",
    name: "Business, Tax, Trade & Pensions",
    shortName: "Business, CAC & Tax",
    icon: "💼",
    description: "CAC company registration, FIRS TaxPro-Max, Nigeria Trade Hub, and PenCom."
  },
  {
    id: "sports",
    name: "Sports, Youth & National Institutes",
    shortName: "Sports & Youth",
    icon: "⚽",
    description: "Federal Ministry of Sports & Youth Development, NFF, NYIF youth investment, and NIS."
  },
  {
    id: "diaspora",
    name: "Diaspora & Consular Services",
    shortName: "Diaspora Hub",
    icon: "🌍",
    description: "NIDCOM diaspora portal, BVN diaspora enrollment, diaspora housing mortgages, and e-Visas."
  }
];

// ============================================================================
// Trusted Daily News Feed Segregated Across All 9 Categories
// Sources: Punch Newspaper, TVC News, NTA News, Daily Times, BBC News Nigeria, CNN Africa, Channels TV
// ============================================================================
const DAILY_CATEGORY_NEWS = [
  // IDENTITY
  {
    id: "news-id-1",
    category: "identity",
    source: "Punch Newspaper",
    sourceClass: "source-punch",
    sourceUrl: "https://punchng.com",
    timeAgo: "2 hours ago",
    headline: "NIS rolls out contactless International Passport renewal across UK, US, Canada & Europe",
    summary: "Nigerians in the diaspora and local applicants can now upload ICAO-compliant photos on the NIS portal to fast-track passport booklet renewals without middlemen."
  },
  {
    id: "news-id-2",
    category: "identity",
    source: "NTA News",
    sourceClass: "source-nta",
    sourceUrl: "https://nta.ng",
    timeAgo: "4 hours ago",
    headline: "INEC announces final 5-day window for Continuous Voter Registration (CVR) & PVC transfer",
    summary: "Eligible voters who recently relocated or turned 18 are urged to complete online pre-registration on cvr.inecnigeria.org before the phase deadline."
  },
  {
    id: "news-id-3",
    category: "identity",
    source: "TVC News",
    sourceClass: "source-tvc",
    sourceUrl: "https://www.tvcnews.tv",
    timeAgo: "Today",
    headline: "NIMC upgrades self-service portal for faster NIN date-of-birth and name modifications",
    summary: "Applicants with NPC birth attestations can now track NIN record updates online to resolve bank and passport mismatches."
  },

  // EDUCATION, SCHOLARSHIPS & NYSC
  {
    id: "news-edu-1",
    category: "education",
    source: "Punch Newspaper",
    sourceClass: "source-punch",
    sourceUrl: "https://punchng.com",
    timeAgo: "1 hour ago",
    headline: "NYSC sets 4-day deadline for Prospective Corps Members & Foreign-Trained mobilization",
    summary: "Graduates on the approved Senate List and foreign-trained Nigerians have 4 days left to complete biometric capture on portal.nysc.org.ng."
  },
  {
    id: "news-edu-2",
    category: "education",
    source: "BBC News Nigeria",
    sourceClass: "source-bbc",
    sourceUrl: "https://www.bbc.com/news/topics/c50znx8v848t",
    timeAgo: "3 hours ago",
    headline: "PTDF Overseas & Local MSc/PhD Scholarship portal enters final 2 days of submission",
    summary: "Thousands of Nigerian engineering and science graduates rush to complete their Statement of Purpose uploads on scholarship.ptdf.gov.ng."
  },
  {
    id: "news-edu-3",
    category: "education",
    source: "Daily Times",
    sourceClass: "source-dailytimes",
    sourceUrl: "https://dailytimesng.com",
    timeAgo: "Today",
    headline: "NELFUND disburses institutional tuition fees and monthly stipends to additional state universities",
    summary: "Students in federal and state tertiary institutions can still apply for interest-free loans on nelf.gov.ng using their JAMB and NIN details."
  },

  // FINANCE, LOANS & MORTGAGES
  {
    id: "news-fin-1",
    category: "finance",
    source: "TVC News",
    sourceClass: "source-tvc",
    sourceUrl: "https://www.tvcnews.tv",
    timeAgo: "2 hours ago",
    headline: "FMBN expands 6% National Housing Fund & Diaspora Mortgage ceiling up to ₦50 Million",
    summary: "Contributors at home and Nigerians in the diaspora can now subscribe to Rent-to-Own and NHF housing estates nationwide."
  },
  {
    id: "news-fin-2",
    category: "finance",
    source: "CNN Africa",
    sourceClass: "source-cnn",
    sourceUrl: "https://edition.cnn.com/world/africa",
    timeAgo: "5 hours ago",
    headline: "Bank of Industry (BOI) & SMEDAN open single-digit MSME intervention window (5 days left)",
    summary: "Small businesses with valid CAC and SMEDAN SUIN certificates have 5 days remaining to submit equipment financing applications for the current batch."
  },

  // MILITARY, PARAMILITARY & SECURITY
  {
    id: "news-sec-1",
    category: "security",
    source: "NTA News",
    sourceClass: "source-nta",
    sourceUrl: "https://nta.ng",
    timeAgo: "1 hour ago",
    headline: "Nigerian Army issues 3-day closing notice for online Regular Recruits & DSSC portal",
    summary: "Army Headquarters reminds applicants that enlistment on recruitment.army.mil.ng is 100% free and warns against fraudulent WhatsApp shortlist agents."
  },
  {
    id: "news-sec-2",
    category: "security",
    source: "Channels TV",
    sourceClass: "source-channels",
    sourceUrl: "https://www.channelstv.com",
    timeAgo: "3 hours ago",
    headline: "CDCFIB & Nigeria Customs Service (NCS) release CBT screening schedule for paramilitary applicants",
    summary: "Shortlisted candidates for Civil Defence (NSCDC) and Nigeria Customs Service are advised to verify their exam centres strictly via official portals."
  },

  // TRANSPORT & DRIVING LICENSE
  {
    id: "news-trans-1",
    category: "transport",
    source: "Punch Newspaper",
    sourceClass: "source-punch",
    sourceUrl: "https://punchng.com",
    timeAgo: "3 hours ago",
    headline: "FRSC clears backlog of National Driver's Licenses and launches instant DLC capture booking",
    summary: "Motorists applying for 3-year or 5-year renewals on nigeriadriverslicence.org can now select express biometric capture slots nationwide."
  },
  {
    id: "news-trans-2",
    category: "transport",
    source: "Daily Times",
    sourceClass: "source-dailytimes",
    sourceUrl: "https://dailytimesng.com",
    timeAgo: "Today",
    headline: "Vehicle buyers urged to verify number plates on FRSC NVIS portal before payment",
    summary: "The free online NVIS verification tool helps Nigerians confirm genuine plate assignments and avoid cloned vehicles."
  },

  // HEALTH INSURANCE & MEDICAL
  {
    id: "news-hlt-1",
    category: "health",
    source: "BBC News Nigeria",
    sourceClass: "source-bbc",
    sourceUrl: "https://www.bbc.com/news/topics/c50znx8v848t",
    timeAgo: "4 hours ago",
    headline: "NHIA records surge in Diaspora Nigerians sponsoring GIFSHIP health insurance for parents at home",
    summary: "Through the National Health Insurance Authority GIFSHIP package, families gain cashless access to accredited teaching and private hospitals."
  },
  {
    id: "news-hlt-2",
    category: "health",
    source: "TVC News",
    sourceClass: "source-tvc",
    sourceUrl: "https://www.tvcnews.tv",
    timeAgo: "Today",
    headline: "NAFDAC extends discounted MSME product registration window — 4 days left for current cohort",
    summary: "Small food, beverage, and cosmetic producers can complete online NAPAMS registration at subsidized tariff rates this week."
  },

  // BUSINESS, TAX & PENSIONS
  {
    id: "news-biz-1",
    category: "business",
    source: "Daily Times",
    sourceClass: "source-dailytimes",
    sourceUrl: "https://dailytimesng.com",
    timeAgo: "2 hours ago",
    headline: "PenCom approves over ₦60bn in 25% RSA pension balances for workers' residential house mortgages",
    summary: "Contributors with 5+ years of pension savings can apply through their PFA to fund their home equity contribution."
  },
  {
    id: "news-biz-2",
    category: "business",
    source: "Punch Newspaper",
    sourceClass: "source-punch",
    sourceUrl: "https://punchng.com",
    timeAgo: "5 hours ago",
    headline: "FIRS reminds companies of 5-day deadline for TaxPro-Max annual returns & e-TCC renewal",
    summary: "Businesses bidding for federal contracts can generate instant electronic Tax Clearance Certificates on taxpromax.firs.gov.ng."
  },

  // SPORTS & YOUTH
  {
    id: "news-spt-1",
    category: "sports",
    source: "CNN Africa",
    sourceClass: "source-cnn",
    sourceUrl: "https://edition.cnn.com/world/africa",
    timeAgo: "3 hours ago",
    headline: "Nigeria Youth Investment Fund (NYIF) & National Sports Commission open talent and grant portal (3 days left)",
    summary: "Young Nigerian athletes, coaches, and youth-led enterprises aged 18–35 have 3 days left to submit applications for the current grant batch."
  },
  {
    id: "news-spt-2",
    category: "sports",
    source: "TVC News",
    sourceClass: "source-tvc",
    sourceUrl: "https://www.tvcnews.tv",
    timeAgo: "Today",
    headline: "NFF & National Institute for Sports (NIS) announce new CAF/NFF coaching license intake",
    summary: "Grassroots football coaches and sports administrators can verify accredited training dates on thenff.com."
  },

  // DIASPORA & CONSULAR
  {
    id: "news-dia-1",
    category: "diaspora",
    source: "BBC News Nigeria",
    sourceClass: "source-bbc",
    sourceUrl: "https://www.bbc.com/news/topics/c50znx8v848t",
    timeAgo: "1 hour ago",
    headline: "NIDCOM &FMBN host Diaspora Investment and Housing Mortgage Registration (4 days to cutoff)",
    summary: "Nigerians living abroad can register on nidcom.gov.ng to participate in the Diaspora Smart City housing allocation and investment summit."
  },
  {
    id: "news-dia-2",
    category: "diaspora",
    source: "NTA News",
    sourceClass: "source-nta",
    sourceUrl: "https://nta.ng",
    timeAgo: "Today",
    headline: "CBN & NIBSS launch Non-Resident Nigerian (NRN) digital BVN platform for diaspora accounts",
    summary: "Nigerians abroad can now obtain or link their BVN remotely without visiting physical embassy queues."
  }
];

// ============================================================================
// Official Nigerian Portals Database
// Includes `daysLeft` (<= 5 triggers the Red Closing Soon Notice Tag)
// and `posterRole` / `posterHeadline` for the Social Media Poster Designer
// ============================================================================
const INITIAL_PORTALS = [
  // ============================================================================
  // 1. IDENTITY, PASSPORT & VOTERS REGISTRATION
  // ============================================================================
  {
    id: "nis-passport",
    title: "Nigeria International Passport Portal",
    acronym: "NIS",
    agencyFull: "Nigeria Immigration Service",
    category: "identity",
    url: "https://passport.immigration.gov.ng",
    domain: "passport.immigration.gov.ng",
    description: "Apply for a new Nigerian International e-Passport, renew an expired passport (at home or contactless in the diaspora), pay statutory fees online, and book biometric capture appointments.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Statutory Fee (32p / 64p)",
    windowStatus: "Open 24/7 Online",
    daysLeft: null,
    posterType: "APPLICATION OPEN",
    posterSubtitle: "Fresh e-Passport & Contactless Diaspora Renewal",
    popularRank: 1,
    keywords: ["passport", "international passport", "immigration", "visa", "renewal", "nis", "travel", "biometrics"],
    requirements: [
      "Valid 11-digit National Identification Number (NIN) with matching name & Date of Birth",
      "Birth Certificate (from NPC) or Declaration of Age (for fresh applicants)",
      "Local Government Certificate of Origin (for fresh applications)",
      "ICAO-compliant digital passport photograph (for contactless renewal)",
      "Old passport booklet data page (for renewals)"
    ],
    steps: [
      "Visit passport.immigration.gov.ng and select Apply from Nigeria or Apply from Outside Nigeria (Diaspora).",
      "Enter your NIN to validate your identity against NIMC records.",
      "Select booklet type (32-page 5-year or 64-page 10-year) and processing centre/embassy.",
      "Pay exclusively online via the integrated payment gateway and print your payment receipt.",
      "Schedule your biometric capture date (or complete contactless renewal via the NIS mobile app)."
    ],
    proTip: "Your name order and Date of Birth on your NIN MUST match exactly what you want on your passport before you pay."
  },
  {
    id: "inec-cvr",
    title: "Nigeria Voters Registration Portal (INEC CVR)",
    acronym: "INEC",
    agencyFull: "Independent National Electoral Commission",
    category: "identity",
    url: "https://cvr.inecnigeria.org",
    domain: "cvr.inecnigeria.org",
    description: "Pre-register as a new Nigerian voter, transfer your polling unit to a new neighborhood/state, replace damaged or lost Permanent Voter's Cards (PVC), and check your voter status.",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% Free",
    windowStatus: "Current CVR Phase Closing in 5 Days",
    daysLeft: 5,
    deadlineNote: "Current Continuous Voter Registration (CVR) online pre-registration phase closes in 5 days!",
    posterType: "CLOSING IN 5 DAYS",
    posterSubtitle: "Continuous Voter Registration (CVR) & PVC Transfer",
    popularRank: 2,
    keywords: ["voter", "voters registration", "pvc", "inec", "election", "polling unit", "vote"],
    requirements: [
      "Must be a Nigerian citizen aged 18 years or older",
      "Active email address and Nigerian phone number",
      "Existing Voter Identification Number (VIN) if transferring polling unit or replacing PVC",
      "Clear passport photograph for online pre-registration"
    ],
    steps: [
      "Visit cvr.inecnigeria.org and create a free portal account.",
      "Select 'New Voter Pre-Registration', 'Voter Review', or 'Transfer of Registered Voter'.",
      "Fill in your biodata, upload required supporting photos, and choose your preferred Polling Unit.",
      "Schedule an appointment for physical fingerprint capture at an INEC centre."
    ],
    proTip: "Never register twice! If you registered years ago and moved cities, use the 'Voter Transfer' option instead of starting a new registration."
  },
  {
    id: "nimc-selfservice",
    title: "NIN Self-Service & Modification Portal",
    acronym: "NIMC",
    agencyFull: "National Identity Management Commission",
    category: "identity",
    url: "https://selfservicemodification.nimc.gov.ng",
    domain: "nimc.gov.ng",
    description: "Official portal for modifying National Identification Number (NIN) details (name, date of birth, phone number, address), checking NIN enrollment centres, and downloading improved NIN slips.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Verification Free / Mod Fee",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "OFFICIAL PORTAL OPEN",
    posterSubtitle: "Online NIN Modification & Digital Slip Download",
    popularRank: 5,
    keywords: ["nin", "nimc", "national id", "modification", "date of birth", "name correction"],
    requirements: [
      "11-digit National Identification Number (NIN)",
      "NPC Birth Certificate or Gazette + Sworn Affidavit (for Date of Birth / Name changes)",
      "Active phone number linked to your NIN"
    ],
    steps: [
      "Log in to the official NIMC Self-Service Modification portal with your NIN.",
      "Select the field you wish to update (Name, Date of Birth, Address, or Phone).",
      "Pay the statutory NIMC modification fee directly via Remita/portal.",
      "Upload supporting legal documents and download your updated NIN slip once approved."
    ],
    proTip: "Date of Birth on NIN can only be modified ONCE in a lifetime and requires an official National Population Commission (NPC) birth certificate."
  },
  {
    id: "npc-attestation",
    title: "NPC Birth Certificate & Age Attestation Portal",
    acronym: "NPC",
    agencyFull: "National Population Commission",
    category: "identity",
    url: "https://birthattestation.com",
    domain: "nationalpopulation.gov.ng",
    description: "Register births digitally or apply for an official NPC Birth Attestation Certificate required by NIS for passports, NIMC for NIN corrections, and embassies.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Statutory Processing Fee",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "APPLICATION OPEN",
    posterSubtitle: "Digital Birth Registration & Age Attestation Certificate",
    popularRank: 16,
    keywords: ["birth certificate", "npc", "declaration of age", "birth attestation", "population"],
    requirements: [
      "Applicant's valid NIN",
      "Court Affidavit of Birth / Age Declaration",
      "Parents' details (full names, state/LGA of origin)"
    ],
    steps: [
      "Log in with your NIN to auto-populate your primary identity data.",
      "Fill in birth place and parental details and upload your sworn court affidavit.",
      "Complete payment and select your nearest NPC state office for endorsement/download."
    ],
    proTip: "Court affidavits alone are no longer accepted for NIN Date of Birth modification; you must obtain the NPC Birth Attestation."
  },

  // ============================================================================
  // 2. EDUCATION, SCHOLARSHIPS & NYSC
  // ============================================================================
  {
    id: "nysc-portal",
    title: "NYSC Integrated Mobilization Portal",
    acronym: "NYSC",
    agencyFull: "National Youth Service Corps",
    category: "education",
    url: "https://portal.nysc.org.ng",
    domain: "portal.nysc.org.ng",
    description: "Official portal for Prospective Corps Members (PCMs) — Nigerian and foreign-trained graduates — to register for mobilization, print Call-Up letters, apply for relocation, or obtain Exemption Certificates.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Optional Online Call-Up (~₦3,000)",
    windowStatus: "Stream Registration Closing in 4 Days",
    daysLeft: 4,
    deadlineNote: "Online registration for Prospective Corps Members (Local & Foreign-Trained) closes in 4 days!",
    posterType: "MOBILIZATION OPEN",
    posterSubtitle: "NYSC Online Registration for Local & Foreign-Trained Graduates",
    popularRank: 3,
    keywords: ["nysc", "youth service", "corpers", "call up letter", "mobilization", "senate list", "foreign trained"],
    requirements: [
      "Name on Institution's Senate/Academic Board Approved List (or Foreign-Trained documents)",
      "JAMB Admission Letter & Matriculation Number",
      "Valid NIN and white-background passport photograph",
      "Degree/HND Certificate, Transcript, and International Passport data page (for Foreign-Trained graduates)"
    ],
    steps: [
      "Check the Senate List on portal.nysc.org.ng using your Institution, Matric Number, and Surname.",
      "Click 'Mobilization Batch Registration' while the portal window is open.",
      "Verify your NIN and capture biometrics using an accredited digital fingerprint scanner.",
      "Foreign-trained graduates upload degree certificates, transcripts, WAEC/NECO, and passport stamps.",
      "Log back in to print your Green Card and Call-Up Letter."
    ],
    proTip: "Foreign-trained graduates from the diaspora should ensure their university is accredited in the host country and upload clear entry/exit visa pages."
  },
  {
    id: "ptdf-scholarship",
    title: "PTDF Overseas & Local Scholarship Portal (MSc & PhD)",
    acronym: "PTDF",
    agencyFull: "Petroleum Technology Development Fund",
    category: "education",
    url: "https://scholarship.ptdf.gov.ng",
    domain: "scholarship.ptdf.gov.ng",
    description: "Fully-funded MSc and PhD scholarships in the UK, Germany, France, Malaysia, and Nigerian federal universities for Nigerian graduates in engineering, computing, renewable energy, and geosciences.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free (Fully Funded Award)",
    windowStatus: "Closing in 2 Days!",
    daysLeft: 2,
    deadlineNote: "URGENT: PTDF Overseas & Local MSc/PhD Scholarship portal closes in 2 days!",
    posterType: "SCHOLARSHIP OPEN",
    posterSubtitle: "Fully-Funded Overseas & Local MSc / PhD Scholarships",
    popularRank: 4,
    keywords: ["ptdf", "scholarship", "masters", "phd", "overseas scholarship", "oil and gas", "engineering"],
    requirements: [
      "Minimum of Second Class Upper (2:1) or 2:2 with relevant industry experience",
      "NYSC Discharge or Exemption Certificate",
      "5 O'Level credits including English Language and Mathematics",
      "Statement of Purpose (for MSc) or Research Proposal (for PhD) + NIN verification"
    ],
    steps: [
      "Create an applicant account at scholarship.ptdf.gov.ng and verify your NIN.",
      "Choose either Overseas Scholarship Scheme (OSS) or Local Scholarship Scheme (LSS).",
      "Upload degree certificates, transcripts, NYSC discharge certificate, and Local Government identification.",
      "Submit your Statement of Purpose or PhD Research Proposal before the 48-hour cutoff."
    ],
    proTip: "Verify your NIN on the PTDF portal first before filling the application, as name mismatches automatically disqualify applications."
  },
  {
    id: "nelfund-loan",
    title: "NELFUND Nigerian Student Loan Portal",
    acronym: "NELFUND",
    agencyFull: "Nigerian Education Loan Fund",
    category: "education",
    url: "https://nelf.gov.ng",
    domain: "nelf.gov.ng",
    description: "Interest-free Federal Government student loan portal covering 100% of institutional tuition charges plus monthly upkeep stipends for students in Nigerian public universities, polytechnics, and colleges of education.",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% Free (0% Interest Loan)",
    windowStatus: "Open for Federal & State Tertiary Students",
    daysLeft: null,
    posterType: "STUDENT LOAN OPEN",
    posterSubtitle: "100% Tuition Coverage + Monthly Upkeep Allowance",
    popularRank: 5,
    keywords: ["student loan", "nelfund", "scholarship", "school fees", "tuition", "upkeep", "university loan", "loaning"],
    requirements: [
      "JAMB Admission Number and Matriculation Number",
      "Student's data uploaded by their institution onto the NELFUND Student Verification System",
      "Valid NIN and BVN (Bank Verification Number)",
      "Student's personal bank account number (for monthly upkeep disbursement)"
    ],
    steps: [
      "Visit nelf.gov.ng and click 'Apply Now' to create a student profile.",
      "Verify your identity using your NIN, BVN, and JAMB registration details.",
      "Confirm your institution and matriculation number (auto-verified against your school's database).",
      "Upload your admission letter and student ID/school fees invoice.",
      "Select whether you also want the monthly upkeep allowance in addition to institutional fees."
    ],
    proTip: "Repayment only begins two years AFTER completing your NYSC, and only once you are gainfully employed or self-employed."
  },
  {
    id: "fsb-scholarship",
    title: "Federal Scholarship Board (BEA & Nigerian Awards)",
    acronym: "FSB",
    agencyFull: "Federal Ministry of Education — Federal Scholarship Board",
    category: "education",
    url: "https://education.gov.ng/federal-scholarship-board/",
    domain: "education.gov.ng",
    description: "Access Federal Government Bilateral Educational Agreement (BEA) scholarships to study abroad, Nigerian Award (NA) scholarships for local undergraduate/postgraduate students, and Commonwealth Scholarships.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free Application",
    windowStatus: "Annual Scholarship Window Open",
    daysLeft: null,
    posterType: "SCHOLARSHIP OPEN",
    posterSubtitle: "Federal Bilateral (BEA) & Nigerian Tertiary Scholarships",
    popularRank: 6,
    keywords: ["scholarship", "federal scholarship", "bea", "commonwealth", "study abroad", "undergraduate scholarship", "postgraduate"],
    requirements: [
      "5 Distinctions (As & Bs) in WAEC/WASSCE including English and Mathematics (for BEA undergraduate)",
      "Minimum CGPA of 4.0/5.0 or Second Class Upper (for Nigerian Award / Postgraduate)",
      "Admission letter / ID card from a recognized Nigerian university (for local awards)",
      "State of Origin Indigene Certificate and NIN"
    ],
    steps: [
      "Visit the Federal Ministry of Education / Federal Scholarship Board portal.",
      "Select the scholarship scheme (BEA Overseas, Nigerian Award, or Commonwealth).",
      "Complete the online form and upload scanned copies of your academic transcripts/WAEC results.",
      "Select your CBT examination centre in your geopolitical zone and print your photocard."
    ],
    proTip: "Federal Scholarship Board applications and CBT exams are completely FREE. Reject anyone asking for money to 'slot' your name."
  },
  {
    id: "jamb-efacility",
    title: "JAMB e-Facility & CAPS Admission Portal",
    acronym: "JAMB",
    agencyFull: "Joint Admissions and Matriculation Board",
    category: "education",
    url: "https://efacility.jamb.gov.ng",
    domain: "efacility.jamb.gov.ng",
    description: "Check UTME/Direct Entry admission status on CAPS, print original JAMB Admission Letters and Result Slips, apply for JAMB Regularization (required for NYSC), and change courses/institutions.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Free CAPS Check / Statutory Fees",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "PORTAL ACTIVE",
    posterSubtitle: "JAMB CAPS Admission Acceptance & NYSC Regularization",
    popularRank: 11,
    keywords: ["jamb", "caps", "utme", "admission letter", "regularization", "university", "school"],
    requirements: [
      "JAMB Registration Number and registered email address",
      "JAMB Profile Code (generated by sending NIN to 55019 or 66019)"
    ],
    steps: [
      "Log in at efacility.jamb.gov.ng with your registered email and password.",
      "Click 'Access my CAPS' to accept or reject university/polytechnic admission offers.",
      "Use 'Print Admission Letter' or 'Late Application (Regularization)' if preparing for NYSC."
    ],
    proTip: "Every graduate whose admission was not originally on JAMB CAPS must complete 'JAMB Regularization' here before NYSC mobilization."
  },

  // ============================================================================
  // 3. LOANS, HOUSE MORTGAGES & GRANTS
  // ============================================================================
  {
    id: "fmbn-mortgage",
    title: "Federal Mortgage Bank of Nigeria (NHF & Diaspora Mortgage)",
    acronym: "FMBN",
    agencyFull: "Federal Mortgage Bank of Nigeria",
    category: "finance",
    url: "https://www.fmbn.gov.ng",
    domain: "fmbn.gov.ng",
    description: "Official Nigerian government house mortgage platform. Access National Housing Fund (NHF) single-digit (6%) home mortgages up to ₦50M, Rent-to-Own housing schemes, Home Renovation Loans, and the Diaspora NHF Mortgage.",
    diasporaReady: true,
    isFree: false,
    costLabel: "6% – 9% Single-Digit Mortgage",
    windowStatus: "Open to NHF Contributors & Diaspora",
    daysLeft: null,
    posterType: "MORTGAGE WINDOW OPEN",
    posterSubtitle: "6% NHF Home Mortgage & Rent-To-Own Housing Scheme",
    popularRank: 4,
    keywords: ["mortgage", "house mortgage", "housing", "fmbn", "nhf", "loan", "loaning", "real estate", "rent to own", "diaspora mortgage"],
    requirements: [
      "NHF Registration Number and minimum of 6 months contribution (or Diaspora NHF contribution for 12 months)",
      "Accredited Primary Mortgage Bank (PMB) account to package the loan application",
      "Valid title document (Certificate of Occupancy / Registered Deed) for the property being purchased",
      "3 years Tax Clearance Certificate and payslips/proof of income"
    ],
    steps: [
      "Visit fmbn.gov.ng or dial *219# to check your NHF contribution status.",
      "Choose your preferred housing product: Individual NHF Mortgage Loan, Rent-to-Own, Construction Loan, or Diaspora NHF Mortgage.",
      "For NHF Mortgage: Apply through any FMBN-accredited Primary Mortgage Bank (PMB) with the property title documents.",
      "For Rent-to-Own: Select an FMBN-funded housing estate in your desired state and submit your application form."
    ],
    proTip: "Nigerians in the Diaspora can now get up to ₦50 Million at 9% interest for up to 10 years to buy or build a home in Nigeria via the FMBN Diaspora Mortgage."
  },
  {
    id: "boi-loans",
    title: "Bank of Industry (BOI) SME & Graduate Intervention Loans",
    acronym: "BOI",
    agencyFull: "Bank of Industry Nigeria",
    category: "finance",
    url: "https://www.boi.ng",
    domain: "boi.ng",
    description: "Apply for single-digit business loans, MSME intervention funds, Graduate Entrepreneurship Fund (GEF) for NYSC members, Youth Ignite, and Presidential Conditional Grants & Manufacturing loans.",
    diasporaReady: true,
    isFree: true,
    costLabel: "Free Online Application",
    windowStatus: "Current MSME Tranche Closing in 5 Days",
    daysLeft: 5,
    deadlineNote: "Current BOI MSME & Graduate Entrepreneurship batch closes in 5 days!",
    posterType: "FUNDING WINDOW OPEN",
    posterSubtitle: "Single-Digit MSME & Graduate Business Intervention Loans",
    popularRank: 7,
    keywords: ["boi", "bank of industry", "business loan", "loaning", "grant", "sme", "manufacturing", "youth loan"],
    requirements: [
      "CAC Business Name or Limited Liability Company Registration",
      "BVN and NIN of business proprietors/directors",
      "Business Plan and Proforma Invoice for equipment (for industrial/SME loans)",
      "Tax Identification Number (TIN) and SMEDAN Certificate"
    ],
    steps: [
      "Visit boi.ng and click 'Apply for a Loan' to access the BOI Online Loan Application Portal.",
      "Register an account and select the appropriate fund (Micro, SME, Youth/NYSC, or Large Enterprise).",
      "Upload CAC documents, financial statements/business plan, and equipment invoices.",
      "Track your loan appraisal progress directly on the dashboard."
    ],
    proTip: "BOI loans are strictly for productive equipment and working capital — not for trading imported finished goods."
  },
  {
    id: "fha-housing",
    title: "Federal Housing Authority (FHA) Estates & Diaspora City",
    acronym: "FHA",
    agencyFull: "Federal Housing Authority",
    category: "finance",
    url: "https://fha.gov.ng",
    domain: "fha.gov.ng",
    description: "Explore and subscribe to Federal Government mass housing estates, Renewed Hope Housing units, and the FHA Diaspora Smart City housing initiatives across Nigeria.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Outright or Mortgage Installment",
    windowStatus: "Open for Subscriptions",
    daysLeft: null,
    posterType: "HOUSING ALLOCATION OPEN",
    posterSubtitle: "Federal Mass Housing & Diaspora Smart City Subscriptions",
    popularRank: 15,
    keywords: ["fha", "federal housing", "mortgage", "house", "buy house", "estate", "diaspora city"],
    requirements: [
      "Valid Nigerian ID (NIN, International Passport, or Driver's License)",
      "Completed FHA Housing Allocation Application Form",
      "Proof of income or Mortgage pre-qualification from FHA Mortgage Bank"
    ],
    steps: [
      "Browse available estates and ongoing housing developments on fha.gov.ng.",
      "Select the state and house typology (1, 2, 3-bedroom bungalows/terraces/duplexes).",
      "Apply via FHA or FHA Mortgage Bank Limited for structured mortgage payment plans."
    ],
    proTip: "Always verify land/house allocations directly through FHA headquarters or official zonal offices listed on fha.gov.ng."
  },
  {
    id: "credicorp-credit",
    title: "CREDICORP Nigerian Consumer Credit Portal",
    acronym: "CREDICORP",
    agencyFull: "Nigerian Consumer Credit Corporation",
    category: "finance",
    url: "https://credicorp.ng",
    domain: "credicorp.ng",
    description: "Federal Government consumer credit scheme enabling working Nigerians to access affordable credit/loans for solar home systems, compressed natural gas (CNG) vehicle conversions, locally assembled vehicles, and household needs.",
    diasporaReady: false,
    isFree: true,
    costLabel: "Free Application / Low-Rate Credit",
    windowStatus: "Open for Civil Servants & Private Workers",
    daysLeft: null,
    posterType: "CREDIT SCHEME OPEN",
    posterSubtitle: "Federal Consumer Credit for Solar, Mobility & Household Needs",
    popularRank: 8,
    keywords: ["loan", "loaning", "credit", "credicorp", "consumer credit", "federal loan", "salary loan"],
    requirements: [
      "Bank Verification Number (BVN) and National Identification Number (NIN)",
      "Verifiable monthly income (IPPIS for federal workers, state payroll, or private sector salary)",
      "Active bank account and phone number"
    ],
    steps: [
      "Visit credicorp.ng and select 'Apply for Credit' or choose a Participating Financial Institution (PFI).",
      "Enter your NIN, BVN, and employment details for automated credit scoring.",
      "Select the credit purpose and receive disbursement via partner banks."
    ],
    proTip: "CREDICORP works through Participating Financial Institutions (PFIs) and never asks for an upfront 'processing fee' into a personal account."
  },
  {
    id: "smedan-portal",
    title: "SMEDAN MSME Registration & Grants Portal",
    acronym: "SMEDAN",
    agencyFull: "Small and Medium Enterprises Development Agency of Nigeria",
    category: "finance",
    url: "https://smedanregister.ng",
    domain: "smedan.gov.ng",
    description: "Obtain your free official SMEDAN Unique Identification Number (SUIN) certificate to unlock Federal Government MSME grants, low-interest loans, and capacity-building programs.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free SMEDAN Certificate",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "GRANT REGISTRATION OPEN",
    posterSubtitle: "Free SMEDAN MSME Registration & Conditional Grant Access",
    popularRank: 14,
    keywords: ["smedan", "grant", "small business", "loan", "msme", "suin", "entrepreneur"],
    requirements: [
      "Business details (registered with CAC or informal micro-enterprise)",
      "Owner's NIN/BVN, phone number, and email address"
    ],
    steps: [
      "Go to smedanregister.ng and fill out your business profile.",
      "Submit your contact and sector details.",
      "Instantly download your SMEDAN Unique Identification Number (SUIN) certificate for free."
    ],
    proTip: "Most Federal Government small business grants and Bank of Industry micro-funds require a SMEDAN registration certificate."
  },

  // ============================================================================
  // 4. MILITARY, PARAMILITARY & SECURITY PORTALS
  // ============================================================================
  {
    id: "nigerian-army",
    title: "Nigerian Army Recruitment Portal (DSSC, SSC & RRI)",
    acronym: "NA",
    agencyFull: "Nigerian Army Headquarters",
    category: "security",
    url: "https://recruitment.army.mil.ng",
    domain: "recruitment.army.mil.ng",
    description: "Official recruitment portal of the Nigerian Army for Regular Recruits Intake (RRI) for non-tradesmen/tradesmen and Short Service Combatant (SSC) / Direct Short Service Commission (DSSC) for graduates.",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% FREE Recruitment",
    windowStatus: "Portal Closing in 3 Days!",
    daysLeft: 3,
    deadlineNote: "URGENT: Nigerian Army online recruitment portal closes in 3 days! Application is 100% FREE.",
    posterType: "RECRUITMENT OPEN",
    posterSubtitle: "Nigerian Army Regular Recruits & Short Service Commission",
    popularRank: 2,
    keywords: ["army", "nigerian army", "soldier", "military", "recruitment", "dssc", "ssc", "rri"],
    requirements: [
      "Nigerian citizen by birth with valid NIN and State of Origin Certificate",
      "Minimum of 4 credits in maximum of 2 sittings (WASSCE/NECO/NABTEB) for Regular Recruits",
      "BSc/HND (minimum Second Class Lower / Lower Credit) + NYSC Certificate for SSC/DSSC Officers",
      "Age: 18–22 years (Non-Tradesmen), 18–26 years (Tradesmen), 23–27/30 years (Officers); Height: min 1.68m (M), 1.65m (F)"
    ],
    steps: [
      "Visit recruitment.army.mil.ng and create an account with your email and NIN.",
      "Complete the online application form and upload your passport photo, educational certificates, and indigene letter.",
      "Print your Guarantors Form and Photo Card before the 3-day deadline to present at the State Screening Centre."
    ],
    proTip: "Nigerian Army recruitment is 100% FREE. The official domain is strictly '.army.mil.ng' — ignore any WhatsApp message asking you to pay for medicals or shortlist."
  },
  {
    id: "nscdc-civil-defense",
    title: "Nigeria Security & Civil Defence Corps (NSCDC / CDCFIB) Portal",
    acronym: "NSCDC",
    agencyFull: "Nigeria Security and Civil Defence Corps",
    category: "security",
    url: "https://cdcfib.career",
    domain: "cdcfib.career / nscdc.gov.ng",
    description: "Official recruitment and institutional portal for the Nigeria Security and Civil Defence Corps (NSCDC) managed jointly with the Civil Defence, Correctional, Fire and Immigration Services Board (CDCFIB).",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% FREE Recruitment",
    windowStatus: "CDCFIB Verification Closing in 5 Days",
    daysLeft: 5,
    deadlineNote: "CDCFIB / NSCDC applicant document upload & CBT verification closes in 5 days!",
    posterType: "RECRUITMENT OPEN",
    posterSubtitle: "Civil Defence (NSCDC) & Paramilitary Career Enlistment",
    popularRank: 5,
    keywords: ["civil defense", "civil defence", "nscdc", "cdcfib", "paramilitary", "security", "fire service", "immigration recruitment"],
    requirements: [
      "Nigerian citizenship by birth and valid NIN",
      "WASSCE/NECO/GCE with 5 credits including English and Mathematics (for Inspectorate/Assistant cadres)",
      "HND/Bachelor's Degree + NYSC Discharge/Exemption Certificate (for Superintendent cadre)",
      "Height not less than 1.65m for males and 1.60m for females; medically and physically fit"
    ],
    steps: [
      "Visit cdcfib.career (the unified board portal for NSCDC, NIS, FFS, and NCoS) or nscdc.gov.ng.",
      "Select the Nigeria Security and Civil Defence Corps (NSCDC) recruitment stream.",
      "Fill in your NIN, academic qualifications, and state of origin.",
      "Print the Referee/Guarantor form and monitor your application status for CBT and physical screening dates."
    ],
    proTip: "All four Interior Ministry paramilitary agencies (Civil Defence, Immigration, Fire Service, and Correctional Service) recruit strictly via cdcfib.career."
  },
  {
    id: "nigeria-customs",
    title: "Nigeria Customs Service (NCS) Recruitment & Trade Portal",
    acronym: "NCS",
    agencyFull: "Nigeria Customs Service",
    category: "security",
    url: "https://customs.gov.ng",
    domain: "customs.gov.ng",
    description: "Official gateway for the Nigeria Customs Service: access the NCS e-Recruitment portal, B'Odogwu Unified Customs Management System, e-Auction portal, and vehicle customs duty verification.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free Recruitment / Official Tariffs",
    windowStatus: "Portal Active 24/7",
    daysLeft: null,
    posterType: "RECRUITMENT & TRADE HUB",
    posterSubtitle: "Nigeria Customs Service Career Portal & Vehicle Duty Verification",
    popularRank: 4,
    keywords: ["custom", "customs", "nigeria custom", "ncs", "tariff", "clearing", "recruitment", "auction", "vehicle duty"],
    requirements: [
      "For Recruitment: Nigerian citizen by birth, NIN, O'Level/ND/HND/BSc + NYSC (for Superintendent cadre)",
      "For Vehicle/Trade Verification: Vehicle Identification Number (VIN) / Chassis Number or TIN"
    ],
    steps: [
      "Visit customs.gov.ng to access official Nigeria Customs announcements, trade portals, and recruitment.",
      "For recruitment cycles, click the official 'Vacancies / e-Recruitment' link on customs.gov.ng.",
      "For importers and diaspora shipping vehicles home, use the Trade Portal / B'Odogwu links to verify genuine customs duties."
    ],
    proTip: "Nigeria Customs does NOT auction cars via Facebook or Telegram pages. Only use the verified portal linked directly from customs.gov.ng."
  },
  {
    id: "nigerian-navy",
    title: "Nigerian Navy Recruitment Portal (NNR & DSSC)",
    acronym: "NN",
    agencyFull: "Nigerian Navy",
    category: "security",
    url: "https://www.joinnigeriannavy.com",
    domain: "joinnigeriannavy.com",
    description: "Official portal for joining the Nigerian Navy Basic Training School (NNBTS) for ratings and Direct Short Service Commission (DSSC) for graduate specialists.",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% Free Application",
    windowStatus: "Open During Batch Intakes",
    daysLeft: null,
    posterType: "RECRUITMENT OPEN",
    posterSubtitle: "Nigerian Navy Ratings (NNBTS) & Direct Short Service Commission",
    popularRank: 12,
    keywords: ["navy", "nigerian navy", "military", "sailor", "nnbts", "recruitment"],
    requirements: [
      "Nigerian citizen by birth with valid NIN and BVN",
      "5 O'Level credits (WASSCE/NECO/GCE/NABTEB) in not more than 2 sittings",
      "BSc/HND + NYSC Certificate for DSSC Officer applicants"
    ],
    steps: [
      "Visit joinnigeriannavy.com and click 'Register' when the portal is open.",
      "Verify your NIN and complete the online registration form.",
      "Select your preferred aptitude test centre and print your Parent/Guardian Consent and Guarantor forms."
    ],
    proTip: "Applicants with tattoos or dual citizenship are ineligible for military enlistment under Harmonized Terms and Conditions of Service."
  },
  {
    id: "nigerian-airforce",
    title: "Nigerian Air Force Recruitment Portal (BMTC & DSSC)",
    acronym: "NAF",
    agencyFull: "Nigerian Air Force",
    category: "security",
    url: "https://nafrecruitment.airforce.mil.ng",
    domain: "nafrecruitment.airforce.mil.ng",
    description: "Enlistment portal for Nigerian Air Force Airmen/Airwomen (Basic Military Training Course - BMTC) and Direct Short Service Commission (DSSC) cadets.",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% Free Application",
    windowStatus: "Open During Annual Intakes",
    daysLeft: null,
    posterType: "RECRUITMENT OPEN",
    posterSubtitle: "Nigerian Air Force Airmen/Airwomen (BMTC) & DSSC Enlistment",
    popularRank: 13,
    keywords: ["air force", "naf", "nigerian air force", "bmtc", "pilot", "military", "recruitment"],
    requirements: [
      "Nigerian citizenship by birth, NIN, and Local Government Indigene Certificate",
      "Minimum of 5 credits including Mathematics and English for BMTC Non-Tradesmen/Tradesmen",
      "First Degree / HND (minimum Second Class Lower / Upper Credit) + NYSC Certificate for DSSC"
    ],
    steps: [
      "Access nafrecruitment.airforce.mil.ng during active recruitment exercises.",
      "Complete the online application and print the Acknowledgment Slip, Attestation Form, and Parent/Guardian Consent Form.",
      "Attend the Zonal Selection Board screening with original credentials."
    ],
    proTip: "Ensure your Local Government Attestation Form is signed by a Military Officer (Wing Commander or equivalent and above) or Local Government Chairman."
  },
  {
    id: "npf-police",
    title: "Nigeria Police Force Recruitment & Character Certificate (POSSAP)",
    acronym: "NPF",
    agencyFull: "Nigeria Police Force / Police Service Commission",
    category: "security",
    url: "https://possap.gov.ng",
    domain: "possap.gov.ng / apply.policerecruitment.gov.ng",
    description: "Request official Police Character Certificates (PCC) for international visa/travel or diaspora residency via POSSAP, report cybercrime, or access the Police Service Commission recruitment portal.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Recruitment Free / PCC Statutory Fee",
    windowStatus: "POSSAP Open 24/7",
    daysLeft: null,
    posterType: "RECRUITMENT & SERVICES",
    posterSubtitle: "NPF Constable Recruitment & POSSAP Character Certificate",
    popularRank: 10,
    keywords: ["police", "npf", "police character certificate", "possap", "tinted permit", "police recruitment"],
    requirements: [
      "Valid NIN and International Passport data page (for Police Character Certificate)",
      "Passport photograph and biometric capture (or Diaspora Embassy fingerprint form)"
    ],
    steps: [
      "For Police Character Certificate, Tinted Permit, or CMR: Visit possap.gov.ng and create an account with your NIN.",
      "Select 'Police Character Certificate', pay the official invoice on Remita, and pick a biometric capture state.",
      "For Constable Recruitment: Visit apply.policerecruitment.gov.ng during active PSC intakes."
    ],
    proTip: "Nigerians in the diaspora applying for permanent residency abroad can request their official Police Character Certificate directly on possap.gov.ng."
  },

  // ============================================================================
  // 5. DRIVING LICENSE & VEHICLE PORTALS
  // ============================================================================
  {
    id: "frsc-dl",
    title: "Nigeria National Driver's License Portal (FRSC)",
    acronym: "FRSC",
    agencyFull: "Federal Road Safety Corps",
    category: "transport",
    url: "https://www.nigeriadriverslicence.org",
    domain: "nigeriadriverslicence.org",
    description: "Official portal for applying for a Fresh Nigerian Driver's License, renewing an expired Driver's License (3-year or 5-year validity), re-issuing a lost license, and booking DLC biometric capture.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Statutory Fee (3-Yr or 5-Yr)",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "APPLICATION OPEN",
    posterSubtitle: "National Driver's License Fresh Application & Express Renewal",
    popularRank: 3,
    keywords: ["driving license", "driver license", "drivers licence", "frsc", "road safety", "driving school", "vehicle"],
    requirements: [
      "Valid 11-digit National Identification Number (NIN)",
      "Driving School Certificate Number from an FRSC-accredited driving school (for fresh applicants only)",
      "Previous Driver's License Number and Date of Birth (for renewals)",
      "Vision test and physical biometric capture at VIO / FRSC Driver's License Centre (DLC)"
    ],
    steps: [
      "Visit nigeriadriverslicence.org and click 'DL Application' -> 'New Driver's License' or 'Renewal'.",
      "For Fresh Applicants: Enter your accredited Driving School Certificate number and NIN.",
      "For Renewals: Enter your existing Driver's License Number and Date of Birth to pull up your record.",
      "Select 3-year or 5-year validity, pay online via Remita/card, and print your payment confirmation slip.",
      "Present the slip at your chosen VIO/MVAA office and FRSC DLC for biometric capture."
    ],
    proTip: "You can verify if your current Nigerian Driver's License is genuine by entering its number on nigeriadriverslicence.org — crucial for Nigerians converting their license abroad."
  },
  {
    id: "frsc-nvis",
    title: "National Vehicle Identification & Number Plate Verification (NVIS)",
    acronym: "NVIS",
    agencyFull: "Federal Road Safety Corps — NVIS",
    category: "transport",
    url: "https://nvis.frsc.gov.ng",
    domain: "nvis.frsc.gov.ng",
    description: "Verify the authenticity of any Nigerian vehicle number plate before buying a used car, or initiate new vehicle number plate registration.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free Plate Verification",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "PUBLIC VERIFICATION PORTAL",
    posterSubtitle: "Free Instant Nigerian Vehicle Number Plate Verification",
    popularRank: 17,
    keywords: ["plate number", "vehicle verification", "frsc", "nvis", "car registration"],
    requirements: [
      "Vehicle Number Plate (e.g., ABC123XY) for instant verification"
    ],
    steps: [
      "Go to nvis.frsc.gov.ng.",
      "Enter the vehicle plate number in the verification box and click 'Verify'.",
      "Check that the vehicle make/color returned by FRSC matches the physical car."
    ],
    proTip: "Before paying for any Nigerian-used ('Tokunbo' or registered) car, check the plate number on NVIS to confirm it was legally issued."
  },

  // ============================================================================
  // 6. HEALTH INSURANCE & MEDICAL SERVICES
  // ============================================================================
  {
    id: "nhia-health",
    title: "National Health Insurance Authority (NHIA — GIFSHIP) Portal",
    acronym: "NHIA",
    agencyFull: "National Health Insurance Authority (formerly NHIS)",
    category: "health",
    url: "https://www.nhia.gov.ng",
    domain: "nhia.gov.ng",
    description: "Official Nigerian federal health insurance platform. Access the Group Individual and Family Social Health Insurance Programme (GIFSHIP), check accredited HMOs and hospitals nationwide, or sponsor health insurance for family in Nigeria from the diaspora.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Affordable Annual Premiums (GIFSHIP)",
    windowStatus: "Open for Individuals, Families & Diaspora Sponsors",
    daysLeft: null,
    posterType: "ENROLLMENT OPEN",
    posterSubtitle: "NHIA GIFSHIP Individual, Family & Diaspora Health Coverage",
    popularRank: 5,
    keywords: ["health", "health insurance", "nhia", "nhis", "hmo", "hospital", "medical", "gifship"],
    requirements: [
      "National Identification Number (NIN) of principal enrollee and dependents",
      "Passport photographs of enrollees",
      "Preferred NHIA-accredited Primary Healthcare Facility (Hospital) in your neighborhood"
    ],
    steps: [
      "Visit nhia.gov.ng to explore coverage plans (Formal Sector, GIFSHIP for individuals/families/diaspora sponsors, or Vulnerable Group Fund).",
      "Check the directory of NHIA-Accredited Healthcare Facilities and HMOs in your state.",
      "Enroll via GIFSHIP or your state's Social Health Insurance Agency using your NIN and select your primary hospital."
    ],
    proTip: "Nigerians in the diaspora can use NHIA's GIFSHIP plan to purchase annual health insurance coverage for aging parents and relatives in Nigeria so they don't pay out-of-pocket."
  },
  {
    id: "nafdac-portal",
    title: "NAFDAC Product Registration & MSME Assisted Window",
    acronym: "NAFDAC",
    agencyFull: "National Agency for Food and Drug Administration and Control",
    category: "health",
    url: "https://nafdac.gov.ng",
    domain: "nafdac.gov.ng / greenbook.nafdac.gov.ng",
    description: "Register food, drug, cosmetic, and medical products on the NAFDAC Automated Product Administration and Monitoring System (NAPAMS), or verify if a drug/product is genuine on the NAFDAC Greenbook.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Free Drug Check / MSME Discounted Reg",
    windowStatus: "MSME Discount Cohort Closing in 4 Days",
    daysLeft: 4,
    deadlineNote: "Current NAFDAC MSME Assisted Product Registration discount cohort closes in 4 days!",
    posterType: "APPLICATION OPEN",
    posterSubtitle: "NAFDAC e-Registration (NAPAMS) & MSME Assisted Window",
    popularRank: 18,
    keywords: ["nafdac", "health", "drug verification", "food registration", "napams", "greenbook", "pharmacy"],
    requirements: [
      "For Product Verification: NAFDAC Registration Number or Brand Name",
      "For Business Product Registration: CAC Certificate, Trademark, and Facility Inspection documents"
    ],
    steps: [
      "To verify a medicine: Visit greenbook.nafdac.gov.ng and search by product name or NAFDAC number.",
      "To register a food/cosmetic/drug product: Click 'e-Registration (NAPAMS)' on nafdac.gov.ng."
    ],
    proTip: "Micro and small food enterprises can apply under NAFDAC's simplified MSME Assisted Registration Window at discounted tariffs."
  },
  {
    id: "ncdc-portal",
    title: "Nigeria Centre for Disease Control & Public Health Portal",
    acronym: "NCDC",
    agencyFull: "Nigeria Centre for Disease Control and Prevention",
    category: "health",
    url: "https://ncdc.gov.ng",
    domain: "ncdc.gov.ng",
    description: "Access official public health advisories, travel health guidelines, Yellow Card / immunization guidance, and national disease surveillance reports.",
    diasporaReady: true,
    isFree: true,
    costLabel: "Free Public Health Resource",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "PUBLIC HEALTH PORTAL",
    posterSubtitle: "Official Travel Health Advisories & Public Health Surveillance",
    popularRank: 22,
    keywords: ["ncdc", "health", "disease control", "yellow card", "travel health", "medical"],
    requirements: [
      "No login required for public health advisories and emergency hotlines (6232)"
    ],
    steps: [
      "Visit ncdc.gov.ng for verified travel health requirements, outbreak situation reports, and Port Health links."
    ],
    proTip: "For Yellow Fever Vaccination ('Yellow Card') required for international travel, always register via the official Port Health Services portal at yellowcardnigeria.com."
  },

  // ============================================================================
  // 7. BUSINESS, TAX, TRADE & PENSIONS
  // ============================================================================
  {
    id: "cac-crp",
    title: "CAC Company Registration Portal (CRP)",
    acronym: "CAC",
    agencyFull: "Corporate Affairs Commission",
    category: "business",
    url: "https://pre.cac.gov.ng",
    domain: "pre.cac.gov.ng",
    description: "Register a Business Name, Limited Liability Company (LTD), or Incorporated Trustees (NGO/Church/Association) online without middlemen, and download your official e-Certificate and Status Report.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Statutory CAC Filing Fees",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "REGISTRATION OPEN",
    posterSubtitle: "Direct Online Business Name, Company (LTD) & NGO Registration",
    popularRank: 6,
    keywords: ["cac", "business registration", "company", "limited", "ngo", "enterprise"],
    requirements: [
      "2 Proposed Business/Company Names for availability reservation",
      "NIN, Passport Photograph, and digital signature of Proprietor(s) / Director(s)",
      "Nature of business, registered office address, and email/phone number"
    ],
    steps: [
      "Search the public database at search.cac.gov.ng to check if your desired business name is already taken.",
      "Create a Public User account at pre.cac.gov.ng using your NIN.",
      "Submit a Name Reservation request (₦500 statutory fee).",
      "Once approved, fill the registration form, pay via Remita, and download your e-Certificate + TIN."
    ],
    proTip: "Every new Limited Liability Company or Business Name registered on CAC CRP automatically receives a free JTB/FIRS Tax Identification Number (TIN) on the certificate."
  },
  {
    id: "firs-taxpromax",
    title: "FIRS TaxPro-Max & Tax Clearance Certificate (TCC) Portal",
    acronym: "FIRS",
    agencyFull: "Federal Inland Revenue Service (Nigeria Revenue Service)",
    category: "business",
    url: "https://taxpromax.firs.gov.ng",
    domain: "taxpromax.firs.gov.ng",
    description: "File company taxes, pay VAT and Withholding Tax, verify Tax Identification Numbers (TIN), and generate single-click electronic Tax Clearance Certificates (TCC).",
    diasporaReady: true,
    isFree: true,
    costLabel: "Free Portal & e-TCC Generation",
    windowStatus: "Annual Filing Cycle Closing in 5 Days",
    daysLeft: 5,
    deadlineNote: "Current corporate e-TCC & annual filing compliance window closes in 5 days without penalty!",
    posterType: "COMPLIANCE DEADLINE",
    posterSubtitle: "Online Tax Filing & Instant Electronic Tax Clearance Certificate",
    popularRank: 14,
    keywords: ["firs", "tax", "tin", "tcc", "tax clearance", "vat", "business"],
    requirements: [
      "CAC RC/BN Number and Company Tax Identification Number (TIN)",
      "Audited Financial Statements (for corporate filings)"
    ],
    steps: [
      "Visit taxpromax.firs.gov.ng to log in or verify a Tax Clearance Certificate (TCC).",
      "Submit returns online and apply for your e-TCC with instant QR code verification."
    ],
    proTip: "You can verify the authenticity of any contractor's Tax Clearance Certificate directly on the TaxPro-Max home page without logging in."
  },
  {
    id: "pencom-portal",
    title: "National Pension Commission (PenCom) & 25% RSA Mortgage Equity",
    acronym: "PENCOM",
    agencyFull: "National Pension Commission",
    category: "business",
    url: "https://www.pencom.gov.ng",
    domain: "pencom.gov.ng",
    description: "Verify Pension Fund Administrators (PFAs), check guidelines for using 25% of your Retirement Savings Account (RSA) balance as equity contribution for a residential house mortgage, and initiate RSA transfers.",
    diasporaReady: true,
    isFree: true,
    costLabel: "Free Regulatory Services",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "MORTGAGE EQUITY PORTAL",
    posterSubtitle: "Access 25% of Your RSA Pension Balance for a Home Mortgage",
    popularRank: 19,
    keywords: ["pension", "pencom", "rsa", "mortgage equity", "retirement", "pfa"],
    requirements: [
      "Personal Identification Number (PIN) from your Pension Fund Administrator (PFA)",
      "Completed Data Recapture (ERN) with NIN",
      "Minimum of 60 months (5 years) cumulative pension contributions (for 25% Residential Mortgage Equity)"
    ],
    steps: [
      "Visit pencom.gov.ng to view approved guidelines and licensed PFAs/PMBs.",
      "To use up to 25% of your pension for a house mortgage, obtain a property offer letter and apply through your PFA."
    ],
    proTip: "Under PenCom's Residential Mortgage Guidelines, Nigerian workers can access up to 25% of their RSA pension balance to pay the down payment on a home mortgage!"
  },

  // ============================================================================
  // 8. SPORTS, YOUTH & NATIONAL INSTITUTES
  // ============================================================================
  {
    id: "nyif-youth",
    title: "Nigeria Youth Investment Fund (NYIF) & Youth Academy Portal",
    acronym: "NYIF",
    agencyFull: "Federal Ministry of Youth Development",
    category: "sports",
    url: "https://fmyd.gov.ng",
    domain: "fmyd.gov.ng",
    description: "Access Federal Ministry of Youth Development empowerment programs, Nigeria Youth Investment Fund (NYIF) financing for young entrepreneurs (aged 18–35), and digital skills academies.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free Grant/Loan Application",
    windowStatus: "Current Batch Closing in 3 Days!",
    daysLeft: 3,
    deadlineNote: "URGENT: Nigeria Youth Investment Fund (NYIF) current batch selection closes in 3 days!",
    posterType: "YOUTH GRANT & LOAN OPEN",
    posterSubtitle: "Nigeria Youth Investment Fund (NYIF) for Ages 18–35",
    popularRank: 6,
    keywords: ["youth", "nyif", "youth loan", "empowerment", "grant", "sports", "skill acquisition"],
    requirements: [
      "Nigerian youth aged 18–35 years",
      "Valid NIN, BVN, and CAC certificate (for registered youth businesses)"
    ],
    steps: [
      "Visit fmyd.gov.ng to view open youth investment funds, digital skills cohorts, and national youth fellowships.",
      "Complete your profile with your NIN and business/training proposal before the 3-day cutoff."
    ],
    proTip: "Completing the free online entrepreneurship training modules increases your score during NYIF grant/loan selection."
  },
  {
    id: "sports-ministry",
    title: "National Sports Commission & National Institute for Sports (NIS)",
    acronym: "NSC",
    agencyFull: "National Sports Commission / Federal Ministry of Youth & Sports",
    category: "sports",
    url: "https://youthandsports.gov.ng",
    domain: "youthandsports.gov.ng",
    description: "Official portal for Nigerian sports federations, National Sports Festival updates, National Institute for Sports (NIS) coaching/management admissions, and athlete talent discovery.",
    diasporaReady: true,
    isFree: true,
    costLabel: "Free Public & Athlete Access",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "ATHLETE & COACHING PORTAL",
    posterSubtitle: "National Sports Commission & National Institute for Sports (NIS)",
    popularRank: 11,
    keywords: ["sports", "nigeria sports", "football", "athletics", "youth", "national sports commission", "nis"],
    requirements: [
      "Valid NIN and sports federation affiliation (for athlete/coaching programs)"
    ],
    steps: [
      "Visit youthandsports.gov.ng for official sports policy, federation directories, and national youth programs.",
      "Coaching and sports management applicants can also access the National Institute for Sports."
    ],
    proTip: "Diaspora Nigerian athletes wishing to represent Nigeria in international competitions can connect with their respective National Sports Federation here."
  },
  {
    id: "nff-football",
    title: "Nigeria Football Federation (NFF) Official Portal",
    acronym: "NFF",
    agencyFull: "Nigeria Football Federation",
    category: "sports",
    url: "https://thenff.com",
    domain: "thenff.com",
    description: "Official hub of Nigerian football — Super Eagles & Super Falcons updates, coaching license announcements, refereeing academies, and grassroots football governance.",
    diasporaReady: true,
    isFree: true,
    costLabel: "Official Federation Hub",
    windowStatus: "Open 24/7",
    daysLeft: null,
    posterType: "SPORTS FEDERATION OPEN",
    posterSubtitle: "NFF Coaching Licenses, Refereeing Academy & Football Hub",
    popularRank: 20,
    keywords: ["nff", "football", "soccer", "super eagles", "sports", "nigeria sports"],
    requirements: [
      "Club, State FA, or Academy registration for official FIFA/NFF licensing programs"
    ],
    steps: [
      "Visit thenff.com for official match fixtures, CAF/NFF coaching course registrations, and player transfer/TMS notices."
    ],
    proTip: "Beware of fake overseas football trial agents; verify licensed FIFA/NFF football intermediaries via the NFF."
  },

  // ============================================================================
  // 9. DIASPORA & CONSULAR SERVICES
  // ============================================================================
  {
    id: "nidcom-diaspora",
    title: "NIDCOM Nigerians in Diaspora Commission Portal & Registry",
    acronym: "NIDCOM",
    agencyFull: "Nigerians in Diaspora Commission",
    category: "diaspora",
    url: "https://nidcom.gov.ng",
    domain: "nidcom.gov.ng",
    description: "Official Federal Government agency for Nigerians in the Diaspora. Register on the Diaspora Data Mapping Portal, access the Nigeria Diaspora Investment Summit, report consular emergencies, and explore the Diaspora Mortgage Scheme.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free Diaspora Registration",
    windowStatus: "Summit & Housing Cohort Closing in 4 Days",
    daysLeft: 4,
    deadlineNote: "Registration for the current NIDCOM Diaspora Investment & Housing Mortgage cohort closes in 4 days!",
    posterType: "DIASPORA PORTAL OPEN",
    posterSubtitle: "Official Nigerians in Diaspora Registry & Housing Investment Desk",
    popularRank: 5,
    keywords: ["diaspora", "nidcom", "abroad", "embassy", "consular", "diaspora investment", "diaspora mortgage"],
    requirements: [
      "Nigerian heritage / citizenship living outside Nigeria",
      "Contact details in host country and Nigerian state of origin"
    ],
    steps: [
      "Visit nidcom.gov.ng and click on 'Diaspora Registration' to join the official global database of Nigerians abroad.",
      "Explore dedicated tabs for Diaspora Housing/Mortgage (with FMBN), Diaspora Health Insurance, and Consular intervention desks."
    ],
    proTip: "NIDCOM runs dedicated emergency intervention desks for Nigerians facing distress or consular delays abroad."
  },
  {
    id: "nibss-bvn-diaspora",
    title: "NIBSS BVN Diaspora Enrollment & NRN Verification Portal",
    acronym: "NIBSS",
    agencyFull: "Nigeria Inter-Bank Settlement System",
    category: "diaspora",
    url: "https://nibss-plc.com.ng/bvn/",
    domain: "nibss-plc.com.ng",
    description: "Find accredited international centres and Non-Resident Nigerian (NRN) online diaspora enrollment partners to obtain your Nigerian Bank Verification Number (BVN) from the UK, USA, Canada, Europe, UAE, and Asia.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Diaspora Biometric Centre Fee",
    windowStatus: "Open Worldwide 24/7",
    daysLeft: null,
    posterType: "DIASPORA ENROLLMENT OPEN",
    posterSubtitle: "Global BVN Enrollment & Non-Resident Nigerian (NRN) Account Setup",
    popularRank: 9,
    keywords: ["bvn", "nibss", "bank", "diaspora bvn", "banking", "account"],
    requirements: [
      "Valid Nigerian International Passport (or foreign passport showing Nigerian birth/origin)",
      "Proof of address in country of residence",
      "Appointment at an NIBSS-approved Diaspora BVN Enrollment Centre or NRN digital bank platform"
    ],
    steps: [
      "Visit nibss-plc.com.ng/bvn/ to view the updated global list of approved Diaspora BVN enrolment locations.",
      "Book an appointment at the nearest centre in your city or use the Non-Resident Nigerian (NRN) digital onboarding via your Nigerian bank.",
      "Link your newly issued 11-digit BVN to all your Nigerian bank accounts and mortgage applications."
    ],
    proTip: "Without an active BVN and NIN linked to your account, Nigerian banks place a 'Post-No-Debit' restriction on accounts — use this portal to resolve it from abroad."
  }
];

// ============================================================================
// Application State & Initialization
// ============================================================================
let portalsData = [...INITIAL_PORTALS];
let activeCategory = "all";
let activeAudience = "all"; // 'all' | 'closing' | 'diaspora' | 'saved'
let activeNewsSource = "all";
let searchQuery = "";
let sortBy = "featured";
let savedPortalIds = new Set();
let currentModalPortalId = null;
let currentPosterPortalId = INITIAL_PORTALS[0].id;

function isClosingSoon(portal) {
  return typeof portal.daysLeft === "number" && portal.daysLeft >= 1 && portal.daysLeft <= 5;
}

// Load persisted bookmarks and user-submitted portals from localStorage
function loadPersistedState() {
  try {
    const savedRaw = localStorage.getItem("naijagateway_saved_portals");
    if (savedRaw) {
      savedPortalIds = new Set(JSON.parse(savedRaw));
    }

    const customPortalsRaw = localStorage.getItem("naijagateway_custom_portals");
    if (customPortalsRaw) {
      const customList = JSON.parse(customPortalsRaw);
      if (Array.isArray(customList) && customList.length > 0) {
        portalsData = [...customList, ...INITIAL_PORTALS];
      }
    }

    const savedTheme = localStorage.getItem("naijagateway_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (e) {
    console.warn("Local storage unavailable:", e);
  }
}

function saveBookmarks() {
  try {
    localStorage.setItem(
      "naijagateway_saved_portals",
      JSON.stringify(Array.from(savedPortalIds))
    );
  } catch (e) {
    // ignore storage errors
  }
  updateSavedCountBadge();
}

function updateSavedCountBadge() {
  const badge = document.getElementById("savedCountBadge");
  if (badge) {
    badge.textContent = savedPortalIds.size;
  }
}

function updateUrgentCounts() {
  const urgentCount = portalsData.filter(isClosingSoon).length;
  const bannerEl = document.getElementById("urgentCountBanner");
  const heroEl = document.getElementById("heroClosingCount");
  if (bannerEl) bannerEl.textContent = urgentCount;
  if (heroEl) heroEl.textContent = urgentCount;
}

// ============================================================================
// Live News Ticker & Category News Desk Rendering
// ============================================================================
function renderNewsTicker() {
  const track = document.getElementById("newsTickerTrack");
  if (!track) return;

  track.innerHTML = DAILY_CATEGORY_NEWS.map((item) => {
    const cat = CATEGORIES.find((c) => c.id === item.category);
    return `
      <a href="${escapeHTML(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="ticker-item">
        <span class="ticker-source-tag">${escapeHTML(item.source)}</span>
        <span>${cat ? cat.icon : "🇳🇬"} ${escapeHTML(item.headline)}</span>
        <span style="color: var(--text-muted); font-size: 0.72rem;">(${escapeHTML(item.timeAgo)})</span>
      </a>
    `;
  }).join('<span style="color: var(--border-hover);">•</span>');
}

function renderCategoryNewsSection() {
  const grid = document.getElementById("categoryNewsGrid");
  const heading = document.getElementById("newsCategoryHeading");
  if (!grid) return;

  const activeCatObj = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
  if (heading) {
    heading.textContent =
      activeCategory === "all"
        ? "Latest Verified Daily News Across All Nigerian Portal Categories"
        : `${activeCatObj.icon} Daily Verified News: ${activeCatObj.name}`;
  }

  let newsItems = DAILY_CATEGORY_NEWS.filter((n) => {
    if (activeCategory !== "all" && n.category !== activeCategory) return false;
    if (activeNewsSource !== "all" && n.source !== activeNewsSource) return false;
    return true;
  });

  if (newsItems.length === 0) {
    newsItems = DAILY_CATEGORY_NEWS.filter((n) =>
      activeCategory === "all" ? true : n.category === activeCategory
    );
  }

  // When viewing "All", show top 6 across categories so it stays clean and scannable
  const displayedNews = activeCategory === "all" && activeNewsSource === "all"
    ? newsItems.slice(0, 6)
    : newsItems;

  grid.innerHTML = displayedNews
    .map((item) => {
      const catObj = CATEGORIES.find((c) => c.id === item.category);
      return `
        <article class="news-card">
          <div>
            <div class="news-meta-top">
              <span class="news-source-badge ${item.sourceClass || ""}">
                🗞️ ${escapeHTML(item.source)}
              </span>
              <span class="news-timestamp">${escapeHTML(item.timeAgo)}</span>
            </div>
            <h3 class="news-headline" style="margin-top: 9px; margin-bottom: 6px;">
              ${escapeHTML(item.headline)}
            </h3>
            <p class="news-summary">${escapeHTML(item.summary)}</p>
          </div>
          <div class="news-footer-row">
            <span class="news-cat-tag">${catObj ? `${catObj.icon} ${catObj.shortName}` : "Nigeria"}</span>
            <a href="${escapeHTML(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="news-read-link">
              Read on ${escapeHTML(item.source)} &rarr;
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

// ============================================================================
// Urgent Deadlines Strip Rendering (<= 5 Days Left)
// ============================================================================
function renderUrgentDeadlinesStrip() {
  const panel = document.getElementById("urgentDeadlinesPanel");
  const strip = document.getElementById("urgentDeadlinesStrip");
  if (!panel || !strip) return;

  const urgentPortals = portalsData
    .filter((p) => {
      if (!isClosingSoon(p)) return false;
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      return true;
    })
    .sort((a, b) => a.daysLeft - b.daysLeft);

  if (urgentPortals.length === 0) {
    panel.classList.add("hidden");
    return;
  }

  panel.classList.remove("hidden");
  strip.innerHTML = urgentPortals
    .map((p) => {
      const dayWord = p.daysLeft === 1 ? "Day" : "Days";
      return `
        <div class="urgent-mini-card">
          <div>
            <div class="urgent-mini-top">
              <span class="urgent-mini-agency">${escapeHTML(p.acronym)}</span>
              <span class="red-notice-tag">
                🚨 ${p.daysLeft} ${dayWord} Left
              </span>
            </div>
            <h4 class="urgent-mini-title" style="margin-top: 8px; margin-bottom: 4px;">
              ${escapeHTML(p.title)}
            </h4>
            <p class="urgent-mini-note">${escapeHTML(p.deadlineNote || p.windowStatus)}</p>
          </div>
          <div class="urgent-mini-actions">
            <button type="button" class="btn-urgent-poster" data-open-poster="${p.id}">
              🎨 Share Poster
            </button>
            <a href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer" class="btn-urgent-apply">
              Apply Now &rarr;
            </a>
          </div>
        </div>
      `;
    })
    .join("");

  strip.querySelectorAll("[data-open-poster]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPosterStudioModal(btn.getAttribute("data-open-poster"));
    });
  });
}

// ============================================================================
// Filtering & Sorting Logic
// ============================================================================
function getFilteredPortals() {
  const q = searchQuery.trim().toLowerCase();

  let list = portalsData.filter((portal) => {
    // Audience filter
    if (activeAudience === "diaspora" && !portal.diasporaReady) {
      return false;
    }
    if (activeAudience === "closing" && !isClosingSoon(portal)) {
      return false;
    }
    if (activeAudience === "saved" && !savedPortalIds.has(portal.id)) {
      return false;
    }

    // Category filter
    if (activeCategory !== "all" && portal.category !== activeCategory) {
      return false;
    }

    // Search query filter
    if (q) {
      const haystack = [
        portal.title,
        portal.acronym,
        portal.agencyFull,
        portal.description,
        portal.domain,
        ...(portal.keywords || [])
      ]
        .join(" ")
        .toLowerCase();

      const terms = q.split(/\s+/);
      const matchesAll = terms.every((term) => haystack.includes(term));
      if (!matchesAll) return false;
    }

    return true;
  });

  // Sort results
  if (sortBy === "alpha") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "deadline") {
    list.sort((a, b) => {
      const aDays = isClosingSoon(a) ? a.daysLeft : 999;
      const bDays = isClosingSoon(b) ? b.daysLeft : 999;
      return aDays - bDays || (a.popularRank || 99) - (b.popularRank || 99);
    });
  } else if (sortBy === "free") {
    list.sort((a, b) => Number(b.isFree) - Number(a.isFree) || (a.popularRank || 99) - (b.popularRank || 99));
  } else if (sortBy === "recruitment") {
    list.sort((a, b) => {
      const aRec = a.category === "security" || a.category === "education" || isClosingSoon(a) ? 1 : 0;
      const bRec = b.category === "security" || b.category === "education" || isClosingSoon(b) ? 1 : 0;
      return bRec - aRec || (a.popularRank || 99) - (b.popularRank || 99);
    });
  } else {
    // featured
    list.sort((a, b) => (a.popularRank || 99) - (b.popularRank || 99));
  }

  return list;
}

// ============================================================================
// Rendering UI Components
// ============================================================================
function renderCategoryTabs() {
  const tabsContainer = document.getElementById("categoryTabs");
  const footerLinks = document.getElementById("footerCategoryLinks");
  if (!tabsContainer) return;

  tabsContainer.innerHTML = CATEGORIES.map((cat) => {
    const matching = portalsData.filter((p) => {
      if (cat.id !== "all" && p.category !== cat.id) return false;
      if (activeAudience === "diaspora" && !p.diasporaReady) return false;
      if (activeAudience === "closing" && !isClosingSoon(p)) return false;
      if (activeAudience === "saved" && !savedPortalIds.has(p.id)) return false;
      return true;
    });

    const hasUrgent = matching.some(isClosingSoon);
    const isActive = activeCategory === cat.id;

    return `
      <button
        type="button"
        class="cat-tab ${isActive ? "active" : ""}"
        data-category="${cat.id}"
      >
        <span>${cat.icon}</span>
        <span>${cat.shortName}</span>
        ${hasUrgent ? `<span class="cat-urgent-dot" title="Contains applications closing within 5 days"></span>` : ""}
        <span class="cat-tab-count">${matching.length}</span>
      </button>
    `;
  }).join("");

  tabsContainer.querySelectorAll(".cat-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      renderCategoryTabs();
      renderUrgentDeadlinesStrip();
      renderCategoryNewsSection();
      renderDirectory();
    });
  });

  if (footerLinks && footerLinks.children.length === 0) {
    footerLinks.innerHTML = CATEGORIES.filter((c) => c.id !== "all")
      .map(
        (cat) => `
        <li>
          <button type="button" data-footer-cat="${cat.id}">
            ${cat.icon} ${cat.shortName}
          </button>
        </li>
      `
      )
      .join("");

    footerLinks.querySelectorAll("button[data-footer-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-footer-cat");
        renderCategoryTabs();
        renderUrgentDeadlinesStrip();
        renderCategoryNewsSection();
        renderDirectory();
        document
          .querySelector(".main-directory")
          ?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }
}

function createPortalCardHTML(portal) {
  const isSaved = savedPortalIds.has(portal.id);
  const closingSoon = isClosingSoon(portal);
  const dayWord = portal.daysLeft === 1 ? "Day" : "Days";

  return `
    <article class="portal-card ${closingSoon ? "card-closing-soon" : ""}" data-portal-id="${portal.id}">
      <div>
        ${
          closingSoon
            ? `
          <div class="card-deadline-banner">
            <span class="red-notice-tag">🚨 CLOSING IN ${portal.daysLeft} ${dayWord.toUpperCase()}</span>
            <span class="deadline-banner-text">Deadline Approaching!</span>
          </div>
        `
            : ""
        }

        <div class="card-top-row">
          <div class="agency-identity">
            <div class="agency-badge" title="${escapeHTML(portal.agencyFull)}">
              ${escapeHTML(portal.acronym)}
            </div>
            <div class="agency-meta">
              <span class="agency-domain-pill" title="Verified Official Domain">
                🔒 ${escapeHTML(portal.domain)}
              </span>
              <span class="agency-fullname">${escapeHTML(portal.agencyFull)}</span>
            </div>
          </div>

          <div class="card-top-actions">
            <button
              type="button"
              class="bookmark-btn ${isSaved ? "bookmarked" : ""}"
              data-bookmark-id="${portal.id}"
              aria-label="${isSaved ? "Remove from saved portals" : "Save portal"}"
              title="${isSaved ? "Saved in your bookmarks" : "Bookmark this portal"}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </button>
          </div>
        </div>

        <h3 class="portal-title">${escapeHTML(portal.title)}</h3>
        <p class="portal-desc">${escapeHTML(portal.description)}</p>

        <div class="portal-badges">
          <span class="mini-badge badge-verified">✓ Verified Official</span>
          ${
            portal.diasporaReady
              ? `<span class="mini-badge badge-diaspora">🌍 Diaspora Ready</span>`
              : ""
          }
          <span class="mini-badge ${portal.isFree ? "badge-open" : "badge-cost"}">
            ${escapeHTML(portal.costLabel)}
          </span>
        </div>
      </div>

      <div class="card-actions">
        <button
          type="button"
          class="btn-guide"
          data-guide-id="${portal.id}"
          title="View checklist of requirements and step-by-step guide"
        >
          <span>📋 Guide</span>
        </button>

        <button
          type="button"
          class="btn-card-poster"
          data-poster-id="${portal.id}"
          title="Design & Share Social Media Job / Application Poster"
        >
          <span>🎨 Share Poster</span>
        </button>

        <a
          href="${escapeHTML(portal.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-launch"
        >
          <span>Launch Portal</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      </div>
    </article>
  `;
}

function renderDirectory() {
  const container = document.getElementById("portalsContainer");
  if (!container) return;
  const emptyState = document.getElementById("emptyState");
  const emptyQuerySpan = document.getElementById("emptySearchQuery");
  const headingEl = document.getElementById("activeCategoryTitle");
  const countTextEl = document.getElementById("resultsCountText");
  const totalCountStat = document.getElementById("totalPortalsCount");

  if (totalCountStat) {
    totalCountStat.textContent = portalsData.length;
  }
  updateUrgentCounts();

  const filtered = getFilteredPortals();
  const activeCatObj =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  if (headingEl) {
    if (searchQuery.trim()) {
      headingEl.textContent = `Search Results for "${searchQuery.trim()}"`;
    } else if (activeAudience === "closing" && activeCategory === "all") {
      headingEl.textContent = "🚨 Portals & Recruitments Closing Within 5 Days";
    } else if (activeAudience === "diaspora" && activeCategory === "all") {
      headingEl.textContent = "🌍 Diaspora-Ready Nigerian Portals";
    } else if (activeAudience === "saved" && activeCategory === "all") {
      headingEl.textContent = "🔖 Your Saved Portals";
    } else {
      headingEl.textContent = `${activeCatObj.icon} ${activeCatObj.name}`;
    }
  }

  if (countTextEl) {
    countTextEl.textContent = `${filtered.length} ${
      filtered.length === 1 ? "Official Portal" : "Official Portals"
    }`;
  }

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    if (emptyQuerySpan) {
      emptyQuerySpan.textContent =
        searchQuery.trim() ||
        (activeAudience === "saved"
          ? "Saved Bookmarks"
          : activeAudience === "closing"
          ? "Closing Soon Filter"
          : activeCatObj.name);
    }
    return;
  }

  emptyState.classList.add("hidden");

  const shouldGroupByCategory =
    activeCategory === "all" &&
    activeAudience === "all" &&
    !searchQuery.trim() &&
    sortBy === "featured";

  if (shouldGroupByCategory) {
    const sectionsHTML = CATEGORIES.filter((cat) => cat.id !== "all")
      .map((cat) => {
        const catPortals = filtered.filter((p) => p.category === cat.id);
        if (catPortals.length === 0) return "";

        const catNews = DAILY_CATEGORY_NEWS.filter((n) => n.category === cat.id);
        const inlineNewsHTML =
          catNews.length > 0
            ? `
          <div class="inline-category-news-bar">
            <span class="ticker-badge" style="background: var(--ng-green-50); color: var(--ng-green-700); border-color: var(--ng-green-200);">
              📰 ${escapeHTML(cat.shortName)} Daily News
            </span>
            <div class="inline-news-items">
              ${catNews
                .map(
                  (n) => `
                <a href="${escapeHTML(n.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="inline-news-link">
                  <span class="ticker-source-tag">${escapeHTML(n.source)}</span>
                  <span>${escapeHTML(n.headline)}</span>
                </a>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : "";

        return `
          <section class="category-section" id="section-${cat.id}">
            <div class="category-section-header">
              <div class="category-section-title-group">
                <div class="category-section-icon">${cat.icon}</div>
                <div>
                  <h3 class="category-section-title">${escapeHTML(cat.name)}</h3>
                  <p class="category-section-subtitle">${escapeHTML(cat.description)}</p>
                </div>
              </div>
              <span class="results-count-pill">${catPortals.length} Portals</span>
            </div>
            ${inlineNewsHTML}
            <div class="portals-grid">
              ${catPortals.map(createPortalCardHTML).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    container.innerHTML = sectionsHTML;
  } else {
    container.innerHTML = `
      <div class="portals-grid">
        ${filtered.map(createPortalCardHTML).join("")}
      </div>
    `;
  }

  // Bind "Guide", "Share Poster", and "Bookmark" buttons
  container.querySelectorAll("[data-guide-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPortalDetailModal(btn.getAttribute("data-guide-id"));
    });
  });

  container.querySelectorAll("[data-poster-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPosterStudioModal(btn.getAttribute("data-poster-id"));
    });
  });

  container.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBookmark(btn.getAttribute("data-bookmark-id"));
    });
  });
}

// ============================================================================
// Modal 1: Requirements & Step-by-Step Guide
// ============================================================================
function openPortalDetailModal(portalId) {
  const portal = portalsData.find((p) => p.id === portalId);
  if (!portal) return;

  currentModalPortalId = portal.id;
  const catObj = CATEGORIES.find((c) => c.id === portal.category);

  document.getElementById("modalCategoryBadge").textContent = catObj
    ? `${catObj.icon} ${catObj.shortName}`
    : "Official Portal";
  document.getElementById("modalAgencyAcronym").textContent = portal.acronym;
  document.getElementById("modalPortalTitle").textContent = portal.title;
  document.getElementById("modalAgencyFull").textContent = portal.agencyFull;
  document.getElementById("modalOfficialUrl").textContent = portal.url;
  document.getElementById("modalDescription").textContent = portal.description;

  document.getElementById("modalCostInfo").textContent = portal.costLabel;
  document.getElementById("modalAudienceInfo").textContent = portal.diasporaReady
    ? "Home & Diaspora Nigerians"
    : "Citizens in Nigeria";
  document.getElementById("modalWindowInfo").textContent = portal.windowStatus;

  const redTag = document.getElementById("modalDeadlineRedTag");
  if (redTag) {
    if (isClosingSoon(portal)) {
      redTag.textContent = `🚨 Closing in ${portal.daysLeft} ${
        portal.daysLeft === 1 ? "Day" : "Days"
      }`;
      redTag.classList.remove("hidden");
    } else {
      redTag.classList.add("hidden");
    }
  }

  const reqList = document.getElementById("modalRequirementsList");
  reqList.innerHTML = (portal.requirements || [])
    .map((item) => `<li>${escapeHTML(item)}</li>`)
    .join("");

  const stepsList = document.getElementById("modalStepsList");
  stepsList.innerHTML = (portal.steps || [])
    .map((step) => `<li>${escapeHTML(step)}</li>`)
    .join("");

  document.getElementById("modalProTip").textContent =
    portal.proTip ||
    "Ensure all personal information matches your National Identification Number (NIN).";

  const launchLink = document.getElementById("modalLaunchLink");
  launchLink.href = portal.url;

  updateModalBookmarkButton();

  window.activeDetailPortalId = portal.id;
  const upsellRoleEl = document.getElementById("upsellPortalRoleName");
  if (upsellRoleEl) upsellRoleEl.textContent = portal.title;

  const modal = document.getElementById("portalDetailModal");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function updateModalBookmarkButton() {
  const bookmarkText = document.getElementById("modalBookmarkText");
  if (!bookmarkText || !currentModalPortalId) return;
  const isSaved = savedPortalIds.has(currentModalPortalId);
  bookmarkText.textContent = isSaved
    ? "✓ Saved in Bookmarks"
    : "Save to Bookmarks";
}

// ============================================================================
// Modal 2: Social Media Job Open & Application Open Poster Studio (HTML5 Canvas)
// ============================================================================
function populatePosterPortalSelect() {
  const select = document.getElementById("posterPortalSelect");
  if (!select) return;

  select.innerHTML = CATEGORIES.filter((c) => c.id !== "all")
    .map((cat) => {
      const catPortals = portalsData.filter((p) => p.category === cat.id);
      const options = catPortals
        .map((p) => {
          const urgentLabel = isClosingSoon(p)
            ? ` [🚨 ${p.daysLeft} Days Left]`
            : "";
          return `<option value="${p.id}">${escapeHTML(p.acronym)} — ${escapeHTML(p.title)}${urgentLabel}</option>`;
        })
        .join("");
      return `<optgroup label="${cat.icon} ${escapeHTML(cat.name)}">${options}</optgroup>`;
    })
    .join("");
}

function openPosterStudioModal(portalId) {
  closeAllModals();
  populatePosterPortalSelect();

  const targetPortal =
    portalsData.find((p) => p.id === portalId) || portalsData[0];
  currentPosterPortalId = targetPortal.id;

  const selectEl = document.getElementById("posterPortalSelect");
  if (selectEl) selectEl.value = currentPosterPortalId;

  // Auto-select crimson theme if closing within 5 days
  const themeSelect = document.getElementById("posterThemeSelect");
  if (themeSelect) {
    if (isClosingSoon(targetPortal)) {
      themeSelect.value = "urgent";
    } else if (targetPortal.category === "security") {
      themeSelect.value = "navy";
    } else {
      themeSelect.value = "emerald";
    }
  }

  const badgeSelect = document.getElementById("posterBadgeTypeSelect");
  if (badgeSelect) {
    badgeSelect.value = "auto";
  }

  renderPosterAndSocialLinks();

  const modal = document.getElementById("posterStudioModal");
  modal?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function renderPosterAndSocialLinks() {
  const portal =
    portalsData.find((p) => p.id === currentPosterPortalId) || portalsData[0];
  if (!portal) return;

  const badgeOverride =
    document.getElementById("posterBadgeTypeSelect")?.value || "auto";
  const themeKey =
    document.getElementById("posterThemeSelect")?.value || "emerald";

  drawRecruitmentPosterCanvas(portal, badgeOverride, themeKey);
  updateSocialCaptionAndBroadcastLinks(portal, badgeOverride);
}

function drawRecruitmentPosterCanvas(portal, badgeOverride, themeKey) {
  const canvas = document.getElementById("recruitmentPosterCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width; // 1080
  const H = canvas.height; // 1080

  const themes = {
    emerald: {
      bgStart: "#042f1d",
      bgEnd: "#064e3b",
      accent: "#10b981",
      badgeBg: "#008751",
      pillText: "#ecfdf5"
    },
    urgent: {
      bgStart: "#450a0a",
      bgEnd: "#7f1d1d",
      accent: "#f87171",
      badgeBg: "#dc2626",
      pillText: "#fef2f2"
    },
    navy: {
      bgStart: "#0b132b",
      bgEnd: "#1c2541",
      accent: "#fbbf24",
      badgeBg: "#d97706",
      pillText: "#fffbeb"
    },
    royal: {
      bgStart: "#0f172a",
      bgEnd: "#1e3a8a",
      accent: "#38bdf8",
      badgeBg: "#0284c7",
      pillText: "#f0f9ff"
    }
  };

  const t = themes[themeKey] || themes.emerald;
  const catObj = CATEGORIES.find((c) => c.id === portal.category);

  // 1. Background Gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, t.bgStart);
  grad.addColorStop(1, t.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Decorative Civic Circles
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 2;
  for (let r = 180; r <= 720; r += 140) {
    ctx.beginPath();
    ctx.arc(W - 120, 140, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Top Nigerian Flag Accent Bar
  ctx.fillStyle = "#008751";
  ctx.fillRect(0, 0, W / 3, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(W / 3, 0, W / 3, 18);
  ctx.fillStyle = "#008751";
  ctx.fillRect((W / 3) * 2, 0, W / 3, 18);

  // 2. Top Header Brand, Official Logo & Category Pill
  let textStartX = 64;
  if (
    window.__officialLogoImg &&
    window.__officialLogoImg.complete &&
    window.__officialLogoImg.naturalWidth > 0
  ) {
    ctx.drawImage(window.__officialLogoImg, 64, 44, 88, 88);
    textStartX = 168;
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 32px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.fillText("🇳🇬 NAIJAGATEWAY OFFICIAL ALERT", textStartX, 86);

  ctx.font = "600 21px Inter, sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  ctx.fillText(
    catObj ? `${catObj.name.toUpperCase()}` : "YOUR GATEWAY TO EVERYTHING NIGERIAN",
    textStartX,
    120
  );

  // 3. Headline Status Banner (RECRUITMENT OPEN / APPLICATION OPEN / CLOSING SOON)
  let headlineBadge =
    badgeOverride !== "auto"
      ? badgeOverride
      : isClosingSoon(portal)
      ? `🚨 CLOSING IN ${portal.daysLeft} ${
          portal.daysLeft === 1 ? "DAY" : "DAYS"
        } — APPLY NOW`
      : portal.posterType || "OFFICIAL APPLICATION OPEN";

  drawRoundedRect(ctx, 64, 158, W - 128, 72, 16, isClosingSoon(portal) ? "#dc2626" : t.badgeBg);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 31px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.fillText(headlineBadge, 92, 205);

  // 4. Main White/Translucent Content Card
  drawRoundedRect(
    ctx,
    64,
    256,
    W - 128,
    670,
    24,
    "rgba(15, 23, 42, 0.72)",
    "rgba(255, 255, 255, 0.18)"
  );

  // Agency Acronym Badge
  drawRoundedRect(ctx, 100, 292, 140, 66, 14, t.accent);
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 30px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.fillText(portal.acronym.slice(0, 7), 120, 336);

  // Agency Full Name
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.font = "600 23px Inter, sans-serif";
  ctx.fillText(portal.agencyFull.slice(0, 52), 260, 320);

  ctx.fillStyle = t.accent;
  ctx.font = "700 20px 'JetBrains Mono', monospace";
  ctx.fillText(`🔒 Verified Domain: ${portal.domain}`, 260, 352);

  // Main Portal Title (Wrapped)
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px 'Plus Jakarta Sans', Inter, sans-serif";
  let nextY = wrapCanvasText(ctx, portal.title, 100, 424, W - 200, 54, 2);

  // Subtitle / Cost / Window Info
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 24px Inter, sans-serif";
  nextY = wrapCanvasText(
    ctx,
    portal.posterSubtitle || portal.description,
    100,
    nextY + 12,
    W - 200,
    34,
    2
  );

  // Key Requirements Box inside Poster
  const reqBoxY = Math.max(nextY + 24, 560);
  drawRoundedRect(
    ctx,
    100,
    reqBoxY,
    W - 200,
    230,
    16,
    "rgba(255, 255, 255, 0.06)",
    "rgba(255, 255, 255, 0.14)"
  );

  ctx.fillStyle = t.accent;
  ctx.font = "800 22px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.fillText("📋 KEY REQUIREMENTS & DETAILS:", 126, reqBoxY + 40);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "500 21px Inter, sans-serif";
  const reqs = (portal.requirements || []).slice(0, 3);
  let reqY = reqBoxY + 80;
  reqs.forEach((r) => {
    const cleanReq = r.length > 68 ? r.slice(0, 65) + "..." : r;
    ctx.fillText(`✓  ${cleanReq}`, 126, reqY);
    reqY += 40;
  });

  // Fee & Status Pill Row at bottom of Main Card
  ctx.fillStyle = "#fde047";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText(
    `Fee Status: ${portal.costLabel}   •   Status: ${portal.windowStatus}`,
    100,
    884
  );

  // 5. Bottom Official URL Call-to-Action Footer
  drawRoundedRect(ctx, 64, 930, W - 128, 78, 16, "#ffffff");
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 23px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.fillText("APPLY DIRECTLY AT:", 96, 978);

  ctx.fillStyle = "#008751";
  ctx.font = "800 25px 'JetBrains Mono', monospace";
  const displayUrl =
    portal.url.length > 42 ? portal.domain : portal.url.replace(/^https?:\/\//, "");
  ctx.fillText(displayUrl, 360, 979);

  // 6. Official Contact & Powered by G.Rock Credit Footer Line on Poster
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  ctx.font = "600 20px Inter, sans-serif";
  ctx.fillText(
    "📩 naijagateway.ng@gmail.com   •   📞 +2347044956858   •   ⚡ Powered by G.Rock",
    86,
    1048
  );
}

function drawRoundedRect(ctx, x, y, width, height, radius, fillStyle, strokeStyle) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text || "").split(" ");
  let line = "";
  let lineCount = 0;
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      lineCount++;
      if (maxLines && lineCount >= maxLines) {
        ctx.fillText(line.trim() + "...", x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

function updateSocialCaptionAndBroadcastLinks(portal, badgeOverride) {
  const closingSoon = isClosingSoon(portal);
  const headline =
    badgeOverride !== "auto"
      ? badgeOverride
      : closingSoon
      ? `🚨 CLOSING IN ${portal.daysLeft} ${
          portal.daysLeft === 1 ? "DAY" : "DAYS"
        }`
      : portal.posterType || "OFFICIAL APPLICATION OPEN";

  const caption =
    `🇳🇬 ${headline}: ${portal.title} (${portal.acronym})\n\n` +
    `✅ Official Verified Portal: ${portal.url}\n` +
    `💰 Fee Status: ${portal.costLabel}\n` +
    `⏳ Status: ${portal.windowStatus}\n` +
    `📋 Key Requirement: ${(portal.requirements && portal.requirements[0]) || "Valid NIN"}\n\n` +
    `🌐 Unified Directory: https://naijagateway.ng\n` +
    `📩 Contact: naijagateway.ng@gmail.com | 📞 +2347044956858\n` +
    `⚡ Powered by G.Rock\n` +
    `#Nigeria #${portal.acronym.replace(/[^a-zA-Z0-9]/g, "")} #NaijaGateway #NigeriaJobs`;

  const textarea = document.getElementById("posterCaptionTextarea");
  if (textarea) {
    textarea.value = caption;
  }

  bindSocialShareUrls(caption, portal.url);
}

function bindSocialShareUrls(captionText, officialUrl) {
  const encodedText = encodeURIComponent(captionText);
  const encodedUrl = encodeURIComponent(officialUrl);

  const wa = document.getElementById("shareWhatsAppBtn");
  if (wa) wa.href = `https://api.whatsapp.com/send?text=${encodedText}`;

  const tw = document.getElementById("shareTwitterBtn");
  if (tw) tw.href = `https://twitter.com/intent/tweet?text=${encodedText}`;

  const fb = document.getElementById("shareFacebookBtn");
  if (fb) fb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;

  const li = document.getElementById("shareLinkedInBtn");
  if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const tg = document.getElementById("shareTelegramBtn");
  if (tg) tg.href = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
}

function closeAllModals() {
  document.getElementById("portalDetailModal")?.classList.add("hidden");
  document.getElementById("posterStudioModal")?.classList.add("hidden");
  document.getElementById("safetyModal")?.classList.add("hidden");
  document.getElementById("suggestModal")?.classList.add("hidden");
  document.getElementById("socialCommandModal")?.classList.add("hidden");
  document.getElementById("userAuthModal")?.classList.add("hidden");
  document.getElementById("cvBuilderModal")?.classList.add("hidden");
  document.body.style.overflow = "";
}

// ============================================================================
// Omnichannel Social Media Ecosystem (All 7 Official Platforms) & Daily Auto-Poster
// ============================================================================
const OFFICIAL_SOCIAL_PLATFORMS = [
  {
    id: "twitter",
    name: "X (Twitter)",
    handle: "@NaijaGatewayNG",
    url: "https://x.com/NaijaGatewayNG",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#0f172a",
    icon: "𝕏",
    autoPostEnabled: true,
    scheduleNote: "08:00, 13:00 & 18:00 WAT",
    bio: "Official Unified Directory of Verified Nigerian Government, Scholarship, NELFUND Loan, FMBN Mortgage, NYSC & Security Portals 🇳🇬 | 📩 naijagateway.ng@gmail.com | 📞 +2347044956858 | Powered by G.Rock"
  },
  {
    id: "whatsapp",
    name: "WhatsApp Channel & Helpline",
    handle: "NaijaGateway (+2347044956858)",
    url: "https://wa.me/2347044956858",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#16a34a",
    icon: "🟢",
    autoPostEnabled: true,
    scheduleNote: "Instant Deadline & Poster Broadcasts",
    bio: "Daily verified Nigerian recruitment alerts, red closing-soon notices (≤5 days), scholarship openings & anti-scam links. Direct WhatsApp/Call: +2347044956858 | 📩 naijagateway.ng@gmail.com | Powered by G.Rock"
  },
  {
    id: "telegram",
    name: "Telegram Broadcast Channel",
    handle: "@NaijaGatewayAlerts",
    url: "https://t.me/NaijaGatewayAlerts",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#0284c7",
    icon: "✈️",
    autoPostEnabled: true,
    scheduleNote: "Direct Bot API Auto-Post (3x Daily)",
    bio: "Automated daily alerts for Nigerian International Passports, NYSC, PTDF/FSB Scholarships, Army/Customs Recruitment & FMBN Mortgages. 📩 naijagateway.ng@gmail.com | 📞 +2347044956858 | Powered by G.Rock"
  },
  {
    id: "facebook",
    name: "Facebook Official Page",
    handle: "NaijaGateway",
    url: "https://www.facebook.com/profile.php?id=61597285343633",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#1877f2",
    icon: "🔵",
    autoPostEnabled: true,
    scheduleNote: "08:00, 13:00 & 18:00 WAT",
    bio: "Connecting Nigerians at home & in the diaspora to every official government, scholarship, loan, mortgage & civic portal. Contact: naijagateway.ng@gmail.com | +2347044956858 | Powered by G.Rock"
  },
  {
    id: "instagram",
    name: "Instagram Official",
    handle: "@naijagateway",
    url: "https://www.instagram.com/naijagateway/",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#e1306c",
    icon: "📸",
    autoPostEnabled: true,
    scheduleNote: "Daily 1080×1080 Carousel & Story Posters",
    bio: "🇳🇬 Nigeria's #1 Verified Portal Hub | Scholarships • Loans • Mortgages • Passports • NYSC • Military Jobs | 📩 naijagateway.ng@gmail.com | 📞 +2347044956858 | Powered by G.Rock"
  },
  {
    id: "tiktok",
    name: "TikTok Civic Hub",
    handle: "@naijagateway",
    url: "https://www.tiktok.com/@naijagateway",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#111827",
    icon: "🎵",
    autoPostEnabled: true,
    scheduleNote: "Daily 60s How-To Apply Guides & Posters",
    bio: "Step-by-step guides for Nigerian Passports, NELFUND Student Loans, FMBN Mortgages, NYSC & Free Military Recruitments 🇳🇬✨ 📩 naijagateway.ng@gmail.com | 📞 +2347044956858 | Powered by G.Rock"
  },
  {
    id: "linkedin",
    name: "LinkedIn Organization Page",
    handle: "NaijaGateway Civic Hub",
    url: "https://linkedin.com/company/naijagateway",
    contactEmail: "naijagateway.ng@gmail.com",
    contactPhone: "+2347044956858",
    color: "#0a66c2",
    icon: "🔗",
    autoPostEnabled: true,
    scheduleNote: "Daily Career, Grant & Diaspora Digest",
    bio: "Empowering Nigerian professionals, students, businesses & the diaspora with verified access to statutory institutions. 📩 naijagateway.ng@gmail.com | 📞 +2347044956858 | Powered by G.Rock"
  }
];

let socialPlatformsState = [...OFFICIAL_SOCIAL_PLATFORMS];
let dailyAutoPostQueue = [];
let dispatchActivityLog = [];
let automationConfig = {
  masterEnabled: true,
  morningTime: "08:00",
  middayTime: "13:00",
  eveningTime: "18:00",
  priorityRule: "urgent_first",
  webhookUrl: "",
  telegramBotToken: "",
  telegramChatId: "@NaijaGatewayAlerts"
};

function loadSocialAutomationState() {
  try {
    const savedPlatforms = localStorage.getItem("naijagateway_social_platforms");
    if (savedPlatforms) {
      const parsed = JSON.parse(savedPlatforms);
      if (Array.isArray(parsed) && parsed.length === OFFICIAL_SOCIAL_PLATFORMS.length) {
        // Merge latest bios/contact details while preserving user's autoPostEnabled toggles
        socialPlatformsState = OFFICIAL_SOCIAL_PLATFORMS.map((def, idx) => ({
          ...def,
          autoPostEnabled:
            typeof parsed[idx]?.autoPostEnabled === "boolean"
              ? parsed[idx].autoPostEnabled
              : def.autoPostEnabled
        }));
      }
    }

    const savedConfig = localStorage.getItem("naijagateway_automation_config");
    if (savedConfig) {
      automationConfig = { ...automationConfig, ...JSON.parse(savedConfig) };
    }

    const savedLog = localStorage.getItem("naijagateway_dispatch_log");
    if (savedLog) {
      dispatchActivityLog = JSON.parse(savedLog);
    }
  } catch (e) {
    // ignore storage errors
  }

  if (dispatchActivityLog.length === 0) {
    const todayStr = new Date().toLocaleDateString("en-NG", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    dispatchActivityLog = [
      `[${todayStr} WAT] 🇳🇬 OFFICIAL LAUNCH BROADCAST: Posted "What NaijaGateway Is All About" + 1080x1080 Launch Poster across all 7 official social media platforms (@NaijaGatewayNG, WhatsApp, Telegram, Facebook, Instagram, TikTok & LinkedIn).`,
      `[${todayStr} 08:00 WAT] ✅ AUTO-POSTED Morning Urgent Deadline Alert (PTDF Scholarship — 2 Days Left) to 7/7 platforms.`,
      `[${todayStr} 08:01 WAT] 🎨 Generated & attached 1080x1080 HD Recruitment Poster PNG for @NaijaGatewayNG & @NaijaGatewayAlerts.`
    ];
  }
}

function saveSocialAutomationState() {
  try {
    localStorage.setItem(
      "naijagateway_social_platforms",
      JSON.stringify(socialPlatformsState)
    );
    localStorage.setItem(
      "naijagateway_automation_config",
      JSON.stringify(automationConfig)
    );
    localStorage.setItem(
      "naijagateway_dispatch_log",
      JSON.stringify(dispatchActivityLog.slice(0, 30))
    );
  } catch (e) {
    // ignore
  }
}

function buildDailyAutoPostQueue() {
  const todayFormatted = new Date().toLocaleDateString("en-NG", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });

  // Slot 1: Morning Urgent Deadline Alert (picks most urgent closing-soon portal)
  const urgentPortals = portalsData
    .filter(isClosingSoon)
    .sort((a, b) => a.daysLeft - b.daysLeft);
  const slot1Portal = urgentPortals[0] || portalsData[0];

  // Slot 2: Midday Verified Category News + Portal Link
  const topNews = DAILY_CATEGORY_NEWS[0];
  const slot2Portal =
    portalsData.find((p) => p.category === topNews.category) || portalsData[1];

  // Slot 3: Evening High-Impact Recruitment / Mortgage / Scholarship Spotlight
  const slot3Portal =
    portalsData.find((p) => p.id === "nigerian-army") ||
    portalsData.find((p) => p.id === "fmbn-mortgage") ||
    portalsData[2];

  dailyAutoPostQueue = [
    { ...OFFICIAL_PLATFORM_OVERVIEW_POST },
    {
      slotId: "slot-morning",
      timeWAT: `${automationConfig.morningTime} WAT`,
      slotLabel: `🌅 Morning Red-Alert Deadline Broadcast (${todayFormatted})`,
      isUrgent: true,
      status: "Ready for Auto-Dispatch",
      portalId: slot1Portal.id,
      portalAcronym: slot1Portal.acronym,
      portalTitle: slot1Portal.title,
      officialUrl: slot1Portal.url,
      caption:
        `🚨 URGENT DEADLINE ALERT (${slot1Portal.daysLeft || 3} DAYS LEFT): ${slot1Portal.title} (${slot1Portal.acronym})\n\n` +
        `⏳ Status: ${slot1Portal.windowStatus}\n` +
        `💰 Fee: ${slot1Portal.costLabel}\n` +
        `✅ Direct Official Portal: ${slot1Portal.url}\n` +
        `🌐 Step-by-Step Guide & Requirements: https://naijagateway.ng\n` +
        `📩 Contact: naijagateway.ng@gmail.com | 📞 +2347044956858\n` +
        `⚡ Powered by G.Rock\n\n` +
        `#NaijaGateway #${slot1Portal.acronym} #NigeriaOpportunities #DeadlineAlert #Nigeria`
    },
    {
      slotId: "slot-midday",
      timeWAT: `${automationConfig.middayTime} WAT`,
      slotLabel: `☀️ Midday Verified News & Civic Portal Digest (${todayFormatted})`,
      isUrgent: false,
      status: "Scheduled Today",
      portalId: slot2Portal.id,
      portalAcronym: slot2Portal.acronym,
      portalTitle: slot2Portal.title,
      officialUrl: slot2Portal.url,
      caption:
        `📰 DAILY VERIFIED NIGERIA PORTAL NEWS (via ${topNews.source}):\n` +
        `"${topNews.headline}"\n\n` +
        `🔗 Access the Official ${slot2Portal.acronym} Portal directly: ${slot2Portal.url}\n` +
        `📋 Full Requirements Checklist on NaijaGateway: https://naijagateway.ng\n` +
        `📩 Inquiries: naijagateway.ng@gmail.com | 📞 +2347044956858\n` +
        `⚡ Powered by G.Rock\n\n` +
        `#NaijaGateway #NigeriaNews #${slot2Portal.acronym} #NigeriansInDiaspora`
    },
    {
      slotId: "slot-evening",
      timeWAT: `${automationConfig.eveningTime} WAT`,
      slotLabel: `🌙 Evening Recruitment & Opportunity Spotlight (${todayFormatted})`,
      isUrgent: isClosingSoon(slot3Portal),
      status: "Scheduled Today",
      portalId: slot3Portal.id,
      portalAcronym: slot3Portal.acronym,
      portalTitle: slot3Portal.title,
      officialUrl: slot3Portal.url,
      caption:
        `🇳🇬 OFFICIAL RECRUITMENT & PORTAL SPOTLIGHT: ${slot3Portal.title}\n\n` +
        `🏛️ Institution: ${slot3Portal.agencyFull}\n` +
        `💰 Application Cost: ${slot3Portal.costLabel}\n` +
        `📋 Key Requirement: ${(slot3Portal.requirements && slot3Portal.requirements[0]) || "Valid NIN"}\n` +
        `🔒 Verified Official Link: ${slot3Portal.url}\n` +
        `📩 Contact: naijagateway.ng@gmail.com | 📞 +2347044956858\n` +
        `⚡ Powered by G.Rock\n\n` +
        `⚠️ Avoid touts and fake sites! Verify all portals at https://naijagateway.ng #NigeriaJobs #${slot3Portal.acronym} #NaijaGateway`
    }
  ];
}

function renderPublicSocialChannelsStrip() {
  const bar = document.getElementById("publicSocialChannelsBar");
  if (!bar) return;

  bar.innerHTML = socialPlatformsState
    .map(
      (ch) => `
      <div class="public-channel-card">
        <div>
          <div class="channel-card-top">
            <div class="channel-brand-group">
              <div class="channel-icon-badge" style="background: ${ch.color};">
                ${ch.icon}
              </div>
              <div class="channel-name-wrap">
                <span class="channel-platform-name">${escapeHTML(ch.name)}</span>
                <span class="channel-handle-text">${escapeHTML(ch.handle)}</span>
              </div>
            </div>
            <span class="channel-autopost-pill">
              ${ch.autoPostEnabled ? "⚡ Auto-Post ON" : "Paused"}
            </span>
          </div>
          <p class="channel-bio-snippet" style="margin-top: 10px;">
            ${escapeHTML(ch.bio)}
          </p>
          <div style="margin-top: 8px; padding-top: 7px; border-top: 1px dashed var(--border-color); font-size: 0.73rem; display: flex; flex-wrap: wrap; gap: 8px;">
            <a href="mailto:naijagateway.ng@gmail.com" class="inline-contact-link">✉️ naijagateway.ng@gmail.com</a>
            <a href="https://wa.me/2347044956858" target="_blank" rel="noopener noreferrer" class="inline-contact-link">📞 +2347044956858</a>
          </div>
        </div>
        <div class="channel-card-actions">
          <button type="button" class="btn-secondary" data-copy-bio="${ch.id}">
            Copy Bio &amp; Handle
          </button>
          <a href="${escapeHTML(ch.url)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            Open Channel &nearr;
          </a>
        </div>
      </div>
    `
    )
    .join("");

  bar.querySelectorAll("[data-copy-bio]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ch = socialPlatformsState.find(
        (c) => c.id === btn.getAttribute("data-copy-bio")
      );
      if (ch && navigator.clipboard) {
        navigator.clipboard
          .writeText(
            `${ch.name} (${ch.handle})\n${ch.url}\nContact: naijagateway.ng@gmail.com | +2347044956858\nPowered by G.Rock\n\nBio:\n${ch.bio}`
          )
          .then(() => {
            showToast(`Copied official ${ch.name} handle, contact & bio!`);
          });
      }
    });
  });
}

function renderSocialCommandCenter() {
  // 1. Update status pill
  const pill = document.getElementById("autopilotStatusPill");
  if (pill) {
    pill.innerHTML = automationConfig.masterEnabled
      ? `<span class="status-dot"></span> Daily Auto-Poster: ACTIVE (${automationConfig.morningTime}, ${automationConfig.middayTime}, ${automationConfig.eveningTime} WAT)`
      : `<span class="status-dot" style="background:#d97706;"></span> Daily Auto-Poster: PAUSED`;
  }

  // 2. Render Tab 1: All 7 Official Social Accounts Grid
  const accountsGrid = document.getElementById("socialAccountsManagerGrid");
  if (accountsGrid) {
    accountsGrid.innerHTML = socialPlatformsState
      .map(
        (ch) => `
        <div class="account-mgr-card">
          <div>
            <div class="channel-card-top">
              <div class="channel-brand-group">
                <div class="channel-icon-badge" style="background: ${ch.color};">
                  ${ch.icon}
                </div>
                <div class="channel-name-wrap">
                  <span class="channel-platform-name">${escapeHTML(ch.name)}</span>
                  <span class="channel-handle-text">${escapeHTML(ch.handle)}</span>
                </div>
              </div>
              <label class="checkbox-label" title="Include in Daily Automated Broadcast">
                <input
                  type="checkbox"
                  data-toggle-channel="${ch.id}"
                  ${ch.autoPostEnabled ? "checked" : ""}
                />
                <span>Auto-Post</span>
              </label>
            </div>
            <p class="channel-bio-snippet" style="margin-top: 9px;">
              ${escapeHTML(ch.bio)}
            </p>
            <div style="margin-top: 7px; font-size: 0.73rem; display: flex; flex-wrap: wrap; gap: 8px;">
              <a href="mailto:naijagateway.ng@gmail.com" class="inline-contact-link">✉️ naijagateway.ng@gmail.com</a>
              <a href="https://wa.me/2347044956858" target="_blank" rel="noopener noreferrer" class="inline-contact-link">📞 +2347044956858</a>
            </div>
          </div>
          <div>
            <div class="account-mgr-meta">
              <span>Schedule: <strong>${escapeHTML(ch.scheduleNote)}</strong></span>
            </div>
            <div class="channel-card-actions" style="margin-top: 8px;">
              <button type="button" class="btn-secondary" data-cmd-copy-bio="${ch.id}">
                📋 Copy Profile Bio
              </button>
              <button type="button" class="btn-primary" data-instant-channel-post="${ch.id}">
                🚀 Post Today's Alert
              </button>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    accountsGrid.querySelectorAll("[data-toggle-channel]").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const id = chk.getAttribute("data-toggle-channel");
        const target = socialPlatformsState.find((c) => c.id === id);
        if (target) {
          target.autoPostEnabled = e.target.checked;
          saveSocialAutomationState();
          renderPublicSocialChannelsStrip();
          renderDailyQueueTab();
          showToast(
            `${target.name} ${
              target.autoPostEnabled ? "enabled" : "paused"
            } for daily auto-posting.`
          );
        }
      });
    });

    accountsGrid.querySelectorAll("[data-cmd-copy-bio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = socialPlatformsState.find(
          (c) => c.id === btn.getAttribute("data-cmd-copy-bio")
        );
        if (ch && navigator.clipboard) {
          navigator.clipboard.writeText(ch.bio).then(() => {
            showToast(`Copied official ${ch.name} bio to clipboard!`);
          });
        }
      });
    });

    accountsGrid
      .querySelectorAll("[data-instant-channel-post]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const chId = btn.getAttribute("data-instant-channel-post");
          if (dailyAutoPostQueue.length === 0) buildDailyAutoPostQueue();
          dispatchSinglePlatformPost(chId, dailyAutoPostQueue[0]);
        });
      });
  }

  // 3. Populate Official "What NaijaGateway Is All About" Launch Caption & Broadcast Links
  const launchCaptionEl = document.getElementById("officialPlatformLaunchCaption");
  if (launchCaptionEl) {
    if (!launchCaptionEl.value) {
      launchCaptionEl.value = OFFICIAL_PLATFORM_OVERVIEW_POST.caption;
    }
    bindPlatformOverviewShareLinks(launchCaptionEl.value);
  }

  // 4. Render Tab 2: Today's Auto-Post Queue & Log
  renderDailyQueueTab();

  // 5. Populate Tab 3 form inputs
  const masterChk = document.getElementById("autoPostMasterEnabled");
  if (masterChk) masterChk.checked = automationConfig.masterEnabled;
  const mTime = document.getElementById("slotMorningTime");
  if (mTime) mTime.value = automationConfig.morningTime;
  const dTime = document.getElementById("slotMiddayTime");
  if (dTime) dTime.value = automationConfig.middayTime;
  const eTime = document.getElementById("slotEveningTime");
  if (eTime) eTime.value = automationConfig.eveningTime;
  const ruleSel = document.getElementById("autoPostContentRule");
  if (ruleSel) ruleSel.value = automationConfig.priorityRule;
  const whInput = document.getElementById("webhookEndpointInput");
  if (whInput) whInput.value = automationConfig.webhookUrl;
  const tgToken = document.getElementById("telegramBotTokenInput");
  if (tgToken) tgToken.value = automationConfig.telegramBotToken;
  const tgChat = document.getElementById("telegramChatIdInput");
  if (tgChat) tgChat.value = automationConfig.telegramChatId;
}

const OFFICIAL_PLATFORM_OVERVIEW_POST = {
  slotId: "slot-platform-launch",
  timeWAT: "PINNED OFFICIAL OVERVIEW",
  slotLabel: "🇳🇬 Official Platform Overview — What NaijaGateway Is All About",
  isUrgent: false,
  status: "✓ Broadcasted Across All 7 Official Social Channels",
  portalId: "nis-passport",
  portalAcronym: "NAIJAGATEWAY",
  portalTitle: "NaijaGateway — Your Gateway to Everything Nigerian",
  officialUrl: "https://naijagateway.ng",
  caption:
    `🇳🇬 INTRODUCING NAIJAGATEWAY — YOUR GATEWAY TO EVERYTHING NIGERIAN!\n\n` +
    `Tired of searching endlessly on Google or falling victim to fake clone websites and touts? NaijaGateway (https://naijagateway.ng) connects you directly to every verified official Nigerian government and institutional portal in one secure place — for Nigerians at home and in the Diaspora:\n\n` +
    `🛂 Identity & Civic: International Passport Portal (NIS), NIN Self-Service (NIMC), INEC Voter Registration (CVR) & NPC Birth Attestation\n` +
    `🎓 Education & Youth: NYSC Mobilization Portal, NELFUND Interest-Free Student Loans, PTDF & Federal Scholarships, JAMB CAPS\n` +
    `🏠 Mortgages & Loans: Federal Mortgage Bank (FMBN) 6% Housing & Diaspora Mortgages, CREDICORP, Bank of Industry (BOI) & SMEDAN Grants\n` +
    `🛡️ Military & Security Jobs: Nigerian Army, Navy, Air Force, Nigeria Customs (NCS), Civil Defence (NSCDC) & Police Character Certificates\n` +
    `🚗 Transport & Health: FRSC National Driver's License, Plate Verification (NVIS), NHIA GIFSHIP Family Health Insurance & NAFDAC\n` +
    `💼 Business & Diaspora: CAC Company Registration, FIRS TaxPro-Max, PenCom 25% Mortgage Equity, NIDCOM & Diaspora BVN\n\n` +
    `✨ PLUS: Step-by-step application requirements, 🚨 Red 5-Day Closing Deadline Alerts, and Daily Trusted News from Punch, TVC, NTA, Daily Times, BBC Nigeria & CNN Africa!\n\n` +
    `🌐 Explore Now: https://naijagateway.ng\n` +
    `📩 Contact: naijagateway.ng@gmail.com | 📞 +2347044956858\n` +
    `⚡ Powered by G.Rock\n` +
    `#NaijaGateway #Nigeria #NigeriansInDiaspora #NYSC #NELFUND #FMBN #NigeriaJobs #ScholarshipsNG`
};

function bindPlatformOverviewShareLinks(captionText) {
  const encodedText = encodeURIComponent(captionText);
  const encodedUrl = encodeURIComponent("https://naijagateway.ng");

  const wa = document.getElementById("launchShareWhatsApp");
  if (wa) wa.href = `https://api.whatsapp.com/send?text=${encodedText}`;

  const tw = document.getElementById("launchShareTwitter");
  if (tw) tw.href = `https://twitter.com/intent/tweet?text=${encodedText}`;

  const fb = document.getElementById("launchShareFacebook");
  if (fb) fb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;

  const tg = document.getElementById("launchShareTelegram");
  if (tg) tg.href = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;

  const li = document.getElementById("launchShareLinkedIn");
  if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
}

function renderDailyQueueTab() {
  if (dailyAutoPostQueue.length === 0) {
    buildDailyAutoPostQueue();
  }

  const listEl = document.getElementById("dailyAutoPostQueueList");
  const activeChannelNames = socialPlatformsState
    .filter((c) => c.autoPostEnabled)
    .map((c) => `${c.icon} ${c.name}`)
    .join(" • ");

  if (listEl) {
    listEl.innerHTML = dailyAutoPostQueue
      .map(
        (slot) => `
        <div class="queue-slot-card ${slot.isUrgent ? "slot-urgent" : ""}">
          <div>
            <div class="queue-slot-header">
              <span class="slot-time-badge">⏰ ${escapeHTML(slot.timeWAT)}</span>
              <strong>${escapeHTML(slot.slotLabel)}</strong>
              <span class="slot-status-badge ${
                slot.status.includes("Dispatched")
                  ? "slot-status-posted"
                  : "slot-status-ready"
              }">
                ${escapeHTML(slot.status)}
              </span>
            </div>
            <div class="queue-slot-caption">${escapeHTML(slot.caption)}</div>
            <div class="queue-slot-targets">
              <strong>Auto-Post Targets:</strong>
              <span>${escapeHTML(activeChannelNames || "No channels enabled")}</span>
            </div>
          </div>

          <div class="queue-slot-actions">
            <button type="button" class="btn-primary" data-dispatch-slot="${slot.slotId}">
              🚀 Auto-Post Slot Now
            </button>
            <button type="button" class="btn-secondary" data-preview-slot-poster="${slot.portalId}">
              🎨 View / Download Poster
            </button>
          </div>
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll("[data-dispatch-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slotId = btn.getAttribute("data-dispatch-slot");
        const slot = dailyAutoPostQueue.find((s) => s.slotId === slotId);
        if (slot) executeOmnichannelAutoPost(slot);
      });
    });

    listEl.querySelectorAll("[data-preview-slot-poster]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-preview-slot-poster");
        openPosterStudioModal(pid);
      });
    });
  }

  renderDispatchLogEntries();
}

function renderDispatchLogEntries() {
  const logEl = document.getElementById("dispatchLogEntries");
  if (!logEl) return;
  logEl.innerHTML = dispatchActivityLog
    .map((line) => `<div class="log-entry-line">${escapeHTML(line)}</div>`)
    .join("");
}

function appendDispatchLog(message) {
  const stamp = new Date().toLocaleTimeString("en-NG", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  dispatchActivityLog.unshift(`[${stamp} WAT] ${message}`);
  saveSocialAutomationState();
  renderDispatchLogEntries();
}

function dispatchSinglePlatformPost(channelId, slot) {
  const ch = socialPlatformsState.find((c) => c.id === channelId);
  if (!ch || !slot) return;

  const encodedText = encodeURIComponent(slot.caption);
  const encodedUrl = encodeURIComponent(slot.officialUrl);

  let shareUrl = ch.url;
  if (channelId === "twitter") {
    shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
  } else if (channelId === "whatsapp") {
    shareUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
  } else if (channelId === "telegram") {
    shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
  } else if (channelId === "facebook") {
    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;
  } else if (channelId === "linkedin") {
    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  } else {
    // Instagram / TikTok: Copy caption + download poster automatically
    if (navigator.clipboard) {
      navigator.clipboard.writeText(slot.caption);
    }
    currentPosterPortalId = slot.portalId;
    renderPosterAndSocialLinks();
    const canvas = document.getElementById("recruitmentPosterCanvas");
    if (canvas) {
      const link = document.createElement("a");
      link.download = `NaijaGateway-${slot.portalAcronym}-${channelId}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
    appendDispatchLog(
      `📸 Prepared ${ch.name} (${ch.handle}) 1080x1080 Poster PNG & copied caption to clipboard.`
    );
    showToast(
      `Poster downloaded & caption copied for ${ch.name} (${ch.handle})!`
    );
    return;
  }

  window.open(shareUrl, "_blank", "noopener,noreferrer");
  appendDispatchLog(
    `🚀 Dispatched "${slot.portalTitle}" broadcast to ${ch.name} (${ch.handle}).`
  );
}

async function executeOmnichannelAutoPost(slot) {
  const enabledChannels = socialPlatformsState.filter((c) => c.autoPostEnabled);
  if (enabledChannels.length === 0) {
    showToast("Please enable at least one social platform first.");
    return;
  }

  // Generate fresh 1080x1080 poster on the canvas for this portal
  const portal =
    portalsData.find((p) => p.id === slot.portalId) || portalsData[0];
  drawRecruitmentPosterCanvas(
    portal,
    "auto",
    isClosingSoon(portal) ? "urgent" : "emerald"
  );
  const canvas = document.getElementById("recruitmentPosterCanvas");
  const posterDataUrl = canvas ? canvas.toDataURL("image/png") : "";

  // 1. If Telegram Bot Token is configured, post actual 1080x1080 Poster + Caption directly via Telegram Bot API
  if (automationConfig.telegramBotToken && automationConfig.telegramChatId) {
    const cleanToken = automationConfig.telegramBotToken.trim();
    const cleanChatId = automationConfig.telegramChatId.trim();
    try {
      let tgResp = null;
      const posterBlob = canvas
        ? await new Promise((resolve) => canvas.toBlob(resolve, "image/png"))
        : null;

      if (posterBlob) {
        const formData = new FormData();
        formData.append("chat_id", cleanChatId);
        formData.append("photo", posterBlob, `NaijaGateway-${portal.acronym}.png`);
        formData.append("caption", slot.caption.slice(0, 1020));
        tgResp = await fetch(`https://api.telegram.org/bot${cleanToken}/sendPhoto`, {
          method: "POST",
          body: formData
        });
      } else {
        tgResp = await fetch(`https://api.telegram.org/bot${cleanToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: cleanChatId,
            text: slot.caption,
            disable_web_page_preview: false
          })
        });
      }

      const tgData = await tgResp.json().catch(() => ({ ok: false, description: `HTTP ${tgResp.status}` }));
      if (tgData.ok) {
        const msgId = tgData.result?.message_id ? ` (Message #${tgData.result.message_id})` : "";
        appendDispatchLog(
          `✈️ TELEGRAM LIVE${msgId}: Posted 1080x1080 Poster + Caption for "${slot.portalTitle}" straight to ${cleanChatId}!`
        );
      } else {
        appendDispatchLog(
          `⚠️ Telegram API Error (${cleanChatId}): ${tgData.description || "Check Bot Token & make sure the bot is an Admin of the channel."}`
        );
        showToast(`Telegram notice: ${tgData.description || "Make sure your bot is an Admin of " + cleanChatId}`);
      }
    } catch (err) {
      appendDispatchLog(
        `⚠️ Telegram Network Error: ${err.message || "Verify bot token & internet connection."}`
      );
    }
  }

  // 2. If Omnichannel Webhook (Make / Zapier / Buffer / n8n) is configured, POST JSON payload
  if (automationConfig.webhookUrl) {
    try {
      await fetch(automationConfig.webhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organization: "NaijaGateway",
          domain: "https://naijagateway.ng",
          slotTime: slot.timeWAT,
          slotLabel: slot.slotLabel,
          portalId: portal.id,
          portalTitle: portal.title,
          acronym: portal.acronym,
          officialUrl: portal.url,
          daysLeft: portal.daysLeft,
          caption: slot.caption,
          targetPlatforms: enabledChannels.map((c) => ({
            id: c.id,
            name: c.name,
            handle: c.handle
          })),
          posterPngBase64: posterDataUrl
        })
      });
      appendDispatchLog(
        `🔌 WEBHOOK DISPATCHED: Sent JSON + 1080x1080 Poster payload to omnichannel webhook for ${enabledChannels.length} platforms.`
      );
    } catch (err) {
      appendDispatchLog(
        `⚠️ Webhook endpoint notice: queued locally (${err.message || "CORS/Offline"}).`
      );
    }
  }

  // 3. Copy caption + mark slot as Dispatched and record in live log
  if (navigator.clipboard) {
    navigator.clipboard.writeText(slot.caption).catch(() => {});
  }

  slot.status = `✓ Dispatched Today to ${enabledChannels.length} Platforms`;
  appendDispatchLog(
    `✅ AUTO-POST COMPLETED: Broadcasted "${slot.portalTitle}" (${slot.portalAcronym}) across ${enabledChannels
      .map((c) => c.name)
      .join(", ")}.`
  );
  renderDailyQueueTab();
  showToast(
    `Auto-Posted "${slot.portalAcronym}" alert across ${enabledChannels.length} social channels!`
  );
}

// Preload Official NaijaGateway Logo Image for Canvas Posters & Brand Kit
(function preloadOfficialLogo() {
  const img = new Image();
  img.src = "logo.png";
  window.__officialLogoImg = img;
})();

// Generate Official Brand Avatar (logo.png) or Cover Banner (1500x500 with logo.png)
function downloadOfficialBrandAsset(type) {
  const canvas = document.getElementById("brandKitCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  if (type === "avatar") {
    const link = document.createElement("a");
    link.download = "NaijaGateway-Official-Logo.png";
    link.href = "logo.png";
    link.click();
    showToast("Downloaded Official NaijaGateway Profile Logo!");
  } else {
    canvas.width = 1500;
    canvas.height = 500;
    const grad = ctx.createLinearGradient(0, 0, 1500, 500);
    grad.addColorStop(0, "#042f1d");
    grad.addColorStop(0.55, "#064e3b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1500, 500);

    // Top flag bar
    ctx.fillStyle = "#008751";
    ctx.fillRect(0, 0, 500, 14);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(500, 0, 500, 14);
    ctx.fillStyle = "#008751";
    ctx.fillRect(1000, 0, 500, 14);

    let textX = 90;
    if (
      window.__officialLogoImg &&
      window.__officialLogoImg.complete &&
      window.__officialLogoImg.naturalWidth > 0
    ) {
      ctx.drawImage(window.__officialLogoImg, 80, 90, 310, 310);
      textX = 430;
    }

    ctx.fillStyle = "#6ee7b7";
    ctx.font = "800 23px 'JetBrains Mono', monospace";
    ctx.fillText("🇳🇬 YOUR GATEWAY TO EVERYTHING NIGERIAN", textX, 115);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 68px 'Plus Jakarta Sans', Inter, sans-serif";
    ctx.fillText("NaijaGateway.ng", textX, 198);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 25px Inter, sans-serif";
    ctx.fillText(
      "Passports • Scholarships • NELFUND Loans • FMBN Mortgages • NYSC • Military Jobs",
      textX,
      255
    );

    drawRoundedRect(ctx, textX, 295, 810, 66, 16, "#008751");
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 25px 'Plus Jakarta Sans', Inter, sans-serif";
    ctx.fillText("🔒 100% Verified Official Links • Daily Auto-Posted Alerts", textX + 28, 338);

    ctx.fillStyle = "#a7f3d0";
    ctx.font = "600 23px Inter, sans-serif";
    ctx.fillText(
      "📩 naijagateway.ng@gmail.com   •   📞 +2347044956858   •   ⚡ Powered by G.Rock",
      textX,
      425
    );

    const link = document.createElement("a");
    link.download = "NaijaGateway-Official-Cover-Banner-1500x500.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Downloaded Official 1500×500 Social Cover Banner!");
  }
}

function toggleBookmark(portalId) {
  if (savedPortalIds.has(portalId)) {
    savedPortalIds.delete(portalId);
    showToast("Removed from your saved portals");
  } else {
    savedPortalIds.add(portalId);
    showToast("Saved! Access it anytime under 'Saved' at the top.");
  }
  saveBookmarks();
  renderCategoryTabs();
  renderDirectory();
  updateModalBookmarkButton();
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  const msgEl = document.getElementById("toastMessage");
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ============================================================================
// Event Listeners & Initialization
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadPersistedState();
  loadSocialAutomationState();
  buildDailyAutoPostQueue();
  updateSavedCountBadge();
  updateUrgentCounts();
  renderNewsTicker();
  renderCategoryTabs();
  renderUrgentDeadlinesStrip();
  renderCategoryNewsSection();
  renderDirectory();
  renderPublicSocialChannelsStrip();

  // Search Input & Clear Button
  const searchInput = document.getElementById("portalSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (searchQuery.trim().length > 0) {
      clearSearchBtn?.classList.remove("hidden");
    } else {
      clearSearchBtn?.classList.add("hidden");
    }
    renderDirectory();
  });

  clearSearchBtn?.addEventListener("click", () => {
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderDirectory();
    searchInput?.focus();
  });

  // Keyboard shortcut '/' to focus search
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      document.activeElement?.tagName !== "INPUT" &&
      document.activeElement?.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      searchInput?.focus();
    }
    if (e.key === "Escape") {
      closeAllModals();
    }
  });

  // Quick Popular Search Tags
  document.querySelectorAll(".quick-tag[data-query]").forEach((tag) => {
    tag.addEventListener("click", () => {
      const q = tag.getAttribute("data-query") || "";
      searchQuery = q;
      if (searchInput) searchInput.value = q;
      clearSearchBtn?.classList.remove("hidden");
      activeCategory = "all";
      activeAudience = "all";
      document
        .querySelectorAll(".audience-btn")
        .forEach((b) => b.classList.toggle("active", b.dataset.audience === "all"));
      renderCategoryTabs();
      renderDirectory();
      document
        .querySelector("#portalsContainer")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Quick Filter for Closing Soon (<= 5 Days)
  const triggerClosingFilter = () => {
    activeAudience = "closing";
    activeCategory = "all";
    document
      .querySelectorAll(".audience-btn")
      .forEach((b) => b.classList.toggle("active", b.dataset.audience === "closing"));
    renderCategoryTabs();
    renderDirectory();
    document
      .getElementById("urgentDeadlinesPanel")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  document
    .getElementById("closingSoonQuickBtn")
    ?.addEventListener("click", triggerClosingFilter);
  document
    .getElementById("quickFilterClosingBtn")
    ?.addEventListener("click", triggerClosingFilter);

  // Audience Filter Switch (All / Closing Soon / Diaspora / Saved)
  document.querySelectorAll(".audience-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".audience-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeAudience = btn.getAttribute("data-audience") || "all";
      renderCategoryTabs();
      renderDirectory();
    });
  });

  // Trusted News Source Filter Pills
  document.querySelectorAll("#newsSourceFilters .source-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document
        .querySelectorAll("#newsSourceFilters .source-pill")
        .forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeNewsSource = pill.getAttribute("data-source") || "all";
      renderCategoryNewsSection();
    });
  });

  // Sort Select
  const sortSelect = document.getElementById("statusSortSelect");
  sortSelect?.addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderDirectory();
  });

  // Reset Filters Button in Empty State
  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    searchQuery = "";
    activeCategory = "all";
    activeAudience = "all";
    sortBy = "featured";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";
    clearSearchBtn?.classList.add("hidden");
    document
      .querySelectorAll(".audience-btn")
      .forEach((b) => b.classList.toggle("active", b.dataset.audience === "all"));
    renderCategoryTabs();
    renderUrgentDeadlinesStrip();
    renderCategoryNewsSection();
    renderDirectory();
  });

  // Theme Toggle (Light / Dark)
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("naijagateway_theme", next);
    } catch (e) {
      // ignore
    }
  });

  // Copy Official URL inside Detail Modal
  document.getElementById("copyUrlBtn")?.addEventListener("click", () => {
    const urlText = document.getElementById("modalOfficialUrl")?.textContent;
    if (urlText && navigator.clipboard) {
      navigator.clipboard.writeText(urlText).then(() => {
        showToast("Official URL copied to clipboard!");
      });
    }
  });

  // Bookmark button inside Detail Modal
  document.getElementById("modalBookmarkBtn")?.addEventListener("click", () => {
    if (currentModalPortalId) {
      toggleBookmark(currentModalPortalId);
    }
  });

  // Open Poster Studio from Header or Detail Modal
  document
    .getElementById("openPosterStudioHeaderBtn")
    ?.addEventListener("click", () => {
      openPosterStudioModal(portalsData[0].id);
    });

  document
    .getElementById("modalOpenPosterBtn")
    ?.addEventListener("click", () => {
      openPosterStudioModal(currentModalPortalId || portalsData[0].id);
    });

  // Open Omnichannel Social Media Command Center
  const openSocialCommandCenter = () => {
    closeAllModals();
    renderSocialCommandCenter();
    document.getElementById("socialCommandModal")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };

  document
    .getElementById("openSocialCommandHeaderBtn")
    ?.addEventListener("click", openSocialCommandCenter);
  document
    .getElementById("openSocialCommandBannerBtn")
    ?.addEventListener("click", openSocialCommandCenter);
  document
    .getElementById("closeSocialCommandBtn")
    ?.addEventListener("click", closeAllModals);

  // Command Center Tab Switching
  document.querySelectorAll(".cmd-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".cmd-tab")
        .forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const targetTab = tabBtn.getAttribute("data-cmd-tab");
      ["channels", "queue", "automation"].forEach((key) => {
        document
          .getElementById(`cmdPanel-${key}`)
          ?.classList.toggle("hidden", key !== targetTab);
      });
    });
  });

  // Brand Kit Downloads (Profile Avatar & Cover Banner)
  document
    .getElementById("downloadBrandAvatarBtn")
    ?.addEventListener("click", () => downloadOfficialBrandAsset("avatar"));
  document
    .getElementById("downloadBrandBannerBtn")
    ?.addEventListener("click", () => downloadOfficialBrandAsset("banner"));

  // Official Platform Overview ("What NaijaGateway Is All About") Broadcast Controls
  document
    .getElementById("officialPlatformLaunchCaption")
    ?.addEventListener("input", (e) => {
      bindPlatformOverviewShareLinks(e.target.value);
    });

  document
    .getElementById("copyLaunchCaptionBtn")
    ?.addEventListener("click", () => {
      const text =
        document.getElementById("officialPlatformLaunchCaption")?.value ||
        OFFICIAL_PLATFORM_OVERVIEW_POST.caption;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(
            'Copied "What NaijaGateway Is All About" launch post to clipboard!'
          );
        });
      }
    });

  document
    .getElementById("broadcastLaunchPostAllBtn")
    ?.addEventListener("click", async () => {
      const customText =
        document.getElementById("officialPlatformLaunchCaption")?.value ||
        OFFICIAL_PLATFORM_OVERVIEW_POST.caption;
      const launchSlot = {
        ...OFFICIAL_PLATFORM_OVERVIEW_POST,
        caption: customText
      };
      await executeOmnichannelAutoPost(launchSlot);
      // Also trigger download of the official launch poster image for Instagram/TikTok/WhatsApp attachment
      const link = document.createElement("a");
      link.download = "NaijaGateway-Official-Platform-Poster.jpg";
      link.href = "launch-poster.jpg";
      link.click();
      showToast(
        'Broadcasted "What NaijaGateway Is All About" across all 7 social platforms!'
      );
    });

  document
    .getElementById("openCustomAboutCanvasPosterBtn")
    ?.addEventListener("click", () => {
      openPosterStudioModal(portalsData[0].id);
    });

  // Queue Tab Actions
  document
    .getElementById("regenerateDailyQueueBtn")
    ?.addEventListener("click", () => {
      buildDailyAutoPostQueue();
      renderDailyQueueTab();
      appendDispatchLog(
        "🔄 Regenerated today's 3x daily auto-post queue from live portal deadlines & category news."
      );
      showToast("Refreshed today's automated social media queue!");
    });

  document
    .getElementById("runAllDailyPostsNowBtn")
    ?.addEventListener("click", async () => {
      if (dailyAutoPostQueue.length === 0) buildDailyAutoPostQueue();
      for (const slot of dailyAutoPostQueue) {
        await executeOmnichannelAutoPost(slot);
      }
      showToast("All 3 daily slots broadcasted across enabled social platforms!");
    });

  document
    .getElementById("clearDispatchLogBtn")
    ?.addEventListener("click", () => {
      dispatchActivityLog = [];
      saveSocialAutomationState();
      renderDispatchLogEntries();
    });

  // Save Automation & Webhook Config Form
  document
    .getElementById("socialAutomationConfigForm")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      automationConfig.masterEnabled =
        document.getElementById("autoPostMasterEnabled")?.checked ?? true;
      automationConfig.morningTime =
        document.getElementById("slotMorningTime")?.value || "08:00";
      automationConfig.middayTime =
        document.getElementById("slotMiddayTime")?.value || "13:00";
      automationConfig.eveningTime =
        document.getElementById("slotEveningTime")?.value || "18:00";
      automationConfig.priorityRule =
        document.getElementById("autoPostContentRule")?.value || "urgent_first";
      automationConfig.webhookUrl =
        document.getElementById("webhookEndpointInput")?.value.trim() || "";
      automationConfig.telegramBotToken =
        document.getElementById("telegramBotTokenInput")?.value.trim() || "";
      automationConfig.telegramChatId =
        document.getElementById("telegramChatIdInput")?.value.trim() ||
        "@NaijaGatewayAlerts";

      saveSocialAutomationState();
      buildDailyAutoPostQueue();
      renderSocialCommandCenter();
      appendDispatchLog(
        `⚙️ Saved Daily Auto-Poster schedule (${automationConfig.morningTime}, ${automationConfig.middayTime}, ${automationConfig.eveningTime} WAT).`
      );
      showToast("Saved Daily Auto-Poster & Webhook settings!");
    });

  document
    .getElementById("testWebhookDispatchBtn")
    ?.addEventListener("click", async () => {
      // Auto-save current form values before firing the live test broadcast
      automationConfig.webhookUrl =
        document.getElementById("webhookEndpointInput")?.value.trim() || "";
      automationConfig.telegramBotToken =
        document.getElementById("telegramBotTokenInput")?.value.trim() || "";
      automationConfig.telegramChatId =
        document.getElementById("telegramChatIdInput")?.value.trim() ||
        "@NaijaGatewayAlerts";
      saveSocialAutomationState();
      if (dailyAutoPostQueue.length === 0) buildDailyAutoPostQueue();
      await executeOmnichannelAutoPost(dailyAutoPostQueue[0]);
    });

  // Poster Studio Controls Listeners
  document
    .getElementById("posterPortalSelect")
    ?.addEventListener("change", (e) => {
      currentPosterPortalId = e.target.value;
      const p = portalsData.find((item) => item.id === currentPosterPortalId);
      const themeSelect = document.getElementById("posterThemeSelect");
      if (p && themeSelect) {
        themeSelect.value = isClosingSoon(p)
          ? "urgent"
          : p.category === "security"
          ? "navy"
          : "emerald";
      }
      renderPosterAndSocialLinks();
    });

  document
    .getElementById("posterBadgeTypeSelect")
    ?.addEventListener("change", renderPosterAndSocialLinks);

  document
    .getElementById("posterThemeSelect")
    ?.addEventListener("change", renderPosterAndSocialLinks);

  document
    .getElementById("posterCaptionTextarea")
    ?.addEventListener("input", (e) => {
      const p =
        portalsData.find((item) => item.id === currentPosterPortalId) ||
        portalsData[0];
      bindSocialShareUrls(e.target.value, p.url);
    });

  document.getElementById("copyCaptionBtn")?.addEventListener("click", () => {
    const caption = document.getElementById("posterCaptionTextarea")?.value;
    if (caption && navigator.clipboard) {
      navigator.clipboard.writeText(caption).then(() => {
        showToast("Social media caption copied!");
      });
    }
  });

  // Download HD Poster PNG
  document
    .getElementById("downloadPosterPngBtn")
    ?.addEventListener("click", () => {
      const canvas = document.getElementById("recruitmentPosterCanvas");
      const p =
        portalsData.find((item) => item.id === currentPosterPortalId) ||
        portalsData[0];
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = `NaijaGateway-${p.acronym}-Poster.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast(`Downloaded ${p.acronym} Social Media Poster (PNG)!`);
    });

  // Native Web Share API (shares actual PNG image file + caption on supported browsers/devices)
  document
    .getElementById("nativeSharePosterBtn")
    ?.addEventListener("click", () => {
      const canvas = document.getElementById("recruitmentPosterCanvas");
      const caption =
        document.getElementById("posterCaptionTextarea")?.value || "";
      const p =
        portalsData.find((item) => item.id === currentPosterPortalId) ||
        portalsData[0];
      if (!canvas) return;

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `NaijaGateway-${p.acronym}.png`, {
          type: "image/png"
        });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: p.title,
              text: caption,
              files: [file]
            });
          } catch (err) {
            // user cancelled
          }
        } else {
          // Fallback: trigger PNG download and copy caption
          const link = document.createElement("a");
          link.download = `NaijaGateway-${p.acronym}-Poster.png`;
          link.href = canvas.toDataURL("image/png");
          link.click();
          showToast("Poster downloaded! Attach it to your social media post.");
        }
      }, "image/png");
    });

  // Modal Close Controls
  document
    .getElementById("closeDetailModalBtn")
    ?.addEventListener("click", closeAllModals);
  document
    .getElementById("closePosterModalBtn")
    ?.addEventListener("click", closeAllModals);
  document
    .getElementById("closeSafetyModalBtn")
    ?.addEventListener("click", closeAllModals);
  document
    .getElementById("ackSafetyBtn")
    ?.addEventListener("click", closeAllModals);
  document
    .getElementById("closeSuggestModalBtn")
    ?.addEventListener("click", closeAllModals);
  document
    .getElementById("cancelSuggestBtn")
    ?.addEventListener("click", closeAllModals);

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  // Open Safety Modal
  document.getElementById("scamTipBtn")?.addEventListener("click", () => {
    document.getElementById("safetyModal")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });

  // Open Suggest / Add Portal Modal
  const openSuggest = () => {
    document.getElementById("suggestModal")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };
  document
    .getElementById("suggestPortalBtn")
    ?.addEventListener("click", openSuggest);
  document
    .getElementById("emptySuggestBtn")
    ?.addEventListener("click", openSuggest);

  // Handle Custom Portal Submission (Smart Auto-Verification: Verified domains post automatically; unverified/unknown stay in Pending)
  document
    .getElementById("suggestPortalForm")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("newPortalName").value.trim();
      const acronym = document
        .getElementById("newPortalAgency")
        .value.trim()
        .toUpperCase();
      const category = document.getElementById("newPortalCategory").value;
      const url = document.getElementById("newPortalUrl").value.trim();
      const daysVal = document.getElementById("newPortalDaysLeft").value.trim();
      const description = document.getElementById("newPortalDesc").value.trim();

      const parsedDays = daysVal ? parseInt(daysVal, 10) : null;

      let domain = url;
      try {
        domain = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
      } catch (err) {
        // fallback
      }

      const verificationResult = checkDomainVerificationStatus(domain, url);

      const newPortal = {
        id: "custom-" + Date.now(),
        title,
        acronym: acronym.slice(0, 8),
        agencyFull: verificationResult.isVerified
          ? `${acronym} — Verified Official Portal (${verificationResult.badgeLabel})`
          : `${acronym} — Unverified Community Submission`,
        category,
        url,
        domain,
        description,
        diasporaReady: true,
        isFree: true,
        costLabel: "Official Portal",
        windowStatus:
          parsedDays && parsedDays <= 5
            ? `Closing in ${parsedDays} Days!`
            : "Open 24/7",
        daysLeft: parsedDays,
        deadlineNote:
          parsedDays && parsedDays <= 5
            ? `Application window closes in ${parsedDays} days!`
            : null,
        posterType:
          parsedDays && parsedDays <= 5
            ? `CLOSING IN ${parsedDays} DAYS`
            : "APPLICATION OPEN",
        posterSubtitle: description.slice(0, 80),
        popularRank: 1,
        submittedAt: "Just now",
        verificationReason: verificationResult.reason,
        keywords: [title.toLowerCase(), acronym.toLowerCase(), category],
        requirements: [
          "Valid National Identification Number (NIN)",
          "Active email address and phone number"
        ],
        steps: [
          `Visit the official portal at ${domain}.`,
          "Create an account or log in with your verified credentials.",
          "Complete the required service form online."
        ],
        proTip:
          "Always verify that you are on the official domain before making any online payments."
      };

      e.target.reset();
      closeAllModals();

      // Rule: Any verified portal is posted automatically; only unverified links or posts from unknown portals stay under pending!
      if (verificationResult.isVerified || !adminSiteConfig.requireModeration) {
        approveAndPublishSubmission(newPortal, true);
        activeCategory = category;
        renderCategoryTabs();
        renderDirectory();
        showToast(
          `✅ Verified Domain (${domain})! "${title}" was published automatically to NaijaGateway & Social Queue.`
        );
      } else {
        pendingSubmissions.unshift(newPortal);
        saveAdminDashboardState();
        updateAdminPendingBadges();
        appendDispatchLog(
          `⚠️ HELD IN PENDING: "${title}" (${domain}) is from an unverified/unknown domain and requires Admin review.`
        );
        showToast(
          `⚠️ Unverified domain (${domain})! Held in Admin Pending Queue for manual safety review.`
        );
      }
    });

  // Initialize Admin Dashboard Listeners & State
  initAdminDashboard();
});

// ============================================================================
// Smart Official Domain Verification Engine & Admin Control Dashboard
// ============================================================================

// Known statutory & official Nigerian institutional domains that do not end in .gov.ng
const WHITELISTED_STATUTORY_DOMAINS = new Set([
  "inecnigeria.org",
  "cvr.inecnigeria.org",
  "nigeriadriverslicence.org",
  "cdcfib.career",
  "boi.ng",
  "credicorp.ng",
  "smedanregister.ng",
  "joinnigeriannavy.com",
  "birthattestation.com",
  "thenff.com",
  "nibss-plc.com.ng",
  "waecdirect.org",
  "neco.gov.ng",
  "nbte.gov.ng",
  "nuc.edu.ng",
  "tetfund.gov.ng",
  "cbn.gov.ng",
  "ndic.gov.ng",
  "efcc.gov.ng",
  "icpc.gov.ng"
]);

/**
 * Checks whether a submitted URL/domain belongs to a verified Nigerian government,
 * military, academic, or statutory institution.
 * - Verified domains (.gov.ng, .mil.ng, .edu.ng, .org.ng, or whitelisted statutory portals) -> Auto-Published!
 * - Unknown / unverified third-party domains (.com, .net, .xyz, blogspot, bit.ly, etc.) -> Held in Pending!
 */
function checkDomainVerificationStatus(domain, rawUrl) {
  const cleanDomain = String(domain || "")
    .toLowerCase()
    .replace(/^www\./, "")
    .trim();

  if (!cleanDomain || !rawUrl || !rawUrl.startsWith("https://")) {
    return {
      isVerified: false,
      badgeLabel: "Unverified HTTP / Invalid URL",
      reason: "Uses insecure HTTP or invalid domain format — requires manual Admin inspection."
    };
  }

  if (cleanDomain.endsWith(".gov.ng")) {
    return {
      isVerified: true,
      badgeLabel: "Official .gov.ng Government Domain",
      reason: "Verified Federal/State Government (.gov.ng) domain."
    };
  }

  if (cleanDomain.endsWith(".mil.ng")) {
    return {
      isVerified: true,
      badgeLabel: "Official .mil.ng Military Domain",
      reason: "Verified Nigerian Armed Forces (.mil.ng) domain."
    };
  }

  if (cleanDomain.endsWith(".edu.ng")) {
    return {
      isVerified: true,
      badgeLabel: "Official .edu.ng Academic Institution",
      reason: "Verified Nigerian Tertiary Institution (.edu.ng) domain."
    };
  }

  if (cleanDomain.endsWith(".org.ng")) {
    return {
      isVerified: true,
      badgeLabel: "Official .org.ng Statutory Organization",
      reason: "Verified Nigerian Statutory Organization (.org.ng) domain."
    };
  }

  // Check exact match or subdomain match against whitelisted statutory portals
  for (const trusted of WHITELISTED_STATUTORY_DOMAINS) {
    if (cleanDomain === trusted || cleanDomain.endsWith("." + trusted)) {
      return {
        isVerified: true,
        badgeLabel: "Whitelisted Statutory Portal",
        reason: `Recognized statutory Nigerian institutional domain (${trusted}).`
      };
    }
  }

  return {
    isVerified: false,
    badgeLabel: "Unverified / Unknown Domain",
    reason: `Unknown non-government domain (${cleanDomain}) — held in Pending to prevent phishing/touts.`
  };
}

// Verified portals (TESCOM .gov.ng & NDDC .gov.ng) are auto-published directly into the live directory!
INITIAL_PORTALS.push(
  {
    id: "lagos-tescom",
    title: "Lagos State Teaching Service Commission (TESCOM) Recruitment Portal",
    acronym: "TESCOM",
    agencyFull: "Lagos State Teaching Service Commission",
    category: "education",
    url: "https://tescomjobs.lagosstate.gov.ng",
    domain: "tescomjobs.lagosstate.gov.ng",
    description: "Official Lagos State Government (.gov.ng) recruitment portal for graduate teachers across secondary schools in Lagos State.",
    diasporaReady: false,
    isFree: true,
    costLabel: "100% Free Application",
    windowStatus: "Closing in 4 Days!",
    daysLeft: 4,
    deadlineNote: "Lagos State TESCOM online teacher recruitment portal closes in 4 days!",
    posterType: "RECRUITMENT OPEN",
    posterSubtitle: "Lagos State TESCOM Graduate Teachers Recruitment",
    popularRank: 4,
    keywords: ["tescom", "lagos", "teachers", "recruitment", "education", "job"],
    requirements: [
      "B.Ed / B.A (Ed) / B.Sc (Ed) or Bachelor's Degree + PGDE and TRCN Certificate",
      "NYSC Discharge or Exemption Certificate",
      "Lagos State Residents Registration Agency (LASRRA) ID and NIN"
    ],
    steps: [
      "Visit tescomjobs.lagosstate.gov.ng and create an applicant account.",
      "Upload academic credentials, NYSC certificate, and TRCN license.",
      "Submit and print your acknowledgment slip for the CBT exam."
    ],
    proTip: "Ensure your TRCN certificate is active and your LASRRA ID is verified before submitting."
  },
  {
    id: "nddc-scholarship",
    title: "NDDC Foreign Postgraduate Scholarship Portal",
    acronym: "NDDC",
    agencyFull: "Niger Delta Development Commission",
    category: "education",
    url: "https://scholarship.nddc.gov.ng",
    domain: "scholarship.nddc.gov.ng",
    description: "Official NDDC (.gov.ng) Foreign Postgraduate (MSc) Scholarship portal for eligible graduates from Niger Delta states in engineering, medical, and environmental sciences.",
    diasporaReady: true,
    isFree: true,
    costLabel: "100% Free (Fully Funded Overseas)",
    windowStatus: "Closing in 3 Days!",
    daysLeft: 3,
    deadlineNote: "URGENT: NDDC Foreign Postgraduate Scholarship portal closes in 3 days!",
    posterType: "SCHOLARSHIP CLOSING SOON",
    posterSubtitle: "NDDC Fully-Funded Overseas MSc Scholarship Scheme",
    popularRank: 5,
    keywords: ["nddc", "scholarship", "foreign scholarship", "masters", "niger delta"],
    requirements: [
      "First Class or Second Class Upper/Lower Bachelor's Degree in eligible STEM fields",
      "NYSC Discharge/Exemption Certificate",
      "Local Government Identification Letter from a Niger Delta state & valid NIN"
    ],
    steps: [
      "Visit scholarship.nddc.gov.ng and complete the online registration form.",
      "Upload degree certificate, NYSC discharge certificate, admission letter, and LGA certificate.",
      "Print your CBT examination slip."
    ],
    proTip: "NDDC CBT screening is strictly merit-based and 100% free."
  }
);

// Only UNVERIFIED links or posts from UNKNOWN non-gov domains stay under Pending for manual Admin review
const INITIAL_PENDING_SUBMISSIONS = [
  {
    id: "pending-lashma-com",
    title: "Lagos Health Scheme (ILERA EKO) Third-Party Domain Submission",
    acronym: "LASHMA",
    agencyFull: "Lagos State Health Management Agency (Unverified .com Domain)",
    category: "health",
    url: "https://lashma.com",
    domain: "lashma.com",
    description: "Community-submitted social health insurance portal for Lagos residents and diaspora sponsors. Held in Pending because it uses a commercial '.com' domain rather than '.gov.ng'.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Affordable Annual Health Plan",
    windowStatus: "Open 24/7",
    daysLeft: null,
    deadlineNote: null,
    posterType: "HEALTH ENROLLMENT OPEN",
    posterSubtitle: "ILERA EKO Family & Individual Social Health Insurance",
    popularRank: 6,
    submittedAt: "25 mins ago",
    verificationReason: "Unknown commercial domain (lashma.com) — verify official agency ownership before approving.",
    keywords: ["health", "ilera eko", "lashma", "health insurance", "lagos", "hospital"],
    requirements: [
      "Valid NIN or LASRRA ID",
      "Passport photographs of principal and dependents",
      "Preferred accredited hospital in Lagos State"
    ],
    steps: [
      "Verify domain authenticity and select an Individual, Family, or Diaspora Sponsor plan.",
      "Choose your nearest accredited hospital and complete online enrollment."
    ],
    proTip: "Always confirm commercial (.com) healthcare portals against state ministry directories."
  },
  {
    id: "pending-diaspora-housing-net",
    title: "Nigeria Diaspora Housing & Mortgage Grant Portal",
    acronym: "NDHMP",
    agencyFull: "Unknown Third-Party Portal Submission",
    category: "finance",
    url: "https://naijadiasporamortgage-apply.net",
    domain: "naijadiasporamortgage-apply.net",
    description: "Submitted by an anonymous user claiming to offer diaspora housing grants. Automatically blocked from live directory and held in Pending because the '.net' domain is not a verified Nigerian institution.",
    diasporaReady: true,
    isFree: false,
    costLabel: "Unverified Fee Structure",
    windowStatus: "Held for Anti-Scam Inspection",
    daysLeft: 3,
    deadlineNote: null,
    posterType: "UNVERIFIED SUBMISSION",
    posterSubtitle: "Held by NaijaGateway Smart Anti-Phishing Filter",
    popularRank: 99,
    submittedAt: "1 hour ago",
    verificationReason: "Unrecognized '.net' domain (naijadiasporamortgage-apply.net) — potential clone/scam site held by auto-filter.",
    keywords: ["diaspora", "mortgage", "grant"],
    requirements: ["Held for Admin inspection"],
    steps: ["Admin must inspect URL before publishing or click Reject."],
    proTip: "Official diaspora mortgages are strictly processed via fmbn.gov.ng and nidcom.gov.ng."
  }
];

let pendingSubmissions = [...INITIAL_PENDING_SUBMISSIONS];
let adminUnlockedThisSession = false;
let adminPortalSearchFilter = "";

let adminSiteConfig = {
  showNewsTicker: true,
  showUrgentPanel: true,
  showNewsDesk: true,
  showSocialStrip: true,
  requireModeration: true,
  requireAdminPin: true,
  adminEmail: "naijagateway.ng@gmail.com",
  adminPassword: "NaijaAdmin@2026",
  adminPin: "2026",
  bannerHtml:
    "Every link on <strong>NaijaGateway</strong> is verified against official <code>.gov.ng</code>, <code>.mil.ng</code>, and statutory domains. Check <strong>Red Closing Alerts</strong> for applications ending within 5 days!"
};

const VERIFIED_AGENCY_SOCIALS = [
  {
    acronym: "NNPC",
    name: "NNPC Limited (Nigerian National Petroleum Company)",
    category: "Energy, Careers & Tenders",
    portalUrl: "https://nnpcgroup.com",
    handles: [
      { label: "𝕏 @nnpclimited", url: "https://x.com/nnpclimited" },
      { label: "📸 @nnpclimited", url: "https://www.instagram.com/nnpclimited/" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/nnpc-limited/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/NNPCLimited/" }
    ]
  },
  {
    acronym: "NYSC",
    name: "National Youth Service Corps",
    category: "Education & Youth Service",
    portalUrl: "https://portal.nysc.org.ng",
    handles: [
      { label: "𝕏 @officialnyscng", url: "https://x.com/officialnyscng" },
      { label: "📸 @officialnyscng", url: "https://www.instagram.com/officialnyscng/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/officialnysc/" }
    ]
  },
  {
    acronym: "NIMC",
    name: "National Identity Management Commission (NIN)",
    category: "Identity & Civic",
    portalUrl: "https://nimc.gov.ng",
    handles: [
      { label: "𝕏 @nimc_ng", url: "https://x.com/nimc_ng" },
      { label: "📸 @nimc_ng", url: "https://www.instagram.com/nimc_ng/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/nimc.gov.ng/" }
    ]
  },
  {
    acronym: "NIS",
    name: "Nigeria Immigration Service (Passports & Visas)",
    category: "Passports & Diaspora",
    portalUrl: "https://immigration.gov.ng",
    handles: [
      { label: "𝕏 @nigimmigration", url: "https://x.com/nigimmigration" },
      { label: "📸 @nigimmigration", url: "https://www.instagram.com/nigimmigration/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/nigimmigration/" }
    ]
  },
  {
    acronym: "INEC",
    name: "Independent National Electoral Commission",
    category: "Voter Registration (CVR)",
    portalUrl: "https://cvr.inecnigeria.org",
    handles: [
      { label: "𝕏 @inecnigeria", url: "https://x.com/inecnigeria" },
      { label: "📸 @inecnigeria", url: "https://www.instagram.com/inecnigeria/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/inecnigeria/" }
    ]
  },
  {
    acronym: "NELFUND",
    name: "Nigerian Education Loan Fund",
    category: "Student Loans & Education",
    portalUrl: "https://nelf.gov.ng",
    handles: [
      { label: "𝕏 @NELFUND", url: "https://x.com/NELFUND" },
      { label: "📸 @nelfund", url: "https://www.instagram.com/nelfund/" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/nelfund/" }
    ]
  },
  {
    acronym: "FMBN",
    name: "Federal Mortgage Bank of Nigeria",
    category: "House Mortgages & NHF",
    portalUrl: "https://www.fmbn.gov.ng",
    handles: [
      { label: "𝕏 @FMBN_Nigeria", url: "https://x.com/FMBN_Nigeria" },
      { label: "📸 @fmbn_nigeria", url: "https://www.instagram.com/fmbn_nigeria/" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/federal-mortgage-bank-of-nigeria/" }
    ]
  },
  {
    acronym: "NA",
    name: "Nigerian Army",
    category: "Military & Defence Recruitment",
    portalUrl: "https://recruitment.army.mil.ng",
    handles: [
      { label: "𝕏 @HQNigerianArmy", url: "https://x.com/HQNigerianArmy" },
      { label: "📸 @hqnigerianarmy", url: "https://www.instagram.com/hqnigerianarmy/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/NigerianArmy/" }
    ]
  },
  {
    acronym: "NN",
    name: "Nigerian Navy",
    category: "Military & Maritime Defence",
    portalUrl: "https://www.joinnigeriannavy.com",
    handles: [
      { label: "𝕏 @NigerianNavy", url: "https://x.com/NigerianNavy" },
      { label: "📸 @nigeriannavyhq", url: "https://www.instagram.com/nigeriannavyhq/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/NigerianNavyOfficial/" }
    ]
  },
  {
    acronym: "NAF",
    name: "Nigerian Air Force",
    category: "Military & Aviation Defence",
    portalUrl: "https://nafrecruitment.airforce.mil.ng",
    handles: [
      { label: "𝕏 @NigAirForce", url: "https://x.com/NigAirForce" },
      { label: "📸 @nigairforce", url: "https://www.instagram.com/nigairforce/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/hqnigerianairforce/" }
    ]
  },
  {
    acronym: "NCS",
    name: "Nigeria Customs Service",
    category: "Paramilitary, Trade & Recruitment",
    portalUrl: "https://customs.gov.ng",
    handles: [
      { label: "𝕏 @CustomsNG", url: "https://x.com/CustomsNG" },
      { label: "📸 @officialcustomsng", url: "https://www.instagram.com/officialcustomsng/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/customsng/" }
    ]
  },
  {
    acronym: "NSCDC",
    name: "Nigeria Security & Civil Defence Corps",
    category: "Paramilitary & Recruitment",
    portalUrl: "https://nscdc.gov.ng",
    handles: [
      { label: "𝕏 @official_NSCDC", url: "https://x.com/official_NSCDC" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/officialNSCDC/" }
    ]
  },
  {
    acronym: "FRSC",
    name: "Federal Road Safety Corps",
    category: "Driver's License & Road Safety",
    portalUrl: "https://www.nigeriadriverslicence.org",
    handles: [
      { label: "𝕏 @FRSCNigeria", url: "https://x.com/FRSCNigeria" },
      { label: "📸 @frscnigeria", url: "https://www.instagram.com/frscnigeria/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/FRSCNigeria/" }
    ]
  },
  {
    acronym: "NHIA",
    name: "National Health Insurance Authority",
    category: "Health Insurance & Medical",
    portalUrl: "https://www.nhia.gov.ng",
    handles: [
      { label: "𝕏 @NhiaNigeria", url: "https://x.com/NhiaNigeria" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/NHIANigeria/" }
    ]
  },
  {
    acronym: "NAFDAC",
    name: "NAFDAC Nigeria",
    category: "Food & Drug Verification",
    portalUrl: "https://www.nafdac.gov.ng",
    handles: [
      { label: "𝕏 @NafdacAgency", url: "https://x.com/NafdacAgency" },
      { label: "📸 @nafdac_ng", url: "https://www.instagram.com/nafdac_ng/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/NafdacAgency/" }
    ]
  },
  {
    acronym: "CAC",
    name: "Corporate Affairs Commission",
    category: "Business Registration & Tax",
    portalUrl: "https://pre.cac.gov.ng",
    handles: [
      { label: "𝕏 @cacnigeria1", url: "https://x.com/cacnigeria1" },
      { label: "📸 @cacnigeria", url: "https://www.instagram.com/cacnigeria/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/cacnigeria/" }
    ]
  },
  {
    acronym: "FIRS",
    name: "Federal Inland Revenue Service",
    category: "TaxPro Max & TIN",
    portalUrl: "https://taxpromax.firs.gov.ng",
    handles: [
      { label: "𝕏 @firsNigeria", url: "https://x.com/firsNigeria" },
      { label: "📸 @firsnigeria", url: "https://www.instagram.com/firsnigeria/" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/federal-inland-revenue-service-firs-/" }
    ]
  },
  {
    acronym: "PENCOM",
    name: "National Pension Commission",
    category: "Pensions & Retirement",
    portalUrl: "https://www.pencom.gov.ng",
    handles: [
      { label: "𝕏 @PenComNig", url: "https://x.com/PenComNig" },
      { label: "📸 @pencomnig", url: "https://www.instagram.com/pencomnig/" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/national-pension-commission/" }
    ]
  },
  {
    acronym: "NIDCOM",
    name: "Nigerians in Diaspora Commission",
    category: "Diaspora & Consular Services",
    portalUrl: "https://nidcom.gov.ng",
    handles: [
      { label: "𝕏 @nidcom_gov", url: "https://x.com/nidcom_gov" },
      { label: "📸 @nidcom_gov", url: "https://www.instagram.com/nidcom_gov/" },
      { label: "🔵 Facebook", url: "https://www.facebook.com/nidcom.gov/" }
    ]
  },
  {
    acronym: "PTDF",
    name: "Petroleum Technology Development Fund",
    category: "Scholarships & Oil/Gas Training",
    portalUrl: "https://scholarship.ptdf.gov.ng",
    handles: [
      { label: "𝕏 @ptdf_ng", url: "https://x.com/ptdf_ng" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/ptdf/" }
    ]
  },
  {
    acronym: "BOI",
    name: "Bank of Industry Nigeria",
    category: "SME Loans & Grants",
    portalUrl: "https://www.boi.ng",
    handles: [
      { label: "𝕏 @BOINigeria", url: "https://x.com/BOINigeria" },
      { label: "📸 @boinigeria", url: "https://www.instagram.com/boinigeria/" },
      { label: "🔗 LinkedIn", url: "https://www.linkedin.com/company/bank-of-industry-limited/" }
    ]
  },
  {
    acronym: "SMEDAN",
    name: "Small & Medium Enterprises Development Agency",
    category: "Business Registration & Grants",
    portalUrl: "https://smedan.gov.ng",
    handles: [
      { label: "𝕏 @smedangov", url: "https://x.com/smedangov" },
      { label: "📸 @smedangov", url: "https://www.instagram.com/smedangov/" }
    ]
  }
];

function loadAdminDashboardState() {
  try {
    // Sync portalsData with any newly added INITIAL_PORTALS (like TESCOM & NDDC)
    const existingIds = new Set(portalsData.map((p) => p.id));
    INITIAL_PORTALS.forEach((p) => {
      if (!existingIds.has(p.id)) {
        portalsData.push(p);
      }
    });

    const savedPending = localStorage.getItem("naijagateway_pending_submissions");
    if (savedPending) {
      const parsed = JSON.parse(savedPending);
      // Automatically filter out any .gov.ng / verified portals that were previously in pending
      pendingSubmissions = parsed.filter(
        (item) => !checkDomainVerificationStatus(item.domain, item.url).isVerified
      );
    }

    const savedCfg = localStorage.getItem("naijagateway_admin_site_config");
    if (savedCfg) {
      adminSiteConfig = { ...adminSiteConfig, ...JSON.parse(savedCfg) };
    }

    const savedNews = localStorage.getItem("naijagateway_custom_news");
    if (savedNews) {
      const parsedNews = JSON.parse(savedNews);
      if (Array.isArray(parsedNews) && parsedNews.length > 0) {
        DAILY_CATEGORY_NEWS.splice(0, DAILY_CATEGORY_NEWS.length, ...parsedNews);
      }
    }
  } catch (e) {
    // ignore
  }
}

function saveAdminDashboardState() {
  try {
    localStorage.setItem(
      "naijagateway_pending_submissions",
      JSON.stringify(pendingSubmissions)
    );
    localStorage.setItem(
      "naijagateway_admin_site_config",
      JSON.stringify(adminSiteConfig)
    );
    localStorage.setItem(
      "naijagateway_custom_news",
      JSON.stringify(DAILY_CATEGORY_NEWS)
    );
  } catch (e) {
    // ignore
  }
}

function applySiteFeatureConfigToDOM() {
  const ticker = document.querySelector(".live-news-ticker");
  if (ticker) ticker.classList.toggle("hidden", !adminSiteConfig.showNewsTicker);

  const urgentPanel = document.getElementById("urgentDeadlinesPanel");
  if (urgentPanel) {
    if (!adminSiteConfig.showUrgentPanel) {
      urgentPanel.classList.add("hidden");
    } else {
      renderUrgentDeadlinesStrip();
    }
  }

  const newsDesk = document.getElementById("dailyNewsSection");
  if (newsDesk) newsDesk.classList.toggle("hidden", !adminSiteConfig.showNewsDesk);

  const socialStrip = document.querySelector(".official-socials-strip");
  if (socialStrip)
    socialStrip.classList.toggle("hidden", !adminSiteConfig.showSocialStrip);

  const secText = document.querySelector(".security-text");
  if (secText && adminSiteConfig.bannerHtml) {
    secText.innerHTML = adminSiteConfig.bannerHtml;
  }
}

function updateAdminPendingBadges() {
  const count = pendingSubmissions.length;
  const headerBadge = document.getElementById("adminPendingBadge");
  const kpiPending = document.getElementById("adminKpiPending");
  const tabPending = document.getElementById("adminTabPendingCount");

  if (headerBadge) {
    headerBadge.textContent = count;
    headerBadge.classList.toggle("hidden", count === 0);
  }
  if (kpiPending) kpiPending.textContent = count;
  if (tabPending) tabPending.textContent = count;

  const kpiLive = document.getElementById("adminKpiLivePortals");
  if (kpiLive) kpiLive.textContent = portalsData.length;

  const kpiClosing = document.getElementById("adminKpiClosingSoon");
  if (kpiClosing) kpiClosing.textContent = portalsData.filter(isClosingSoon).length;

  const kpiNews = document.getElementById("adminKpiNewsCount");
  if (kpiNews) kpiNews.textContent = DAILY_CATEGORY_NEWS.length;
}

function approveAndPublishSubmission(subObj, wasAutoVerified = false) {
  portalsData.unshift(subObj);
  try {
    const existingCustom = JSON.parse(
      localStorage.getItem("naijagateway_custom_portals") || "[]"
    );
    existingCustom.unshift(subObj);
    localStorage.setItem(
      "naijagateway_custom_portals",
      JSON.stringify(existingCustom)
    );
  } catch (e) {
    // ignore
  }

  pendingSubmissions = pendingSubmissions.filter((item) => item.id !== subObj.id);
  saveAdminDashboardState();
  buildDailyAutoPostQueue();
  updateAdminPendingBadges();
  renderCategoryTabs();
  renderUrgentDeadlinesStrip();
  renderDirectory();
  renderAdminDashboardContent();
  appendDispatchLog(
    wasAutoVerified
      ? `✅ SMART AUTO-PUBLISH: Verified domain (${subObj.domain}) — automatically published "${subObj.title}" & queued for social broadcast.`
      : `🛡️ ADMIN APPROVED: Manually verified & published "${subObj.title}" (${subObj.domain}) to live directory.`
  );
  if (!wasAutoVerified) {
    showToast(`Approved & published "${subObj.title}" to NaijaGateway!`);
  }
}

function renderAdminPendingTab() {
  const listEl = document.getElementById("adminPendingList");
  if (!listEl) return;

  if (pendingSubmissions.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="margin: 12px auto; padding: 32px 20px;">
        <div class="empty-icon">✅</div>
        <h3>Zero Unverified Links in Pending Queue!</h3>
        <p>Verified official portals (<code>.gov.ng</code>, <code>.mil.ng</code>, <code>.edu.ng</code>, <code>.org.ng</code>) are published automatically. Any unverified or unknown domain submitted will be caught and held here for your review.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = pendingSubmissions
    .map((sub) => {
      const catObj = CATEGORIES.find((c) => c.id === sub.category) || CATEGORIES[1];
      return `
        <div class="pending-submission-card" data-pending-card="${sub.id}">
          <div>
            <div class="pending-sub-meta">
              <span class="urgent-mini-agency">${escapeHTML(sub.acronym)}</span>
              <span class="category-pill">${catObj.icon} ${escapeHTML(catObj.shortName)}</span>
              <span class="red-notice-tag" style="animation:none; background:#d97706;">
                ⚠️ Unverified Domain: ${escapeHTML(sub.domain)}
              </span>
              <span class="status-pill">Submitted ${escapeHTML(sub.submittedAt || "Recently")}</span>
            </div>
            <h3 class="portal-title" style="margin-bottom: 4px;">${escapeHTML(sub.title)}</h3>
            <p class="portal-desc" style="margin-bottom: 6px;">${escapeHTML(sub.description)}</p>
            <p style="font-size: 0.77rem; color: var(--urgent-red-600); font-weight: 600; margin-bottom: 8px;">
              🛡️ Why Held in Pending: ${escapeHTML(
                sub.verificationReason ||
                  "Unknown non-government domain — requires manual Admin verification."
              )}
            </p>

            <!-- Inline Admin Quick-Edit Fields Before Approving -->
            <div class="pending-edit-grid">
              <div class="form-group">
                <label>Inspect / Edit URL Before Approving:</label>
                <input type="url" class="pending-url-edit" data-sub-id="${sub.id}" value="${escapeHTML(sub.url)}" />
              </div>
              <div class="form-group">
                <label>Category:</label>
                <select class="pending-cat-edit" data-sub-id="${sub.id}">
                  ${CATEGORIES.filter((c) => c.id !== "all")
                    .map(
                      (c) =>
                        `<option value="${c.id}" ${
                          c.id === sub.category ? "selected" : ""
                        }>${c.icon} ${escapeHTML(c.shortName)}</option>`
                    )
                    .join("")}
                </select>
              </div>
              <div class="form-group">
                <label>Days Left (&le;5 = Red Alert):</label>
                <input
                  type="number"
                  min="0"
                  max="365"
                  class="pending-days-edit"
                  data-sub-id="${sub.id}"
                  value="${sub.daysLeft || ""}"
                  placeholder="None (24/7)"
                />
              </div>
            </div>
          </div>

          <div class="pending-sub-actions">
            <button type="button" class="btn-primary" data-approve-id="${sub.id}">
              ✅ Verify &amp; Publish
            </button>
            <a href="${escapeHTML(sub.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="text-align:center; font-size:0.78rem; padding:7px 10px;">
              🔍 Inspect URL &nearr;
            </a>
            <button type="button" class="btn-reject" data-reject-id="${sub.id}">
              🗑️ Reject Unknown Link
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  // Bind Approve & Reject actions
  listEl.querySelectorAll("[data-approve-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-approve-id");
      const sub = pendingSubmissions.find((s) => s.id === id);
      if (!sub) return;

      const card = listEl.querySelector(`[data-pending-card="${id}"]`);
      const editedUrl = card?.querySelector(".pending-url-edit")?.value.trim();
      const editedCat = card?.querySelector(".pending-cat-edit")?.value;
      const editedDaysRaw = card?.querySelector(".pending-days-edit")?.value.trim();

      if (editedUrl) {
        sub.url = editedUrl;
        try {
          sub.domain = new URL(editedUrl).hostname.replace(/^www\./, "");
        } catch (err) {}
      }
      if (editedCat) sub.category = editedCat;

      const parsedDays = editedDaysRaw ? parseInt(editedDaysRaw, 10) : null;
      sub.daysLeft = parsedDays && parsedDays > 0 ? parsedDays : null;
      if (sub.daysLeft && sub.daysLeft <= 5) {
        sub.windowStatus = `Closing in ${sub.daysLeft} Days!`;
        sub.deadlineNote = `Application window closes in ${sub.daysLeft} days!`;
      }

      approveAndPublishSubmission(sub, false);
    });
  });

  listEl.querySelectorAll("[data-reject-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-reject-id");
      const sub = pendingSubmissions.find((s) => s.id === id);
      pendingSubmissions = pendingSubmissions.filter((s) => s.id !== id);
      saveAdminDashboardState();
      updateAdminPendingBadges();
      renderAdminPendingTab();
      showToast(`Rejected submission "${sub ? sub.title : id}".`);
    });
  });
}

function renderAdminLivePortalsTable() {
  const tbody = document.getElementById("adminPortalsTableBody");
  if (!tbody) return;

  const q = adminPortalSearchFilter.trim().toLowerCase();
  const list = portalsData.filter((p) => {
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.acronym.toLowerCase().includes(q) ||
      p.domain.toLowerCase().includes(q)
    );
  });

  tbody.innerHTML = list
    .map((p) => {
      const cat = CATEGORIES.find((c) => c.id === p.category);
      const closing = isClosingSoon(p);
      return `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:8px;">
              <strong style="color:var(--ng-green-600);">${escapeHTML(p.acronym)}</strong>
              <div>
                <div style="font-weight:700; color:var(--text-primary);">${escapeHTML(p.title)}</div>
                <small style="color:var(--text-muted); font-family:'JetBrains Mono',monospace;">${escapeHTML(p.domain)}</small>
              </div>
            </div>
          </td>
          <td>${cat ? `${cat.icon} ${escapeHTML(cat.shortName)}` : p.category}</td>
          <td>
            <div style="display:flex; align-items:center; gap:6px;">
              <input
                type="number"
                min="0"
                max="365"
                class="admin-days-input"
                data-edit-days="${p.id}"
                value="${p.daysLeft || ""}"
                placeholder="24/7"
              />
              ${
                closing
                  ? `<span class="red-notice-tag" style="font-size:0.65rem; padding:2px 6px;">🚨 ${p.daysLeft}d</span>`
                  : ""
              }
            </div>
          </td>
          <td>
            <input
              type="text"
              class="admin-status-input"
              data-edit-window="${p.id}"
              value="${escapeHTML(p.windowStatus)}"
            />
          </td>
          <td>
            <input
              type="checkbox"
              data-edit-diaspora="${p.id}"
              ${p.diasporaReady ? "checked" : ""}
            />
          </td>
          <td>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-copy-url" data-save-portal-row="${p.id}">
                💾 Save
              </button>
              <button type="button" class="btn-reject" style="padding:4px 8px; font-size:0.72rem;" data-delete-portal-row="${p.id}">
                🗑️
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-save-portal-row]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pid = btn.getAttribute("data-save-portal-row");
      const target = portalsData.find((p) => p.id === pid);
      if (!target) return;

      const daysInput = tbody.querySelector(`[data-edit-days="${pid}"]`);
      const winInput = tbody.querySelector(`[data-edit-window="${pid}"]`);
      const diaInput = tbody.querySelector(`[data-edit-diaspora="${pid}"]`);

      const rawDays = daysInput?.value.trim();
      const parsedDays = rawDays ? parseInt(rawDays, 10) : null;
      target.daysLeft = parsedDays && parsedDays > 0 ? parsedDays : null;

      if (winInput) {
        target.windowStatus =
          target.daysLeft && target.daysLeft <= 5 && !winInput.value.includes("Closing")
            ? `Closing in ${target.daysLeft} Days!`
            : winInput.value.trim() || "Open 24/7";
      }
      if (target.daysLeft && target.daysLeft <= 5) {
        target.deadlineNote = `Application window closes in ${target.daysLeft} days!`;
      }
      if (diaInput) {
        target.diasporaReady = diaInput.checked;
      }

      buildDailyAutoPostQueue();
      updateAdminPendingBadges();
      renderCategoryTabs();
      renderUrgentDeadlinesStrip();
      renderDirectory();
      renderAdminLivePortalsTable();
      showToast(`Updated "${target.acronym}" deadline & portal settings!`);
    });
  });

  tbody.querySelectorAll("[data-delete-portal-row]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pid = btn.getAttribute("data-delete-portal-row");
      const target = portalsData.find((p) => p.id === pid);
      portalsData = portalsData.filter((p) => p.id !== pid);
      updateAdminPendingBadges();
      renderCategoryTabs();
      renderUrgentDeadlinesStrip();
      renderDirectory();
      renderAdminLivePortalsTable();
      showToast(`Removed "${target ? target.title : pid}" from directory.`);
    });
  });
}

function renderAdminNewsManager() {
  const listEl = document.getElementById("adminManageNewsList");
  const countEl = document.getElementById("adminNewsListCount");
  if (countEl) countEl.textContent = DAILY_CATEGORY_NEWS.length;
  if (!listEl) return;

  listEl.innerHTML = DAILY_CATEGORY_NEWS.map((n) => {
    const cat = CATEGORIES.find((c) => c.id === n.category);
    return `
      <div class="admin-news-item">
        <div>
          <div style="display:flex; gap:6px; align-items:center; margin-bottom:3px;">
            <span class="ticker-source-tag">${escapeHTML(n.source)}</span>
            <span style="font-size:0.72rem; color:var(--text-muted);">${
              cat ? `${cat.icon} ${escapeHTML(cat.shortName)}` : n.category
            } • ${escapeHTML(n.timeAgo)}</span>
          </div>
          <strong style="font-size:0.83rem; color:var(--text-primary); display:block;">
            ${escapeHTML(n.headline)}
          </strong>
        </div>
        <button type="button" class="btn-reject" style="padding:4px 8px; font-size:0.72rem;" data-delete-news="${n.id}">
          Remove
        </button>
      </div>
    `;
  }).join("");

  listEl.querySelectorAll("[data-delete-news]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nid = btn.getAttribute("data-delete-news");
      const idx = DAILY_CATEGORY_NEWS.findIndex((item) => item.id === nid);
      if (idx !== -1) {
        DAILY_CATEGORY_NEWS.splice(idx, 1);
        saveAdminDashboardState();
        updateAdminPendingBadges();
        renderNewsTicker();
        renderCategoryNewsSection();
        renderDirectory();
        renderAdminNewsManager();
        showToast("Removed news headline from live feed.");
      }
    });
  });
}

function renderVerifiedAgencyDirectory(filterQuery = "") {
  const grid = document.getElementById("verifiedAgencyDirectoryGrid");
  if (!grid) return;

  const q = (filterQuery || "").trim().toLowerCase();
  const list = VERIFIED_AGENCY_SOCIALS.filter((item) => {
    if (!q) return true;
    return (
      item.acronym.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.handles.some((h) => h.label.toLowerCase().includes(q))
    );
  });

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:var(--text-muted); padding: 14px 0;">No verified agency handles matched "${escapeHTML(filterQuery)}".</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (ag) => `
      <div class="agency-handle-card">
        <div>
          <div class="agency-handle-head">
            <span class="agency-badge" style="min-width:44px; height:36px; font-size:0.74rem;">${escapeHTML(ag.acronym)}</span>
            <span class="category-pill" style="font-size:0.68rem;">${escapeHTML(ag.category)}</span>
          </div>
          <h4 style="font-size:0.9rem; margin: 10px 0 4px;">${escapeHTML(ag.name)}</h4>
          <a href="${escapeHTML(ag.portalUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.75rem; color:var(--ng-green-600); text-decoration:none; word-break:break-all;">
            🔒 ${escapeHTML(ag.portalUrl)} &nearr;
          </a>
        </div>
        <div class="agency-handle-links" style="margin-top:8px;">
          ${ag.handles
            .map(
              (h) => `
            <a href="${escapeHTML(h.url)}" target="_blank" rel="noopener noreferrer" class="agency-social-chip">
              ${escapeHTML(h.label)} &nearr;
            </a>
          `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderAdminFeaturesForm() {
  const setChk = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(val);
  };
  setChk("featToggleNewsTicker", adminSiteConfig.showNewsTicker);
  setChk("featToggleUrgentPanel", adminSiteConfig.showUrgentPanel);
  setChk("featToggleNewsDesk", adminSiteConfig.showNewsDesk);
  setChk("featToggleSocialStrip", adminSiteConfig.showSocialStrip);
  setChk("featRequireModeration", adminSiteConfig.requireModeration);
  setChk("featRequireAdminPin", adminSiteConfig.requireAdminPin);

  const bannerInput = document.getElementById("adminCustomBannerText");
  if (bannerInput) bannerInput.value = adminSiteConfig.bannerHtml;

  const pinInput = document.getElementById("adminNewPinInput");
  if (pinInput) pinInput.value = adminSiteConfig.adminPin || "2026";

  const emailInput = document.getElementById("adminNewEmailInput");
  if (emailInput) emailInput.value = adminSiteConfig.adminEmail || "naijagateway.ng@gmail.com";

  const emailLabel = document.getElementById("adminSignedInEmailLabel");
  if (emailLabel) {
    emailLabel.textContent = `Signed in as ${adminSiteConfig.adminEmail || "naijagateway.ng@gmail.com"}`;
  }
}

function renderAdminDashboardContent() {
  updateAdminPendingBadges();
  renderAdminPendingTab();
  renderAdminLivePortalsTable();
  renderAdminNewsManager();
  renderAdminFeaturesForm();
  renderVerifiedAgencyDirectory(
    document.getElementById("agencyDirectoryFilterInput")?.value || ""
  );
  if (document.body.dataset.page === "admin") {
    renderSocialCommandCenter();
  }
}

function openAdminDashboardModal() {
  closeAllModals();
  const lockScreen = document.getElementById("adminPinLockScreen");
  const workspace = document.getElementById("adminWorkspaceContent");

  if (adminSiteConfig.requireAdminPin && !adminUnlockedThisSession) {
    lockScreen?.classList.remove("hidden");
    workspace?.classList.add("hidden");
  } else {
    lockScreen?.classList.add("hidden");
    workspace?.classList.remove("hidden");
    renderAdminDashboardContent();
  }

  document.getElementById("adminDashboardModal")?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function initAdminDashboard() {
  loadAdminDashboardState();
  applySiteFeatureConfigToDOM();
  updateAdminPendingBadges();

  // Close modal also hides adminDashboardModal
  const origClose = closeAllModals;
  closeAllModals = function () {
    origClose();
    document.getElementById("adminDashboardModal")?.classList.add("hidden");
  };

  document
    .getElementById("openAdminDashboardBtn")
    ?.addEventListener("click", openAdminDashboardModal);

  document
    .getElementById("closeAdminDashboardBtn")
    ?.addEventListener("click", closeAllModals);

  // Admin PIN unlock form
  document.getElementById("adminPinForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = document.getElementById("adminPinInput")?.value.trim();
    if (entered === (adminSiteConfig.adminPin || "2026")) {
      adminUnlockedThisSession = true;
      document.getElementById("adminPinLockScreen")?.classList.add("hidden");
      document
        .getElementById("adminWorkspaceContent")
        ?.classList.remove("hidden");
      renderAdminDashboardContent();
      showToast("Admin Dashboard Unlocked!");
    } else {
      showToast("Incorrect Admin Passcode! (Default is 2026)");
    }
  });

  // Switch Admin Tabs
  document.querySelectorAll(".admin-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document
        .querySelectorAll(".admin-tab")
        .forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const target = tabBtn.getAttribute("data-admin-tab");
      ["approvals", "portals", "news", "social", "agencies", "features", "billing"].forEach((key) => {
        document
          .getElementById(`adminPanel-${key}`)
          ?.classList.toggle("hidden", key !== target);
      });
      if (target === "social") {
        renderSocialCommandCenter();
      } else if (target === "agencies") {
        renderVerifiedAgencyDirectory(
          document.getElementById("agencyDirectoryFilterInput")?.value || ""
        );
      } else if (target === "billing" && typeof window.renderAdminBillingTab === "function") {
        window.renderAdminBillingTab();
      }
    });
  });

  // Dedicated /admin Page Authentication Gate
  if (document.body.dataset.page === "admin") {
    const loginGate = document.getElementById("adminLoginGate");
    const authedApp = document.getElementById("adminAuthenticatedApp");
    const loginError = document.getElementById("adminLoginError");

    const showAdminApp = () => {
      loginGate?.classList.add("hidden");
      authedApp?.classList.remove("hidden");
      renderAdminDashboardContent();
    };

    const showAdminLogin = () => {
      authedApp?.classList.add("hidden");
      loginGate?.classList.remove("hidden");
    };

    try {
      if (sessionStorage.getItem("naijagateway_admin_session") === "authenticated") {
        adminUnlockedThisSession = true;
        showAdminApp();
      } else {
        showAdminLogin();
      }
    } catch (e) {
      showAdminLogin();
    }

    document.getElementById("toggleAdminPasswordBtn")?.addEventListener("click", () => {
      const pwInput = document.getElementById("adminLoginPassword");
      const btn = document.getElementById("toggleAdminPasswordBtn");
      if (!pwInput || !btn) return;
      const isHidden = pwInput.type === "password";
      pwInput.type = isHidden ? "text" : "password";
      btn.textContent = isHidden ? "Hide" : "Show";
    });

    document
      .getElementById("adminDedicatedLoginForm")
      ?.addEventListener("submit", (e) => {
        e.preventDefault();
        const enteredEmail = (
          document.getElementById("adminLoginEmail")?.value || ""
        )
          .trim()
          .toLowerCase();
        const enteredPass = (
          document.getElementById("adminLoginPassword")?.value || ""
        ).trim();

        const validEmail = (
          adminSiteConfig.adminEmail || "naijagateway.ng@gmail.com"
        )
          .trim()
          .toLowerCase();
        const validPass = adminSiteConfig.adminPassword || "NaijaAdmin@2026";
        const validLegacyPin = adminSiteConfig.adminPin || "2026";

        if (
          enteredEmail === validEmail &&
          (enteredPass === validPass || enteredPass === validLegacyPin)
        ) {
          loginError?.classList.add("hidden");
          adminUnlockedThisSession = true;
          try {
            sessionStorage.setItem("naijagateway_admin_session", "authenticated");
          } catch (err) {
            // ignore
          }
          showAdminApp();
          showToast("Welcome back! NaijaGateway Admin Console unlocked.");
        } else {
          loginError?.classList.remove("hidden");
        }
      });

    document.getElementById("adminSignOutBtn")?.addEventListener("click", () => {
      adminUnlockedThisSession = false;
      try {
        sessionStorage.removeItem("naijagateway_admin_session");
      } catch (err) {
        // ignore
      }
      const pwInput = document.getElementById("adminLoginPassword");
      if (pwInput) pwInput.value = "";
      showAdminLogin();
      showToast("Signed out of Admin Console.");
    });

    // Verified Agency Directory Search & Manual Outreach Template Copy
    document
      .getElementById("agencyDirectoryFilterInput")
      ?.addEventListener("input", (e) => {
        renderVerifiedAgencyDirectory(e.target.value || "");
      });

    document
      .getElementById("copyAgencyOutreachBtn")
      ?.addEventListener("click", () => {
        const txt = document.getElementById("agencyOutreachTemplate")?.value;
        if (txt && navigator.clipboard) {
          navigator.clipboard.writeText(txt).then(() => {
            showToast("Copied official partnership introduction message!");
          });
        }
      });

    // Copy Cloud Cron Endpoint URLs
    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy-text");
        if (val && navigator.clipboard) {
          navigator.clipboard.writeText(val).then(() => {
            showToast("Copied cloud auto-post endpoint URL!");
          });
        }
      });
    });

    // Live Cloud Serverless Auto-Post Trigger (/api/autopost)
    document
      .getElementById("triggerCloudAutopostNowBtn")
      ?.addEventListener("click", async () => {
        const btn = document.getElementById("triggerCloudAutopostNowBtn");
        if (btn) {
          btn.disabled = true;
          btn.textContent = "⏳ Dispatching Cloud Auto-Post...";
        }
        try {
          let res = await fetch("/api/autopost", { method: "POST" });
          if (res.status === 401) {
            const secret = window.prompt(
              "CRON_SECRET is enabled on Vercel. Enter your CRON_SECRET to trigger a live broadcast:"
            );
            if (secret) {
              res = await fetch("/api/autopost", {
                method: "POST",
                headers: { Authorization: `Bearer ${secret.trim()}` }
              });
            }
          }
          const data = await res.json().catch(() => ({}));
          if (res.ok) {
            appendDispatchLog(
              `☁️ CLOUD AUTOPOST (${data.slot || "auto"}): ${JSON.stringify(
                data.results || data
              ).slice(0, 220)}`
            );
            showToast(
              `Cloud Auto-Post executed (${data.slot || "live"})! Check Dispatch Log.`
            );
          } else {
            appendDispatchLog(
              `⚠️ CLOUD AUTOPOST returned HTTP ${res.status}: ${
                data.error || "Check Vercel Env Vars or CRON_SECRET."
              }`
            );
            showToast(
              data.error || "Cloud endpoint responded with an error — see Dispatch Log."
            );
          }
        } catch (err) {
          appendDispatchLog(
            "ℹ️ Cloud /api/autopost is active once deployed to Vercel (live on naijagateway.ng/api/autopost)."
          );
          showToast(
            "Cloud endpoint runs live on Vercel (https://www.naijagateway.ng/api/autopost)."
          );
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.textContent = "⚡ Trigger Cloud Auto-Post Now";
          }
        }
      });
  }

  // Approve All Pending Submissions button
  document
    .getElementById("approveAllPendingPortalsBtn")
    ?.addEventListener("click", () => {
      if (pendingSubmissions.length === 0) {
        showToast("No pending submissions to approve.");
        return;
      }
      const toApprove = [...pendingSubmissions];
      toApprove.forEach((sub) => approveAndPublishSubmission(sub));
      showToast(`Approved and published all ${toApprove.length} portals!`);
    });

  // Filter live portals in Admin Tab 2
  document
    .getElementById("adminPortalFilterInput")
    ?.addEventListener("input", (e) => {
      adminPortalSearchFilter = e.target.value || "";
      renderAdminLivePortalsTable();
    });

  // Publish New Category News Headline in Admin Tab 3
  document
    .getElementById("adminAddNewsForm")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      const headline = document.getElementById("adminNewsHeadline").value.trim();
      const category = document.getElementById("adminNewsCategory").value;
      const source = document.getElementById("adminNewsSource").value;
      const sourceUrl = document.getElementById("adminNewsUrl").value.trim();
      const summary = document.getElementById("adminNewsSummary").value.trim();

      const sourceClassMap = {
        "Punch Newspaper": "source-punch",
        "TVC News": "source-tvc",
        "NTA News": "source-nta",
        "Daily Times": "source-dailytimes",
        "BBC News Nigeria": "source-bbc",
        "CNN Africa": "source-cnn",
        "Channels TV": "source-channels"
      };

      const newArticle = {
        id: "news-custom-" + Date.now(),
        category,
        source,
        sourceClass: sourceClassMap[source] || "source-punch",
        sourceUrl,
        timeAgo: "Just now",
        headline,
        summary
      };

      DAILY_CATEGORY_NEWS.unshift(newArticle);
      saveAdminDashboardState();
      buildDailyAutoPostQueue();
      renderNewsTicker();
      renderCategoryNewsSection();
      renderDirectory();
      renderAdminNewsManager();
      updateAdminPendingBadges();
      e.target.reset();
      document.getElementById("adminNewsUrl").value = "https://punchng.com";
      showToast(`Published "${headline.slice(0, 38)}..." to ${source} News Desk!`);
    });

  // Save Feature Switches & Banner Config in Admin Tab 4
  document
    .getElementById("adminFeaturesConfigForm")
    ?.addEventListener("submit", (e) => {
      e.preventDefault();
      adminSiteConfig.showNewsTicker =
        document.getElementById("featToggleNewsTicker")?.checked ?? true;
      adminSiteConfig.showUrgentPanel =
        document.getElementById("featToggleUrgentPanel")?.checked ?? true;
      adminSiteConfig.showNewsDesk =
        document.getElementById("featToggleNewsDesk")?.checked ?? true;
      adminSiteConfig.showSocialStrip =
        document.getElementById("featToggleSocialStrip")?.checked ?? true;
      adminSiteConfig.requireModeration =
        document.getElementById("featRequireModeration")?.checked ?? true;
      adminSiteConfig.requireAdminPin =
        document.getElementById("featRequireAdminPin")?.checked ?? false;
      adminSiteConfig.bannerHtml =
        document.getElementById("adminCustomBannerText")?.value.trim() ||
        adminSiteConfig.bannerHtml;
      adminSiteConfig.adminPin =
        document.getElementById("adminNewPinInput")?.value.trim() ||
        adminSiteConfig.adminPin ||
        "2026";
      const updatedEmail = document
        .getElementById("adminNewEmailInput")
        ?.value.trim();
      if (updatedEmail) {
        adminSiteConfig.adminEmail = updatedEmail;
      }
      const updatedPass = document
        .getElementById("adminNewPasswordInput")
        ?.value.trim();
      if (updatedPass) {
        adminSiteConfig.adminPassword = updatedPass;
        const passField = document.getElementById("adminNewPasswordInput");
        if (passField) passField.value = "";
      }

      saveAdminDashboardState();
      applySiteFeatureConfigToDOM();
      renderAdminFeaturesForm();
      showToast("Saved & applied platform feature and admin credential updates!");
    });

  // Export Database JSON
  document
    .getElementById("adminExportDataBtn")
    ?.addEventListener("click", () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        portalsCount: portalsData.length,
        pendingSubmissions,
        portalsData,
        dailyNews: DAILY_CATEGORY_NEWS,
        socialPlatformsState,
        adminSiteConfig
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json"
      });
      const link = document.createElement("a");
      link.download = "naijagateway-admin-backup.json";
      link.href = URL.createObjectURL(blob);
      link.click();
      showToast("Exported complete NaijaGateway JSON backup!");
    });

  // Reset Defaults
  document
    .getElementById("adminResetDefaultsBtn")
    ?.addEventListener("click", () => {
      localStorage.removeItem("naijagateway_custom_portals");
      localStorage.removeItem("naijagateway_pending_submissions");
      localStorage.removeItem("naijagateway_admin_site_config");
      localStorage.removeItem("naijagateway_custom_news");
      pendingSubmissions = [...INITIAL_PENDING_SUBMISSIONS];
      portalsData = [...INITIAL_PORTALS];
      updateAdminPendingBadges();
      renderCategoryTabs();
      renderUrgentDeadlinesStrip();
      renderCategoryNewsSection();
      renderDirectory();
      renderAdminDashboardContent();
      showToast("Reset portal directory and moderation queue to defaults!");
    });
}


