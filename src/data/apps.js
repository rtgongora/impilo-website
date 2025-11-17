// Ecosystem Apps Data Structure
// This will be replaced with CMS integration in the future

export const ecosystemApps = [
  {
    id: "impilo-ehr",
    slug: "impilo-ehr",
    title: "Impilo EHR",
    summary: "National electronic health record powering facilities of every level with longitudinal patient data, decision support, and interoperability hooks.",
    purpose: "Comprehensive Electronic Health Records system for managing patient data, clinical workflows, and healthcare delivery across Zimbabwe.",
    keyFeatures: [
      "Patient registration and management",
      "Clinical documentation and workflows",
      "Medication management",
      "Laboratory integration",
      "Reporting and analytics",
      "Multi-module support (HIV, TB, Maternal Health, etc.)"
    ],
    targetUsers: ["Healthcare providers", "Clinical staff", "Health facility administrators"],
    owner: "MoHCC - Health Informatics Unit",
    contactEmail: "impilo@mohcc.gov.zw",
    modules: [
      "Outpatient & Inpatient",
      "Maternal & Child Health",
      "Pharmacy & Inventory",
      "Laboratory Orders",
      "Chronic Care (HIV/TB/NCD)"
    ],
    integrationHighlights: [
      "FHIR-based interoperability layer",
      "Bidirectional sync with DHIS2",
      "Single sign-on with national ID",
      "HL7 v2 lab interfaces"
    ],
    deploymentRegions: ["Nationwide facilities", "Referral hospitals", "Provincial clinics"],
    metrics: {
      facilities: 1024,
      dailyUsers: 8500,
      records: "12M+"
    },
    deploymentStatus: "live", // pilot, rolling-out, live
    lastUpdated: "2025-01-15",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2025-01-15",
        title: "Version 2.3.0 Released",
        summary: "Enhanced reporting capabilities and improved data synchronization",
        link: "#"
      },
      {
        date: "2024-12-20",
        title: "New Module: Maternal Health",
        summary: "Comprehensive ANC, delivery, and PNC tracking added",
        link: "#"
      },
      {
        date: "2024-11-10",
        title: "Performance Improvements",
        summary: "Optimized database queries and reduced load times by 40%",
        link: "#"
      }
    ]
  },
  {
    id: "telemedicine",
    slug: "telemedicine",
    title: "Telemedicine",
    summary: "Virtual care stack for remote consultations, patient monitoring, and specialist outreach into rural districts.",
    purpose: "Enable remote healthcare consultations and virtual patient care delivery across Zimbabwe.",
    keyFeatures: [
      "Virtual consultations",
      "Remote patient monitoring",
      "Secure messaging",
      "Video conferencing integration",
      "Prescription management",
      "Appointment scheduling"
    ],
    targetUsers: ["Healthcare providers", "Patients", "Telehealth coordinators"],
    owner: "MoHCC Digital Health",
    contactEmail: "telemed@mohcc.gov.zw",
    modules: [
      "Video & audio consultations",
      "Remote vitals monitoring",
      "Care coordination workspace",
      "Prescription routing"
    ],
    integrationHighlights: [
      "Embedded within Impilo EHR workflows",
      "SMS reminders via national messaging gateway",
      "Diagnostic device integrations",
      "Secure media storage in Impilo cloud"
    ],
    deploymentRegions: ["Matabeleland North pilots", "Masvingo telehealth hubs"],
    metrics: {
      facilities: 37,
      dailyUsers: 420,
      records: "18K+ consults"
    },
    deploymentStatus: "rolling-out",
    lastUpdated: "2025-01-10",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2025-01-10",
        title: "Beta Release - Phase 2",
        summary: "Expanded to 15 additional health facilities",
        link: "#"
      },
      {
        date: "2024-12-05",
        title: "Mobile App Integration",
        summary: "Seamless integration with Impilo Engage mobile app",
        link: "#"
      }
    ]
  },
  {
    id: "varapi-provider-registry",
    slug: "varapi-provider-registry",
    title: "Varapi / Provider Registry",
    summary: "Authoritative directory of facilities and health workers used across Impilo services for identity, licensing, and routing.",
    purpose: "Centralized registry of healthcare providers, facilities, and organizations for improved coordination and data exchange.",
    keyFeatures: [
      "Provider registration and verification",
      "Facility management",
      "Credentialing and licensing",
      "Provider directory",
      "Integration with health information exchange"
    ],
    targetUsers: ["Health administrators", "Regulatory bodies", "System integrators"],
    owner: "MoHCC Human Resources for Health",
    contactEmail: "registry@mohcc.gov.zw",
    modules: [
      "Facility master data",
      "Provider credentialing",
      "License management",
      "Integration APIs"
    ],
    integrationHighlights: [
      "OpenHIE Provider Registry profile",
      "Feeds Impilo EHR user provisioning",
      "Publishes to DHIS2 organisation units",
      "Bulk import/export via CSV + API"
    ],
    deploymentRegions: ["Nationwide"],
    metrics: {
      facilities: 4200,
      dailyUsers: 800,
      records: "68K providers"
    },
    deploymentStatus: "live",
    lastUpdated: "2025-01-08",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2025-01-08",
        title: "API v2.0 Released",
        summary: "Enhanced search capabilities and improved data validation",
        link: "#"
      },
      {
        date: "2024-11-25",
        title: "Bulk Import Feature",
        summary: "Support for importing provider data from CSV files",
        link: "#"
      }
    ]
  },
  {
    id: "ulendo-port-health",
    slug: "ulendo-port-health",
    title: "Ulendo / Lwendo Port Health MIS",
    summary: "Border health surveillance and traveler screening platform aligned to IHR requirements.",
    purpose: "Management Information System for port health operations, border health surveillance, and international health regulations compliance.",
    keyFeatures: [
      "Traveler health screening",
      "Border health surveillance",
      "Disease outbreak tracking",
      "Vaccination certificate verification",
      "Reporting and analytics",
      "Integration with international health systems"
    ],
    targetUsers: ["Port health officers", "Border health staff", "Public health officials"],
    owner: "MoHCC Port Health",
    contactEmail: "porthealth@mohcc.gov.zw",
    modules: [
      "Traveler declaration",
      "Screening & triage",
      "Vaccination certificate validation",
      "Incident reporting"
    ],
    integrationHighlights: [
      "eVisa and immigration feeds",
      "Sync with WHO Event Information Site",
      "Feeds analytics dashboards",
      "QR-code verification service"
    ],
    deploymentRegions: ["Harare International Airport", "Beitbridge", "Plumtree"],
    metrics: {
      facilities: 6,
      dailyUsers: 120,
      records: "1.2M traveler entries"
    },
    deploymentStatus: "pilot",
    lastUpdated: "2024-12-18",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2024-12-18",
        title: "Pilot Launch at Harare International Airport",
        summary: "Initial deployment at primary entry point",
        link: "#"
      },
      {
        date: "2024-11-30",
        title: "IHR Compliance Module",
        summary: "Added modules for International Health Regulations compliance",
        link: "#"
      }
    ]
  },
  {
    id: "mushex-payments",
    slug: "mushex-payments",
    title: "MusheX Payments",
    summary: "Unified health payments and billing engine for government facilities, private partners, and mobile money providers.",
    purpose: "Healthcare payment processing and billing system integrated with Impilo EHR for seamless financial transactions.",
    keyFeatures: [
      "Payment processing",
      "Billing and invoicing",
      "Insurance claim management",
      "Payment gateway integration",
      "Financial reporting",
      "Multi-payment method support"
    ],
    targetUsers: ["Finance officers", "Healthcare administrators", "Billing staff"],
    owner: "MoHCC Finance",
    contactEmail: "payments@mohcc.gov.zw",
    modules: [
      "Patient billing",
      "Insurance claims",
      "Revenue reporting",
      "Mobile money settlement"
    ],
    integrationHighlights: [
      "Impilo EHR encounter charges",
      "ZETDC payment gateway",
      "GovPay integration",
      "Bank EFT exports"
    ],
    deploymentRegions: ["Harare Central", "Bulawayo pilot", "Provincial hospitals"],
    metrics: {
      facilities: 55,
      dailyUsers: 260,
      records: "ZWL 2.1B processed"
    },
    deploymentStatus: "rolling-out",
    lastUpdated: "2025-01-05",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2025-01-05",
        title: "Mobile Money Integration",
        summary: "Added support for Ecocash, OneMoney, and Telecash payments",
        link: "#"
      },
      {
        date: "2024-12-12",
        title: "Enhanced Reporting",
        summary: "New financial dashboards and revenue analytics",
        link: "#"
      }
    ]
  },
  {
    id: "impilo-fundo",
    slug: "impilo-fundo",
    title: "Impilo Fundo",
    summary: "Digital learning platform delivering onboarding, certifications, and role-based curricula for the Impilo ecosystem.",
    purpose: "Learning Management System for training healthcare workers, community members, and system administrators on Impilo ecosystem.",
    keyFeatures: [
      "Online course delivery",
      "Progress tracking",
      "Certification and badges",
      "Assessment tools",
      "Multi-language support",
      "Mobile learning"
    ],
    targetUsers: ["Healthcare workers", "Community members", "System administrators", "Developers"],
    owner: "MoHCC Capacity Development",
    contactEmail: "fundo@mohcc.gov.zw",
    modules: [
      "Self-paced courses",
      "Assessments & badges",
      "Learning paths",
      "Cohort management"
    ],
    integrationHighlights: [
      "SSO with Impilo ID",
      "Progress webhooks to CoP portal",
      "Badge issuance to member directory",
      "Offline download for low bandwidth"
    ],
    deploymentRegions: ["National virtual campus"],
    metrics: {
      facilities: 0,
      dailyUsers: 1800,
      records: "14K learners"
    },
    deploymentStatus: "live",
    lastUpdated: "2025-01-12",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2025-01-12",
        title: "New Course: CoP Onboarding",
        summary: "Comprehensive onboarding course for Community of Practice members",
        link: "#"
      },
      {
        date: "2024-12-20",
        title: "Badge System Enhancement",
        summary: "New achievement badges and progress tracking features",
        link: "#"
      },
      {
        date: "2024-11-15",
        title: "Mobile App Release",
        summary: "Native mobile app for iOS and Android platforms",
        link: "#"
      }
    ]
  },
  {
    id: "analytics-dashboards",
    slug: "analytics-dashboards",
    title: "Analytics & Dashboards",
    summary: "Enterprise analytics fabric delivering real-time dashboards, predictive models, and programme scorecards.",
    purpose: "Comprehensive analytics and visualization platform for healthcare data insights, population health monitoring, and decision support.",
    keyFeatures: [
      "Real-time dashboards",
      "Population health analytics",
      "Disease surveillance",
      "Performance metrics",
      "Custom report builder",
      "Data export capabilities"
    ],
    targetUsers: ["Health administrators", "Public health officials", "Data analysts", "Decision makers"],
    owner: "MoHCC Monitoring & Evaluation",
    contactEmail: "analytics@mohcc.gov.zw",
    modules: [
      "Real-time dashboards",
      "Indicator builder",
      "Predictive models",
      "Data export services"
    ],
    integrationHighlights: [
      "Ingests DHIS2, Impilo EHR, Lab feeds",
      "PowerBI and Metabase connectors",
      "Automated facility scorecards",
      "GIS overlays"
    ],
    deploymentRegions: ["National Command Centre", "Provincial health offices"],
    metrics: {
      facilities: 0,
      dailyUsers: 950,
      records: "3.5B data points"
    },
    deploymentStatus: "live",
    lastUpdated: "2025-01-14",
    links: {
      docs: "/docs",
      support: "/contact",
      releaseNotes: "#"
    },
    updates: [
      {
        date: "2025-01-14",
        title: "New Dashboard: HIV Care Cascade",
        summary: "Comprehensive visualization of HIV care continuum indicators",
        link: "#"
      },
      {
        date: "2024-12-28",
        title: "Predictive Analytics Module",
        summary: "Machine learning models for disease outbreak prediction",
        link: "#"
      },
      {
        date: "2024-12-10",
        title: "Export Enhancements",
        summary: "Support for Excel, PDF, and CSV export formats",
        link: "#"
      }
    ]
  }
];

// Status badge configuration
export const statusConfig = {
  pilot: {
    label: "Pilot",
    color: "bg-yellow-100 text-yellow-800 border-yellow-300",
    icon: "🔬"
  },
  "rolling-out": {
    label: "Rolling Out",
    color: "bg-blue-100 text-blue-800 border-blue-300",
    icon: "🚀"
  },
  live: {
    label: "Live",
    color: "bg-green-100 text-green-800 border-green-300",
    icon: "✅"
  }
};

