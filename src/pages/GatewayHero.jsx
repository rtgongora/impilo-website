import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HeartPulse, LogIn, Info, ArrowRight } from "lucide-react";
import impilo from "../assets/logo/impilo.svg";
import { links } from "../config/links";

// The public gateway's first screen: calm, mobile-first, plain language.
// Three obvious choices. Operational journeys hand off to vNext via external
// anchors; "Learn about Impilo" stays on the public website.
const GatewayHero = () => {
  const choices = [
    {
      kind: "external",
      href: links.vnextCare,
      title: "Get health services",
      description: "Access your health services and citizen tools",
      icon: <HeartPulse className="h-6 w-6" />,
      primary: true,
    },
    {
      kind: "external",
      href: links.vnextWork,
      title: "Log in for work",
      description: "For health workers, providers and facilities",
      icon: <LogIn className="h-6 w-6" />,
    },
    {
      kind: "internal",
      to: "/about",
      title: "Learn about Impilo",
      description: "Understand the ecosystem and how it helps",
      icon: <Info className="h-6 w-6" />,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-yellow-200 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <img src={impilo} alt="Impilo" className="mx-auto mb-6 h-14 md:h-20 drop-shadow-lg" />
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">Impilo</h1>
          <p className="mt-3 text-xl font-semibold text-green-100 md:text-2xl">
            Health. Life. Connected.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-green-50/90 md:text-lg">
            Zimbabwe&apos;s national digital health ecosystem for care, connection and service delivery.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center text-lg font-medium text-white md:text-xl"
        >
          What would you like to do?
        </motion.p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {choices.map((choice, i) => {
            const inner = (
              <>
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${
                    choice.primary ? "bg-green-600 text-white" : "bg-green-100 text-green-700"
                  }`}
                >
                  {choice.icon}
                </span>
                <span className="mt-4 block text-lg font-bold text-gray-900">{choice.title}</span>
                <span className="mt-1 block text-sm text-gray-600">{choice.description}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-green-700">
                  Continue <ArrowRight className="h-4 w-4" />
                </span>
              </>
            );
            const cardClass =
              "group flex h-full flex-col rounded-2xl bg-white p-6 text-left shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/40";
            return (
              <motion.div
                key={choice.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              >
                {choice.kind === "external" ? (
                  <a href={choice.href} className={cardClass}>
                    {inner}
                  </a>
                ) : (
                  <Link to={choice.to} className={cardClass}>
                    {inner}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-green-100/80">
          One address for everything: <span className="font-semibold text-white">impilo.mohcc.gov.zw</span>
        </p>
      </div>
    </section>
  );
};

export default GatewayHero;
