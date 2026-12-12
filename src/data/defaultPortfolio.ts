import type { PortfolioData } from '../types/portfolio';

export const HERO_ARCHITECTURE_IMAGE =
  '/src/assets/images/hero_hospital_architecture_1796215116647.jpg';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  settings: {
    name: 'Shatak Garg',
    roleSubtitle: 'MBA, Hospital & Healthcare Management · Dehradun, Uttarakhand',
    headline: 'Building Better Healthcare Through Management, Operations & Innovation.',
    intro:
      'MBA graduate in Hospital & Healthcare Management with a life-sciences foundation (B.Sc. ZBC) and practical internship exposure across OPD, IPD, Emergency & Critical Care, MRD, Nursing Administration, and TPA/Insurance at Shri Mahant Indiresh Hospital (SMIH), Dehradun. Seeking a Hospital Operations, Patient Services, or Quality Executive role.',
    philosophy:
      'Well-run hospitals treat operational precision as a clinical obligation—reducing waiting times, protecting documentation integrity, and coordinating teams so clinicians can focus entirely on patients.',
    aboutParagraphs: [
      'My academic path began in the life sciences with a B.Sc. in Zoology, Botany, and Chemistry (CGPA 7.68), giving me clinical literacy and a structured scientific lens before I pursued an MBA in Hospital & Healthcare Management at Dr. D. Y. Patil Vidyapeeth, Pune (CGPA 8.78).',
      'During my postgraduate studies, I focused on Quality Management in Healthcare Services, Hospital Safety & Risk Management, Indoor & Outdoor Hospital Services, Legal Aspects of Healthcare, Operations Management, and Management Information Systems. As my MBA pilot study, I led primary research surveying 50 inpatients and recently discharged patients to identify actionable service-delivery gaps in waiting time and staff communication.',
      'From October to December 2026, I have been completing a two-month Hospital Administration Internship at Shri Mahant Indiresh Hospital (SMIH), Dehradun—a 1,250-bed NABH- and NABL-accredited multispecialty teaching hospital—mapping real-world patient flows, bed-management indicators, emergency triage, medical records governance, nursing rostering, and cashless TPA/ECHS workflows.',
      'Beyond hospital systems, I stay grounded through strength training and fitness, content creation, music and singing, continuous reading, and disciplined personal development—bringing energy, clarity, and composure to collaborative healthcare environments.',
    ],
    location: 'Dehradun, Uttarakhand, India',
    email: 'shatakgarg@gmail.com',
    phone: '+91-9520306350',
    linkedinUrl: 'https://www.linkedin.com/in/shatakgarg',
    instagramUrl: '',
    githubUrl: '',
    profileImageUrl: '',
    resumeUrl: '/assets/aistudio/Shatak_Garg_CV_7fa2d166.pdf',
    resumeFileName: 'Shatak_Garg_CV.pdf',
    logbookUrl: '/assets/aistudio/Hospital_Administration_2_Month_Practical_Logbook_ec695368.pdf',
  },
  education: [
    {
      id: 'edu-mba-hhm',
      degree: 'MBA, Hospital & Healthcare Management',
      institution: 'Dr. D. Y. Patil Vidyapeeth, Pimpri',
      location: 'Pune, Maharashtra',
      period: '2024 – 2026',
      completionYear: '2026',
      score: 'CGPA: 8.78',
      coursework: [
        'Quality Management in Healthcare Services',
        'Hospital Safety & Risk Management',
        'Indoor & Outdoor Hospital Services',
        'Ancillary Hospital Services',
        'Legal Aspects of Hospital & Health Management',
        'Operations Management',
        'Management Information Systems',
        'Research Methodology',
      ],
      highlights: [
        'Completed MBA Pilot Study: "Patient Satisfaction Surveys: A Tool for Improving Hospital Services" (50 inpatients and recently discharged patients surveyed).',
        'Completed structured two-month Hospital Administration practical training at Shri Mahant Indiresh Hospital (SMIH), Dehradun under faculty supervision of Dr. Bincy Pothen.',
      ],
      sortOrder: 1,
    },
    {
      id: 'edu-bsc-zbc',
      degree: 'B.Sc. (Zoology, Botany, Chemistry)',
      institution: 'Maharaja Agrasen Himalayan Garhwal University',
      location: 'Pauri, Uttarakhand',
      period: '2019 – 2022',
      completionYear: '2022',
      score: 'CGPA: 7.68',
      coursework: ['Zoology', 'Botany', 'Chemistry'],
      highlights: [
        'Built foundational biological and life-sciences literacy supporting clinical communication and hospital service administration.',
      ],
      sortOrder: 2,
    },
  ],
  internshipDepartments: [
    {
      id: 'dept-admin',
      name: 'Hospital Administration',
      weekLabel: 'Week 1 · Days 1–4',
      status: 'completed',
      dateRange: '13 Oct – 17 Oct 2026 (20 Hrs)',
      overview:
        'Hospital-wide orientation across Middle, North, and South Blocks of Shri Mahant Indiresh Hospital (approx. 1,250 beds, NABH & NABL accredited), examining administrative governance, executive hierarchies, and Hospital Systems Thinking.',
      activities: [
        'Attended hospital orientation and guided tours across Middle, North, and South Blocks covering OPDs, IPDs, ICU, general wards, and private wards.',
        'Studied the colour-coded patient file system (green, yellow, pink, orange, blue) corresponding to CGHS, ESI, Ayushman Bharat, SGHS, and cash categories.',
        'Studied the ten pillars of Hospital Systems Thinking: Patient, Process, People, Time, Cost, Quality & Safety, Technology (HIS, EMR, LIS, RIS, PACS), KPIs, Patient Experience, and Improvement.',
        'Reviewed executive, medical, and nursing hierarchies including the roles of Chief Medical Superintendent (CMS), Medical Superintendent (MS), and Nursing Superintendent (NS).',
      ],
      keyLearnings: [
        'Hospital Systems Thinking views clinical, diagnostic, and administrative departments as an interconnected network rather than isolated silos.',
        'Clear reporting relationships across CMS, MS, and NS underpin hospital-wide coordination and service reliability.',
        'Early patient categorization via colour-coded files and emergency assessment structures downstream billing and ward admission workflows.',
      ],
      skills: [
        'Hospital Systems Thinking',
        'Organizational Hierarchy Analysis',
        'Patient File Classification',
        'HIS / EMR / LIS / RIS / PACS Awareness',
        'Interdepartmental Coordination',
      ],
      improvements: [
        'Provide interns and new staff with a structured orientation directory covering hospital blocks, executive/clinical org charts, and colour-coded file reference guides.',
        'Apply the ten-area Hospital Systems Thinking checklist to identify unnecessary handoffs, delays, and patient confusion across departments.',
      ],
      metricsNote: '1,250-bed multispecialty teaching hospital · 20 hours completed in Week 1',
      sortOrder: 1,
    },
    {
      id: 'dept-opd',
      name: 'OPD & Registration',
      weekLabel: 'Week 2 · Days 5–8',
      status: 'completed',
      dateRange: '22 Oct – 26 Oct 2026 (24 Hrs)',
      overview:
        'End-to-end study of the outpatient journey from main registration desk counter allocation and UHID generation through multi-specialty OPD nursing stations, consultation workflows, and investigation billing.',
      activities: [
        'Studied the 12-window registration desk allocation: Windows 1–2 (Priority & Online Appointments), Windows 3–8 (Normal Registration), Windows 9–10 (Investigation Billing), and Windows 11–12 (Senior Citizens & Staff).',
        'Observed outpatient workflows across South Block OPDs (Pain Medicine, Nephrology, Neuro, Pulmonary, Dental, Gastroenterology, Surgery, Emergency OPD) as well as Medicine, Paediatrics, Psychiatry, Gynaecology, and Plastic Surgery OPDs.',
        'Observed UHID issuance, token and queue management, nursing vital-sign screening, immunization card tracking, ANC registration, developmental therapy services (speech, sensory, physiotherapy, occupational therapy), and daily new vs. follow-up census recording.',
        'Studied Plastic Surgery dressing room management, minor OT logbooks, procedure billing/insurance approvals, and biomedical waste segregation.',
      ],
      keyLearnings: [
        'Dedicated counter segmentation reduces friction for senior citizens, priority cases, and online appointments.',
        'Outpatient waiting and consultation times fluctuate with daily patient load, doctor availability, and new versus follow-up mix.',
        'Clear wayfinding signage, adequate seating, and coordinated handoffs between registration, nursing, labs, pharmacy, and billing directly shape patient experience.',
      ],
      skills: [
        'OPD Workflow Mapping',
        'UHID & Registration Operations',
        'Queue & Waiting-Time Observation',
        'Daily OPD Census Reporting',
        'Biomedical Waste Segregation Awareness',
      ],
      improvements: [
        'Maintain accurate daily new vs. follow-up census records to guide OPD workload planning.',
        'Strengthen departmental wayfinding signage, seating capacity, and clear post-consultation guidance on next steps.',
        'Tighten registration-to-OPD and OPD-to-OT/billing documentation coordination to curb queue build-up.',
      ],
      metricsNote: '12 segmented registration windows · 10+ clinical OPDs observed · 24 hours in Week 2',
      sortOrder: 2,
    },
    {
      id: 'dept-ipd',
      name: 'IPD & Bed Management',
      weekLabel: 'Week 3 · Days 9–13',
      status: 'completed',
      dateRange: '27 Oct – 31 Oct 2026 (20 Hrs)',
      overview:
        'Observation of inpatient admission, transfer, bed census, capacity indicators, doctor rounds, structured nursing shift handovers, and IPD case-sheet documentation in the Medicine Ward.',
      activities: [
        'Studied planned and emergency admission workflows (doctor authorization, registration, UHID verification) and discharge clearance steps across cash, government-scheme, and TPA patients.',
        'Observed Medicine Ward bed occupancy census (60 total beds: 39 occupied and 21 vacant on Day 10; 45 patients with 8 nurses on morning shift on Day 11) and bed disinfection/turnaround cycles.',
        'Observed multidisciplinary doctor rounds (consultants, PGs, SRs, nursing in-charges) and structured morning/evening/night shift handovers using patient report registers and MEWS assessment sheets.',
        'Reviewed IPD case-sheet architecture (reassessment/doctor order sheets, nursing progress sheets, medication administration sheets, left-side investigation reports, consent forms, transfer notes, and discharge summaries).',
      ],
      keyLearnings: [
        'Capacity management depends on tracking Bed Occupancy Rate (BOR), Average Length of Stay (ALOS), Bed Turnover Rate, and Bed Turnover Interval alongside real-time housekeeping readiness.',
        'Observed morning-shift Medicine Ward 1 nurse-to-patient ratio was approximately 1:6 (45 patients ÷ 8 nurses), highlighting dependency-based allocation needs.',
        'Discharge delays frequently stem from incomplete documentation, pending specialist reports, or billing clearance bottlenecks.',
      ],
      skills: [
        'IPD Admission-to-Discharge Workflow',
        'Bed Occupancy & Turnover Indicators (BOR, ALOS, BTI)',
        'Nurse-to-Patient Ratio Calculation',
        'MEWS & Shift Handover Observation',
        'Clinical Documentation Audit Awareness',
      ],
      improvements: [
        'Maintain real-time bed-readiness updates and clearly flag beds under cleaning or mechanical maintenance to the admission desk.',
        'Use documentation completeness checklists and structured shift handovers to prevent missing signatures and accelerate discharge clearance.',
      ],
      metricsNote: '60-bed Medicine Ward census observed · Approx. 1:6 shift ratio · 20 hours in Week 3',
      sortOrder: 3,
    },
    {
      id: 'dept-emergency',
      name: 'Emergency & Critical Care',
      weekLabel: 'Week 4 · Days 14–19',
      status: 'completed',
      dateRange: '2 Nov – 7 Nov 2026 (30 Hrs)',
      overview:
        'Intensive six-day observational rotation across 24×7 Emergency & Critical Care operations covering Red/Yellow/Green triage, Medico-Legal Case (MLC) governance, crash cart readiness, attendant management, and ambulance/referral coordination.',
      activities: [
        'Studied 24×7 three-shift Emergency Department layout (Red Zone resuscitation, Yellow Zone urgent treatment, and 4-bed dedicated Triage area) and reviewed 7-day volume data (~98 average daily patients, peak arrivals 12 noon to midnight).',
        'Observed colour-coded triage prioritisation (Red/Yellow/Green), vital-sign screening (BP, heart rate, SpO2), Emergency Triage Register entries, and Emergency ICU cardiac arrest escalation.',
        'Studied Medico-Legal Case (MLC) determination by CMO/Medical Officer, police intimation, consent, evidence preservation/chain of custody, and brought-dead/unidentified/LAMA/DAMA protocols.',
        'Examined crash cart governance (2 carts: main ER and ICU), shift-wise checklist sealing, daily defibrillator checks, FEFO rotation, 3-month near-expiry exchange, LASA colour-coded drug segregation, and HIS drug replenishment.',
        'Observed attendant pass verification, one-attendant treatment-area norms, Code Violet security de-escalation, grievance escalation, and 24×7 outsourced ambulance operations (15 BLS & 4 ALS via Guru Kripa Ambulance Service) with inter-hospital referral stabilization.',
      ],
      keyLearnings: [
        'Emergency performance is governed by measurable KPIs: door-to-triage time, door-to-doctor time, investigation TAT, emergency length of stay, and admission TAT.',
        'Zero-gap readiness requires shift-wise sealed crash cart audits, daily defibrillator logs, strict FEFO tracking, and physical separation of high-risk and LASA medications.',
        'Crowd control, transparent doctor-led critical updates, and structured pre-transfer receiving-hospital confirmation protect both patient safety and family trust.',
      ],
      skills: [
        'Emergency Triage (Red/Yellow/Green)',
        'Emergency KPI & TAT Monitoring',
        'MLC Documentation & Chain of Custody',
        'Crash Cart, FEFO & LASA Safety',
        'Code Violet & Grievance Escalation',
        'BLS/ALS Ambulance & Referral Coordination',
      ],
      improvements: [
        'Align shift staffing with observed peak arrival windows (12 noon–midnight) and regularly audit triage and doctor-response times.',
        'Strengthen digital near-expiry alerts for emergency medicines and maintain real-time ambulance dispatch and referral confirmation logs.',
      ],
      metricsNote: '~98 avg. daily ER patients · 4 triage beds · 2 crash carts · 15 BLS & 4 ALS ambulances · 30 hrs',
      sortOrder: 4,
    },
    {
      id: 'dept-mrd',
      name: 'Medical Records Department (MRD)',
      weekLabel: 'Week 5 · Days 20–23',
      status: 'completed',
      dateRange: '12 Nov – 17 Nov 2026',
      overview:
        'Four-day operational study of Health Information Management (HIM), physical-to-digital record lifecycles, UHID/MPI deduplication, ICD-10 diagnosis coding, statutory retention/disposal, DPDP Act 2023 privacy governance, and MRD KPIs.',
      activities: [
        'Studied MRD staffing structure (15–25 personnel processing 150–250+ inpatient discharges and 500–800+ daily transactions), physical filing, scanning, indexing, file movement registers, and Master Patient Index (MPI) duplicate-UHID verification.',
        'Observed discharge summary completeness audits, deficiency slip issuance, and department-wise pending registers.',
        'Participated in a practical ICD-10 coding exercise (e.g., Dengue → A90) and reviewed ICD-10, Ayushman Bharat/PM-JAY Packages, SNOMED CT, and the formal Physician Query protocol for unclear diagnoses.',
        'Reviewed statutory retention schedules (OPD 3–5 yrs, General 5 yrs, IPD 5–10 yrs, Death 10 yrs, MLC lifetime), tiered archive safety inspections, Medical Records Committee disposal workflows, and confidentiality under NABH, NMC ethics, and India’s DPDP Act, 2023.',
        'Studied 7 MRD KPIs including Incomplete File Rate, Discharge Summary Completion Rate, Medical Record Retrieval Time, Missing File Rate, and Coding Accuracy Rate.',
      ],
      keyLearnings: [
        'Accurate principal vs. secondary diagnosis coding directly impacts clinical continuity, hospital capacity statistics, and insurance claim reimbursement.',
        'Patient health records are strictly need-to-know; legal releases require court summons or valid statutory police requisitions with certified duplicates retained.',
        'Incomplete discharge summaries and manual filing create immediate TAT and storage bottlenecks at 150–250+ daily discharges.',
      ],
      skills: [
        'Health Information Management (HIM)',
        'ICD-10 & PM-JAY Coding Awareness',
        'UHID & MPI Deduplication',
        'NABH & DPDP Act 2023 Confidentiality',
        'Medical Record Audits & MRD KPIs',
      ],
      improvements: [
        'Accelerate paperless EMR/scanning with OCR and Barcode/RFID file tracking to resolve physical storage limits and retrieval delays.',
        'Conduct Clinical Documentation Improvement (CDI) refreshers for resident doctors to reduce formal coding queries.',
      ],
      metricsNote: '15–25 MRD staff · 150–250+ daily discharges · 500–800+ transactions · 7 MRD KPIs studied',
      sortOrder: 5,
    },
    {
      id: 'dept-billing-tpa',
      name: 'Billing & TPA / Insurance',
      weekLabel: 'Week 6 · Days 25–27',
      status: 'completed',
      dateRange: '30 Nov – 2 Dec 2026',
      overview:
        'Detailed exposure to private TPA (MediAssist, Star Health), government health schemes (SGHS, Ayushman Bharat, CGHS, ECHS), IRDAI turnaround mandates, multi-portal claim submissions, Finance reconciliation, and the ECHS Desk.',
      activities: [
        'Observed cashless pre-authorization workflows (planned 2–3 days prior & emergency), mandatory KYC/clinical document verification, HIS negotiated rate-card vs. fixed package mapping, and financial counselling on co-pays and room-upgrade proportionate deductions.',
        'Observed morning Billing–TPA running-bill reviews for mid-stay enhancements (filed at 70%–80% bill utilization or ICU/unplanned surgery shifts) and "Cashless Everywhere" workflows (48-hour notice + refundable deposit).',
        'Observed multi-portal claim operations (private TPA, TMS, NHA/UTIITSL, ESIC/ESIS, NHCX), Finance reconciliation (settlement advices, 10% TDS/Form 26AS), and monthly TPA KPIs (TAT, <15% query rate, 2%–3% deduction target, 30/60/90/180+ day aging).',
        'Mapped the end-to-end ECHS Desk workflow: 64 KB smart cards, 30-day polyclinic referrals, 48-hour emergency EIR on UTIITSL, rank-based ward allotments (ORs/JCOs/Officers), CGHS Dehradun tariff locking, implant proofs (barcode stickers, GST invoices, post-op scans), 30-day NMI query resolution, and 4-stage CDA payout clearance (60–180+ days).',
      ],
      keyLearnings: [
        'IRDAI norms enforce a 1-hour pre-authorization window (escalated at 45–60 mins) and a 3-hour final discharge authorization clock starting only once the complete frozen bill is uploaded.',
        'Most insurer queries and deductions arise from vague clinical notes, surgical package unbundling, missing implant stickers/invoices, or missed 48-hour EIR / 30-day NMI deadlines.',
        'HIS–NHCX integration and uploading audited ECHS dossiers within 3–7 days of discharge significantly reduce rework and payment lag.',
      ],
      skills: [
        'Private TPA & Govt. Scheme Workflows',
        'IRDAI 1-Hr / 3-Hr TAT Governance',
        'ECHS / UTIITSL & CGHS Tariff Mapping',
        'Running-Bill Enhancement & Pre-Upload Auditing',
        'A/R Aging & 10% TDS Reconciliation Awareness',
      ],
      improvements: [
        'Standardize a brief admission-note clinical prompt (symptoms, duration, comorbidities) and a pre-upload audit checklist to hold queries under 15%.',
        'Implement automated 70% running-bill alerts, 48-hour ECHS EIR alerts, a daily NMI tracker, and an OT-to-ECHS implant handover checklist.',
        'Provide a concise 1-page admission handout explaining co-pays and proportionate deductions upfront.',
      ],
      metricsNote: 'IRDAI 1-hr/3-hr TAT · <15% query & 2–3% deduction benchmarks · ECHS 4-stage workflow mapped',
      sortOrder: 6,
    },
    {
      id: 'dept-hr-nursing',
      name: 'HR & Nursing Administration',
      weekLabel: 'Week 6 · Day 24',
      status: 'completed',
      dateRange: '20 Nov 2026',
      overview:
        'Study of Nursing Administration hierarchy, 70/30 duty-to-reserve monthly rostering, shift patterns, leave governance, NABH nurse-to-patient ratio benchmarking, skill-mix safeguards, ISBAR handovers, and nursing-sensitive quality indicators.',
      activities: [
        'Reviewed Nursing Administration hierarchy (NS, DNS, ANS, Nursing Supervisor, Nursing In-charge, Senior Nurse, Junior Nurse) and shift team-lead structures.',
        'Compared NABH target nurse-to-patient ratios with observed floor ratios across General Wards (target 1:6, peak/night 1:8–1:10), Private Wards (1:5), HDU (1:3), ICU/NICU (target 1:1 ventilated; floor 1:2), Emergency (target 1:1 Red Zone; floor 1:2), and OT (2 per major table).',
        'Observed manual monthly roster drafting (prepared by Ward In-charges by the 25th for ANS/NS approval) using a 70% active duty / 30% leave-reserve model across 6-hour day shifts and 12-hour night shifts.',
        'Studied tiered skill-mix pairing, critical-care fresher safeguards, 3-step contingency staffing (float pool, cross-ward reallocation, overtime/comp-offs), standardized ISBAR bedside handovers, and NABH nursing-sensitive KPIs.',
      ],
      keyLearnings: [
        'Scheduling fixed night-duty blocks (5–7 consecutive nights) followed by mandatory Night Offs prevents circadian fatigue and sustains clinical vigilance.',
        'Tiered shift pairing (Senior 3+ yrs/ACLS, Mid-level 1–3 yrs, Junior) ensures freshers do not hold independent charge of ventilated beds or emergency triage prior to competency sign-off.',
        'Tracking nursing-sensitive indicators (medication errors, falls, bed sores, HAIs, needle-stick injuries, phlebitis, ratio compliance) links workforce planning directly to patient safety.',
      ],
      skills: [
        'Nursing Manpower & 70/30 Roster Planning',
        'NABH Nurse-to-Patient Benchmarking',
        'Skill-Mix & Contingency Escalation',
        'ISBAR Bedside Handover Standards',
        'Nursing-Sensitive Quality Indicators',
      ],
      improvements: [
        'Transition from manual monthly rostering to an integrated HIMS/HRMS roster module to automate skill-mix pairing and flag ratio breaches in real time.',
        'Align float-pool deployment dynamically with shift bed-occupancy and acuity census, and schedule CNE upskilling inside the 30% reserve buffer.',
      ],
      metricsNote: '70/30 duty-to-reserve allocation · 6-hr day / 12-hr night shifts · NABH ratios benchmarked across 7 unit types',
      sortOrder: 7,
    },
    {
      id: 'dept-pharmacy',
      name: 'Pharmacy',
      weekLabel: 'Week 6 Plan · Scheduled',
      status: 'scheduled',
      dateRange: 'Dec 2026 (SMIH Rotation Plan)',
      overview:
        'Scheduled Week 6 departmental rotation focusing on hospital pharmacy inventory governance, formulary management, and medication safety—building on emergency drug inventory practices already observed during Week 4.',
      activities: [
        'Scheduled rotation focus (SMIH Rotation Plan): Hospital pharmacy inventory control, stock replenishment, and medication distribution workflows.',
        'Prior cross-departmental exposure (Day 17, Emergency): Observed FEFO (First Expiry, First Out) rotation, 3-month near-expiry exchange, LASA colour-coded segregation, high-risk drug labelling, and HIS replenishment ordering.',
        'Prior cross-departmental exposure (Day 25, TPA/Billing): Observed how pharmacy medicine-return timeliness directly affects discharge bill freezing and the 3-hour IRDAI clock.',
      ],
      keyLearnings: [
        'Emergency medication safety depends on daily stock/expiry verification, strict LASA separation, and immediate post-use HIS replenishment.',
        'Coordinated pharmacy-to-billing alerts at discharge clearance help prevent discharge bottlenecks.',
      ],
      skills: [
        'FEFO & Near-Expiry Inventory Control',
        'LASA & High-Risk Medication Safety',
        'HIS Drug Replenishment Workflows',
      ],
      improvements: [
        'Enable automated HIS discharge-clearance alerts to pharmacy and billing to speed up medicine returns and final bill freezing (documented Day 25).',
      ],
      metricsNote: 'Scheduled Week 6 pharmacy rotation · Cross-departmental ER & discharge observations logged',
      sortOrder: 8,
    },
    {
      id: 'dept-quality-nabh',
      name: 'Quality Management & NABH',
      weekLabel: 'Week 7 Plan · Scheduled',
      status: 'scheduled',
      dateRange: 'Dec 2026 (SMIH Rotation Plan)',
      overview:
        'Scheduled Week 7 dedicated Quality & NABH rotation at SMIH (an NABH- and NABL-accredited teaching hospital), extending concurrent NABH compliance, patient-safety indicator, and documentation audit observations already logged in Weeks 1–6.',
      activities: [
        'Scheduled rotation focus (SMIH Rotation Plan): Hospital quality indicators, patient safety programs, and internal NABH accreditation audits.',
        'Prior cross-departmental exposure (Days 23–24): Observed concurrent and retrospective medical-record audits using NABH compliance checklists, NABH patient confidentiality standards, and NABH nursing-sensitive quality indicators.',
        'Prior academic foundation: Completed MBA coursework in Quality Management in Healthcare Services and Hospital Safety & Risk Management, plus a 50-patient service-quality study.',
      ],
      keyLearnings: [
        'NABH compliance operates as a continuous daily discipline embedded across MRD audits, nurse-to-patient ratios, ISBAR handovers, crash-cart checklists, and patient privacy.',
        'Linking departmental KPIs (TAT, incomplete records, query rates, safety incidents) drives measurable continuous quality improvement.',
      ],
      skills: [
        'NABH Compliance Audit Awareness',
        'Healthcare Quality Indicators & KPIs',
        'Patient Safety & Risk Governance',
        'Continuous Quality Improvement (CQI)',
      ],
      improvements: [
        'Institutionalize standardized completeness checklists across IPD, MRD, and TPA desks paired with routine internal compliance audits.',
      ],
      metricsNote: 'Scheduled Week 7 rotation · SMIH holds NABH & NABL accreditation',
      sortOrder: 9,
    },
    {
      id: 'dept-infection-control',
      name: 'Infection Control',
      weekLabel: 'Week 7 Plan · Scheduled',
      status: 'scheduled',
      dateRange: 'Dec 2026 (SMIH Rotation Plan)',
      overview:
        'Scheduled Week 7 dedicated Infection Control rotation focusing on hospital-wide infection prevention practices, building on biomedical waste segregation, bed disinfection, and HAI quality indicators observed in earlier rotations.',
      activities: [
        'Scheduled rotation focus (SMIH Rotation Plan): Hospital infection prevention protocols, surveillance, and compliance monitoring.',
        'Prior cross-departmental exposure (Days 8, 10, 24): Observed biomedical waste segregation in Plastic Surgery OPD, discharged-bed cleaning and disinfection cycles in IPD, and NABH Healthcare-Associated Infection (HAI) indicators (CAUTI, CLABSI, VAP, SSI) plus Needle-Stick Injury (NSI) tracking.',
      ],
      keyLearnings: [
        'Infection control spans clinical and operational touchpoints—from dressing-room waste segregation and ward bed disinfection to ICU isolation precautions and HAI surveillance.',
        'Attendant guidance on infection-control precautions and restricted ICU access protects immunocompromised patients.',
      ],
      skills: [
        'HAI Indicator Awareness (CAUTI, CLABSI, VAP, SSI)',
        'Biomedical Waste Segregation',
        'Ward Disinfection & Restricted-Area Protocols',
      ],
      improvements: [
        'Maintain clear visual guidance for attendants on infection-control precautions and restricted-area protocols (documented Day 18).',
      ],
      metricsNote: 'Scheduled Week 7 rotation · HAI indicators & biomedical waste practices observed earlier',
      sortOrder: 10,
    },
    {
      id: 'dept-support-services',
      name: 'Support Services',
      weekLabel: 'Week 8 Plan · Scheduled',
      status: 'scheduled',
      dateRange: 'Dec 2026 (SMIH Rotation Plan)',
      overview:
        'Scheduled Week 8 rotation covering Laboratory, Radiology, CSSD, Housekeeping, Dietary Services, and Security—integrating operational interfaces already observed with clinical and emergency units.',
      activities: [
        'Scheduled rotation focus (SMIH Rotation Plan): Diagnostic workflows (Laboratory & Radiology), CSSD sterilization, Housekeeping, Dietary administration, and Security/access control.',
        'Prior cross-departmental exposure (Days 3, 10, 18, 19): Studied LIS/RIS/PACS roles in diagnostic workflows, housekeeping bed-turnover coordination in IPD, security crowd control & Code Violet response in Emergency, and 24×7 outsourced BLS/ALS ambulance fleet coordination.',
      ],
      keyLearnings: [
        'Support services directly dictate clinical throughput: housekeeping turnaround affects bed readiness, diagnostic TAT affects discharge timing, and security coordination protects emergency teams.',
        'Preventive maintenance and standardized inspection checklists keep critical infrastructure and transport fleets reliable.',
      ],
      skills: [
        'Support-to-Clinical Interface Coordination',
        'Diagnostic System Awareness (LIS / RIS / PACS)',
        'Housekeeping Turnover & Security Protocols',
      ],
      improvements: [
        'Strengthen real-time communication loops between wards, housekeeping, diagnostics, and security teams to minimize turnaround delays.',
      ],
      metricsNote: 'Scheduled Week 8 rotation · Lab, Radiology, CSSD, Housekeeping, Dietary & Security',
      sortOrder: 11,
    },
  ],
  projects: [
    {
      id: 'proj-patient-satisfaction',
      title: 'Patient Satisfaction Surveys: A Tool for Improving Hospital Services',
      category: 'Healthcare Research',
      roleLabel: 'Primary Researcher · MBA Pilot Study',
      organization: 'Dr. D. Y. Patil Vidyapeeth, Pune',
      period: '2026',
      shortDescription:
        'Primary research pilot study surveying 50 inpatients and recently discharged patients to evaluate hospital service quality and pinpoint gaps in waiting time and staff communication.',
      objective:
        'Evaluate patient perceptions across core hospital service dimensions—medical care, staff behaviour, doctor–patient communication, cleanliness, waiting time, and overall experience—to identify practical continuous quality improvement opportunities.',
      contribution:
        'Led the primary study end-to-end: designed structured patient questionnaires, surveyed 50 inpatients and recently discharged patients, synthesized secondary benchmarks from peer-reviewed healthcare journals and WHO reports, tabulated responses and visual charts in MS Excel, and formulated operational recommendations.',
      methodology:
        'Mixed primary-and-secondary pilot design combining structured patient questionnaires (n = 50 inpatients and recently discharged patients) with secondary literature from healthcare journals and WHO service-quality reports, analyzed quantitatively via MS Excel tabulation and charts.',
      outcomes: [
        'Identified waiting time and staff communication as primary service-delivery gap areas affecting overall patient satisfaction.',
        'Translated Excel satisfaction trends into practical operational recommendations for waiting-time reduction, clearer staff communication, and continuous quality improvement.',
      ],
      skills: [
        'Survey Design',
        'Research Methodology',
        'MS Excel (Data Tabulation & Charts)',
        'Patient Experience Analysis',
        'Continuous Quality Improvement',
      ],
      imageUrl: '',
      featured: true,
      sortOrder: 1,
    },
    {
      id: 'proj-opd-flow',
      title: 'OPD Registration Segmentation & Outpatient Flow Study',
      category: 'Patient Flow & Experience',
      roleLabel: 'Hospital Administration Intern · Process Observation',
      organization: 'Shri Mahant Indiresh Hospital (SMIH), Dehradun',
      period: 'Oct 2026 (Week 2)',
      shortDescription:
        'Multi-specialty outpatient workflow mapping across 12 registration counters and 10+ clinical OPDs to diagnose patient waiting-time accumulation points.',
      objective:
        'Map the complete outpatient pathway from main registration and UHID generation through nursing assessment, specialist consultation, investigations, and billing to understand where queues and delays build up.',
      contribution:
        'Observed and documented 12 segmented registration windows (Priority/Online, Normal, Investigation Billing, Senior Citizens & Staff) and workflows across South Block OPDs, Medicine, Paediatrics, Psychiatry, Gynaecology, and Plastic Surgery in the SMIH practical logbook.',
      methodology:
        'Direct workflow observation across registration counters, nursing stations, and consultation areas, paired with review of daily new vs. follow-up OPD census logs and patient-navigation touchpoints.',
      outcomes: [
        'Mapped bottlenecks driven by variable patient volume, consultant availability, and multi-stop coordination across registration, labs, pharmacy, and billing.',
        'Proposed standardized daily new-vs-follow-up workload tracking, clearer departmental signage, and explicit post-consultation patient guidance.',
      ],
      skills: [
        'OPD Workflow Mapping',
        'UHID & Queue Management',
        'Waiting-Time Analysis',
        'Patient Wayfinding & Experience',
      ],
      imageUrl: '',
      featured: true,
      sortOrder: 2,
    },
    {
      id: 'proj-ipd-bed-staffing',
      title: 'IPD Bed Census, Capacity Indicators & Nursing Skill-Mix Review',
      category: 'Bed Management',
      roleLabel: 'Hospital Administration Intern · Process Observation',
      organization: 'Shri Mahant Indiresh Hospital (SMIH), Dehradun',
      period: 'Oct – Nov 2026 (Weeks 3 & 6)',
      shortDescription:
        'Observational analysis of Medicine Ward bed occupancy (60 beds), discharge turnaround bottlenecks, 70/30 nursing roster structure, and NABH nurse-to-patient ratio compliance.',
      objective:
        'Examine how bed availability, housekeeping turnaround, clinical documentation, and nursing shift rosters interact to influence admission readiness, discharge speed, and inpatient safety.',
      contribution:
        'Documented Medicine Ward bed census snapshots (39/60 occupied; 45 patients across 8 morning-shift nurses ≈ 1:6 ratio), studied BOR/ALOS/BTI formulas, and benchmarked NABH target ratios against floor staffing across 7 clinical unit types.',
      methodology:
        'Ward-level census observation, review of admission/discharge/handover registers (including MEWS and ISBAR), and comparative analysis of manual monthly nursing rosters against NABH staffing benchmarks.',
      outcomes: [
        'Identified cleaning delays, incomplete clinical documentation, and manual rostering as key operational friction points.',
        'Recommended real-time bed-readiness flagging with housekeeping, an integrated HIMS/HRMS roster module for automated skill-mix pairing, and acuity-linked float-pool deployment.',
      ],
      skills: [
        'Bed Occupancy Rate (BOR)',
        'ALOS & Bed Turnover Interval',
        'Nursing Roster & 70/30 Reserve Planning',
        'NABH Ratio Benchmarking',
        'ISBAR & MEWS Handovers',
      ],
      imageUrl: '',
      featured: true,
      sortOrder: 3,
    },
    {
      id: 'proj-er-triage-safety',
      title: 'Emergency Triage, Crash Cart Readiness & MLC Governance Study',
      category: 'Healthcare Quality',
      roleLabel: 'Hospital Administration Intern · Process Observation',
      organization: 'Shri Mahant Indiresh Hospital (SMIH), Dehradun',
      period: 'Nov 2026 (Week 4)',
      shortDescription:
        'Six-day emergency operations review covering ~98 average daily visits, Red/Yellow/Green triage prioritisation, FEFO/LASA crash-cart audits, MLC chain of custody, and BLS/ALS transport.',
      objective:
        'Understand how a high-volume 24×7 Emergency Department synchronizes rapid clinical triage, life-saving equipment readiness, medico-legal compliance, attendant crowd control, and inter-hospital referrals.',
      contribution:
        'Documented 7-day emergency load patterns (peak 12 noon–midnight), Red/Yellow/Green triage protocols, shift-wise sealed crash-cart checklists, 3-month near-expiry drug rotation, MLC evidence preservation, Code Violet escalation, and 15 BLS / 4 ALS ambulance coordination.',
      methodology:
        'Structured six-day observational audit across Triage, Red/Yellow Zones, Emergency ICU interface, MLC registers, crash-cart audit sheets, and ambulance dispatch logs.',
      outcomes: [
        'Consolidated emergency operational KPIs (door-to-triage, door-to-doctor, investigation TAT, ER LOS, admission TAT) and peak-hour staffing risks.',
        'Recommended digital near-expiry inventory alerts, peak-window staffing alignment, routine triage/MLC audits, and real-time referral confirmation tracking.',
      ],
      skills: [
        'Emergency Triage Operations',
        'Crash Cart & FEFO / LASA Safety',
        'MLC Documentation & Confidentiality',
        'Emergency KPI Monitoring',
        'Ambulance & Referral Coordination',
      ],
      imageUrl: '',
      featured: false,
      sortOrder: 4,
    },
    {
      id: 'proj-mrd-tpa-rcm',
      title: 'MRD Governance, ICD-10 Coding & Cashless TPA / ECHS Workflow Audit',
      category: 'Hospital Administration',
      roleLabel: 'Hospital Administration Intern · Process Observation',
      organization: 'Shri Mahant Indiresh Hospital (SMIH), Dehradun',
      period: 'Nov – Dec 2026 (Weeks 5–6)',
      shortDescription:
        'End-to-end administrative review of Health Information Management (150–250+ daily discharges), DPDP Act 2023 privacy, IRDAI 1-hr/3-hr TAT norms, and ECHS/UTIITSL cashless claims.',
      objective:
        'Trace how clinical documentation quality in MRD directly governs statutory compliance, coding accuracy, insurer query rates, discharge turnaround times, and receivables aging across private TPAs and government schemes.',
      contribution:
        'Participated in a practical ICD-10 coding exercise (Dengue → A90), studied 7 MRD KPIs and DPDP Act 2023 privacy controls, and mapped private TPA, SGHS/Ayushman Bharat, CGHS, and 4-stage ECHS/UTIITSL cashless claim workflows.',
      methodology:
        'Cross-functional process mapping across MRD, Billing, TPA Desk, ECHS Desk, and Finance reconciliation (10% TDS / Form 26AS and 30/60/90/180+ day A/R aging).',
      outcomes: [
        'Documented root causes of claim queries and deductions (vague clinical notes, missing implant barcodes/invoices, package unbundling, missed 48-hr EIR / 30-day NMI windows).',
        'Proposed pre-upload audit checklists (<15% query target), automated 70% bill-limit and 48-hr EIR HIS alerts, resident CDI training, and Barcode/RFID + HIS–NHCX digitization.',
      ],
      skills: [
        'Health Information Management (HIM)',
        'ICD-10 & PM-JAY Coding',
        'IRDAI TAT & TPA / ECHS Claims',
        'DPDP Act 2023 & NABH Privacy',
        'A/R Aging & Query Reduction',
      ],
      imageUrl: '',
      featured: false,
      sortOrder: 5,
    },
  ],
  skills: [
    {
      id: 'skill-hc-mgmt',
      title: 'Healthcare Management',
      summary: 'Systems-level hospital thinking grounded in MBA coursework and clinical literacy.',
      skills: [
        'Hospital Systems Thinking',
        'Patient Experience & Service Quality',
        'Indoor & Outdoor Hospital Services',
        'Ancillary Hospital Services',
        'Legal Aspects of Healthcare & MLC',
        'Patient Safety & Risk Management',
      ],
    },
    {
      id: 'skill-ops',
      title: 'Hospital Administration & Operations',
      summary: 'Practical workflow exposure across high-volume clinical and administrative units.',
      skills: [
        'OPD & Registration Workflows (UHID)',
        'IPD Admission, Transfer & Discharge',
        'Bed Management (BOR, ALOS, BTI)',
        'Emergency Triage (Red / Yellow / Green)',
        'Nursing Manpower & 70/30 Rostering',
        'Private TPA, CGHS, SGHS & ECHS Workflows',
      ],
    },
    {
      id: 'skill-quality',
      title: 'Quality Management & NABH',
      summary: 'Accreditation-aligned auditing, safety checklists, and statutory governance.',
      skills: [
        'NABH Compliance & Documentation Audits',
        'IRDAI 1-Hr / 3-Hr TAT Governance',
        'ISBAR & MEWS Clinical Handovers',
        'Crash Cart, FEFO & LASA Safety Checks',
        'NABH Nursing-Sensitive & HAI Indicators',
        'DPDP Act 2023 & Patient Confidentiality',
      ],
    },
    {
      id: 'skill-analytics',
      title: 'Data Analysis & Reporting',
      summary: 'Turning patient surveys, ward census logs, and departmental KPIs into clear decisions.',
      skills: [
        'MS Excel (Data Tabulation & Charts)',
        'Patient Satisfaction Survey Design',
        'Research Methodology & Secondary Review',
        'Hospital KPI & TAT Tracking',
        'Daily OPD / IPD Census Reporting',
        'TPA Query, Deduction & A/R Aging Metrics',
      ],
    },
    {
      id: 'skill-digital',
      title: 'Digital & Technical Skills',
      summary: 'Operational familiarity with hospital information platforms and coding standards.',
      skills: [
        'Hospital Information System (HIS)',
        'EMR / LIS / RIS / PACS Workflow Literacy',
        'Medical Records Department (MRD) & MPI',
        'ICD-10, PM-JAY & SNOMED CT Awareness',
        'UTIITSL, TMS & NHCX Portal Workflows',
        'Structured Operational Documentation',
      ],
    },
    {
      id: 'skill-leadership',
      title: 'Communication & Leadership',
      summary: 'Patient-first empathy combined with structured cross-departmental collaboration.',
      skills: [
        'Cross-Team Coordination',
        'Written & Verbal Communication',
        'Analytical Problem-Solving',
        'Attendant Counselling & Grievance Escalation',
        'Structured Process Observation',
        'Professional Observer Ethics & Accountability',
      ],
    },
  ],
  certifications: [],
  achievements: [
    {
      id: 'ach-mba-cgpa',
      title: 'MBA in Hospital & Healthcare Management — 8.78 CGPA',
      category: 'Academic',
      organization: 'Dr. D. Y. Patil Vidyapeeth, Pimpri, Pune',
      date: '2026',
      summary:
        'Graduated with an 8.78 CGPA across core healthcare administration subjects including Quality Management, Hospital Safety & Risk Management, Operations Management, and Management Information Systems.',
      metric: '8.78 CGPA',
      sortOrder: 1,
    },
    {
      id: 'ach-patient-study',
      title: 'Primary Hospital Service-Quality Pilot Research (n = 50)',
      category: 'Research & Project',
      organization: 'Dr. D. Y. Patil Vidyapeeth, Pune',
      date: '2026',
      summary:
        'Designed and executed a structured patient satisfaction study surveying 50 inpatients and recently discharged patients, synthesizing Excel findings and WHO benchmarks into actionable waiting-time and communication recommendations.',
      metric: '50 Patients Surveyed',
      sortOrder: 2,
    },
    {
      id: 'ach-smih-exposure',
      title: 'Multi-Departmental Practical Exposure at a 1,250-Bed NABH Hospital',
      category: 'Internship Milestone',
      organization: 'Shri Mahant Indiresh Hospital (SMIH), Dehradun',
      date: 'Oct – Dec 2026',
      summary:
        'Completed 27 documented operational logbook days across Hospital Administration, OPD, IPD, Emergency & Critical Care, MRD, Nursing Administration, TPA/Insurance, and the ECHS Desk (94+ logged hours in Weeks 1–4 plus Weeks 5–6 rotations).',
      metric: '27 Days Documented',
      sortOrder: 3,
    },
    {
      id: 'ach-bsc-foundation',
      title: 'B.Sc. in Zoology, Botany & Chemistry — 7.68 CGPA',
      category: 'Academic',
      organization: 'Maharaja Agrasen Himalayan Garhwal University, Pauri',
      date: '2022',
      summary:
        'Built strong biological and life-sciences fundamentals that bridge clinical terminology with hospital operational administration.',
      metric: '7.68 CGPA',
      sortOrder: 4,
    },
  ],
  interests: [
    {
      id: 'int-fitness',
      title: 'Fitness & Gym',
      caption: 'Discipline, consistency, and measurable progression outside the hospital.',
      description:
        'Regular strength training and gym routines build the physical stamina, mental clarity, and structured habit discipline essential for demanding hospital operations.',
      imageUrl: '/src/assets/images/interest_fitness_gym_1796215117777.jpg',
      sortOrder: 1,
    },
    {
      id: 'int-content',
      title: 'Content Creation',
      caption: 'Translating ideas into clear, structured visual and written stories.',
      description:
        'Creating thoughtful digital content sharpens communication clarity, storytelling structure, and audience empathy—skills that carry directly into patient education and stakeholder presentations.',
      imageUrl: '/src/assets/images/interest_content_creation_1796215118662.jpg',
      sortOrder: 2,
    },
    {
      id: 'int-music',
      title: 'Music & Singing',
      caption: 'Creative balance, vocal expression, and attentive listening.',
      description:
        'Music and singing offer a restorative creative outlet that nurtures rhythm, presence, and emotional composure.',
      imageUrl: '/src/assets/images/interest_music_singing_1796215119077.jpg',
      sortOrder: 3,
    },
    {
      id: 'int-reading',
      title: 'Reading & Learning',
      caption: 'Continuous inquiry across healthcare strategy, operations, and leadership.',
      description:
        'Dedicated reading across healthcare management, systems thinking, and personal effectiveness fuels continuous improvement.',
      imageUrl: '/src/assets/images/interest_reading_learning_1796215120212.jpg',
      sortOrder: 4,
    },
    {
      id: 'int-growth',
      title: 'Personal Development',
      caption: 'Quiet reflection, deliberate habits, and long-term professional craft.',
      description:
        'Committed to steady self-improvement—seeking constructive feedback, refining analytical thinking, and preparing for progressive leadership in healthcare administration.',
      imageUrl: '',
      sortOrder: 5,
    },
  ],
};
