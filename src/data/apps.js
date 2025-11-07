// Ecosystem Apps Data Structure
// This will be replaced with CMS integration in the future

export const ecosystemApps = [
  {
    id: "impilo-ehr",
    title: "Impilo EHR",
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
    title: "Telemedicine",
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
    title: "Varapi / Provider Registry",
    purpose: "Centralized registry of healthcare providers, facilities, and organizations for improved coordination and data exchange.",
    keyFeatures: [
      "Provider registration and verification",
      "Facility management",
      "Credentialing and licensing",
      "Provider directory",
      "Integration with health information exchange"
    ],
    targetUsers: ["Health administrators", "Regulatory bodies", "System integrators"],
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
    title: "Ulendo / Lwendo Port Health MIS",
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
    title: "MusheX Payments",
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
    title: "Impilo Fundo",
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
    title: "Analytics & Dashboards",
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

