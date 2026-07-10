import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HeartPulse, LogIn, Info, ArrowRight } from "lucide-react";
import impiloLogo from "../assets/logo/impilo.svg";
import { links } from "../config/links";

// The public gateway's first screen: luminous, glossy, rounded-minimalist.
// A soft emerald/teal aurora provides the backlighting on a light ground; three
// glass tiles present the only decisions that matter. Operational choices hand
// off to vNext via external anchors; "Learn about Impilo" stays on the website.
const GatewayHero = () => {
  const choices = [
    {
      kind: "external",
      href: links.vnextCare,
      title: "Get health services",
      description: "Access your health services and citizen tools.",
      icon: <HeartPulse className="h-6 w-6" />,
      primary: true,
    },
    {
      kind: "external",
      href: links.vnextWork,
      title: "Log in for work",
      description: "For health workers, providers and facilities.",
      icon: <LogIn className="h-6 w-6" />,
    },
    {
      kind: "internal",
      to: "/about",
      title: "Learn about Impilo",
      description: "Understand the ecosystem and how it helps.",
      icon: <Info className="h-6 w-6" />,
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* backlighting */}
      <div className="aurora" aria-hidden="true">
        <span className="blob blob-e" />
        <span className="blob blob-t" />
        <span className="blob blob-a" />
      </div>
      <div className="grain" aria-hidden="true" />

      <div className="relative z-[2] mx-auto max-w-6xl px-6 pt-28 pb-16 text-center md:pt-36">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-strong inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-emerald-700 shadow-soft"
        >
          <span className="h-[7px] w-[7px] rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
          Zimbabwe&apos;s National Health Operating System
        </motion.span>

        {/* The official Impilo wordmark IS the hero. Screen readers still get an h1. */}
        <h1 className="sr-only">Impilo</h1>
        <motion.img
          src={impiloLogo}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mx-auto mt-8 w-[min(78vw,460px)] drop-shadow-[0_10px_30px_rgba(6,95,70,0.18)]"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-3 text-[clamp(20px,3.4vw,30px)] font-semibold tracking-tight text-pine-700"
        >
          Health. Life. <span className="font-bold text-aqua">Connected.</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-4 max-w-[60ch] text-[clamp(15px,2vw,18px)] leading-relaxed text-[#47635A] [text-wrap:pretty]"
        >
          Impilo means health. Impilo means life. This is its front door — one trusted place for
          care, connection and service delivery, for the public, for health workers, and for the
          institutions that serve them.
        </motion.p>

        <p className="mt-10 mb-4 text-[15px] font-bold tracking-tight text-pine">
          What would you like to do?
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {choices.map((choice, i) => {
            const inner = (
              <>
                <span
                  className={`relative grid h-13 w-13 place-items-center rounded-2xl ${
                    choice.primary
                      ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-[0_10px_22px_-8px_rgba(6,95,70,.65)] ring-0"
                      : "border border-emerald-500/20 bg-gradient-to-br from-emerald-500/15 to-aqua/10 text-emerald-700"
                  }`}
                  style={{ height: 52, width: 52 }}
                >
                  {choice.icon}
                </span>
                <h3 className="relative mt-4 text-[20px] font-bold tracking-tight text-pine">{choice.title}</h3>
                <p className="relative mt-1 text-[14.5px] leading-relaxed text-[#47635A]">{choice.description}</p>
                <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                  Continue <ArrowRight className="go-arrow h-4 w-4" />
                </span>
              </>
            );
            const cls =
              "gw-tile flex h-full flex-col rounded-4xl p-6 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30";
            return (
              <motion.div
                key={choice.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.1 }}
              >
                {choice.kind === "external" ? (
                  <a href={choice.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link to={choice.to} className={cls}>
                    {inner}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="mt-9 text-sm text-[#47635A]">
          One address for everything: <span className="font-bold text-pine">impilo.mohcc.gov.zw</span>
        </p>
        <p className="mt-2 text-[12.5px] uppercase tracking-[0.04em] text-[#7C948B]">
          Care · Telemedicine · Records · Learning · Public health · Citizen services
        </p>
      </div>
    </section>
  );
};

export default GatewayHero;
