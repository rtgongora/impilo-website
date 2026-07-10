import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Users,
  Handshake,
  Code2,
  GraduationCap,
  Building2,
  HeartHandshake,
  Ruler,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

// "Get Involved" is the broad public participation home. The Community of
// Practice is one way to take part, alongside partnership, implementation,
// technical contribution, training, standards collaboration and feedback.
const GetInvolved = () => {
  const audiences = [
    "Health workers",
    "Implementers",
    "Partners",
    "Developers",
    "Institutions",
    "Donors",
    "Training teams",
    "Contributors",
    "Standards collaborators",
    "Feedback providers",
  ];

  const ways = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community of Practice",
      description:
        "Join a growing network of health workers, implementers and technologists sharing practice, learning and support across Zimbabwe.",
      cta: { label: "Join the Community of Practice", to: "/community" },
    },
    {
      icon: <Handshake className="h-6 w-6" />,
      title: "Partnership",
      description:
        "Government, development and implementing partners working with MoHCC to strengthen the National Health Operating System.",
      cta: { label: "Talk to us", to: "/contact" },
    },
    {
      icon: <Building2 className="h-6 w-6" />,
      title: "Implementation support",
      description:
        "Institutions and facilities adopting Impilo, and teams supporting rollout, onboarding and change management.",
      cta: { label: "Get implementation support", to: "/contact" },
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Technical contribution",
      description:
        "Developers and technical teams building on open standards and interoperable services in the Impilo ecosystem.",
      cta: { label: "See technical standards", to: "/technical" },
    },
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Training participation",
      description:
        "Trainers, mentors and learners taking part in orientation, capacity building and continuing professional development.",
      cta: { label: "Training & Support", to: "/training" },
    },
    {
      icon: <Ruler className="h-6 w-6" />,
      title: "Standards collaboration",
      description:
        "Contribute to interoperability standards, terminology and the national data dictionary that keep the ecosystem connected.",
      cta: { label: "Interoperability standards", to: "/technical" },
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Feedback",
      description:
        "Share what is working and what could be better. Your feedback helps shape a system that serves everyone.",
      cta: { label: "Send feedback", to: "/contact" },
    },
    {
      icon: <HeartHandshake className="h-6 w-6" />,
      title: "Donors & funders",
      description:
        "Support Zimbabwe's National Health Operating System and help sustain equitable, connected care.",
      cta: { label: "Explore partnership", to: "/contact" },
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Get Involved — Impilo</title>
        <meta
          name="description"
          content="Take part in Zimbabwe's National Health Operating System — through the Community of Practice, partnership, implementation, technical contribution, training, standards collaboration and feedback."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="aurora" aria-hidden="true">
          <span className="blob blob-e" />
          <span className="blob blob-t" />
          <span className="blob blob-a" />
        </div>
        <div className="grain" aria-hidden="true" />
        <div className="relative z-[2] mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-brand-gradient text-4xl font-extrabold tracking-tight md:text-5xl [text-wrap:balance]">
            Get Involved
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#47635A] [text-wrap:pretty]">
            Impilo is built with — not just for — Zimbabwe&apos;s health community. There are many
            ways to take part, whoever you are.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {audiences.map((a) => (
              <span
                key={a}
                className="glass-strong rounded-full px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-soft"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to participate */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Ways to participate</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              The Community of Practice is one way in — here are the others.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ways.map((way) => (
              <div
                key={way.title}
                className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
                  {way.icon}
                </span>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{way.title}</h3>
                <p className="mt-2 flex-grow text-sm text-gray-600">{way.description}</p>
                <Link
                  to={way.cta.to}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
                >
                  {way.cta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-50 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">Not sure where to start?</h2>
          <p className="mt-3 text-gray-600">
            Tell us a little about you and how you&apos;d like to participate, and the team will point
            you to the right place.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-green-700 hover:scale-105"
          >
            Contact the team <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
