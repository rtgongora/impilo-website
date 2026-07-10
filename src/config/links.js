// Central configuration for handoffs from the public website into vNext.
//
// The public website (impilo.mohcc.gov.zw) is for visibility, orientation,
// documentation, training materials and support. Any operational or
// service-delivery journey — login, care, EHR, telemedicine, citizen services,
// provider/facility work, learning progress, orders, referrals, transactions —
// happens inside vNext. These are the addresses we hand users off to.
//
// Values can be overridden at build time via Vite env vars
// (VITE_VNEXT_LOGIN_URL, VITE_VNEXT_WORK_URL, VITE_VNEXT_CARE_URL).

export const links = {
  vnextLogin:
    import.meta.env.VITE_VNEXT_LOGIN_URL ||
    "https://impilo.mohcc.gov.zw/auth/login?returnTo=%2F",

  vnextWork:
    import.meta.env.VITE_VNEXT_WORK_URL ||
    "https://impilo.mohcc.gov.zw/auth/login?returnTo=%2F",

  vnextCare:
    import.meta.env.VITE_VNEXT_CARE_URL ||
    "https://impilo.mohcc.gov.zw/auth/login?returnTo=%2Fcitizen",
};
