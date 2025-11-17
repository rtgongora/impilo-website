import { useMemo, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  GitBranch,
  Layers,
  Link2,
  MapPin,
  Users,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import { ecosystemApps, statusConfig } from "../data/apps";

const InfoPill = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 bg-white/70 backdrop-blur rounded-2xl px-4 py-3 border border-gray-100 shadow-sm">
    <div className="p-2 bg-green-50 rounded-xl text-green-700">
      <Icon className="h-4 w-4" />
    </div>
    <div>
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-gray-900">{value}</p>
    </div>
  </div>
);

const SectionCard = ({ title, icon: Icon, children, accent = "from-green-50 via-white to-white" }) => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={`bg-gradient-to-br ${accent} rounded-2xl border border-gray-100 shadow-sm p-6`}
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-xl bg-green-100 text-green-700">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="text-lg md:text-xl font-semibold text-gray-900">{title}</h2>
    </div>
    {children}
  </motion.section>
);

const AppDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const app = useMemo(
    () => ecosystemApps.find((item) => item.slug === slug || item.id === slug),
    [slug]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!app) {
    return (
      <PageLayout>
        <div className="max-w-4xl mx-auto py-24 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Application not found</h1>
          <p className="text-gray-600 mb-6">
            We couldn&apos;t find the application you&apos;re looking for. It may have been moved or renamed.
          </p>
          <button
            onClick={() => navigate("/ecosystem")}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Back to Ecosystem
          </button>
        </div>
      </PageLayout>
    );
  }

  const status = statusConfig[app.deploymentStatus] || statusConfig.pilot;

  return (
    <PageLayout>
      <SEO
        title={`${app.title} - Impilo Ecosystem`}
        description={app.summary || app.purpose}
        canonical={`/ecosystem/${app.slug}`}
        keywords={`${app.title},Impilo ecosystem,MoHCC digital health`}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: app.title,
          applicationCategory: "HealthcareApplication",
          operatingSystem: "Web, Android, iOS",
          offers: { "@type": "Offer", price: "0.00", priceCurrency: "USD" },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5",
            ratingCount: 12,
          },
        }}
      />

      <div className="bg-gradient-to-br from-white via-green-50/30 to-white pt-6 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to previous page
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-green-900 via-green-800 to-emerald-700 p-8 text-white">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="px-4 py-2 rounded-full bg-white/10 border border-white/20 flex items-center gap-2 text-sm font-semibold">
                  <span className="text-lg">{status?.icon}</span>
                  {status?.label || "Pilot"}
                </div>
                <span className="text-sm text-white/80 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Last updated {new Date(app.lastUpdated).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{app.title}</h1>
              <p className="text-lg text-white/90 max-w-3xl">{app.summary || app.purpose}</p>
            </div>

            <div className="p-6 md:p-8 space-y-6 bg-white">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <InfoPill icon={Users} label="Primary Users" value={app.targetUsers?.[0] || "Impilo Teams"} />
                <InfoPill icon={MapPin} label="Deployment Regions" value={app.deploymentRegions?.join(", ") || "Nationwide"} />
                <InfoPill icon={Sparkles} label="Owner" value={app.owner || "MoHCC"} />
                <InfoPill icon={Link2} label="Contact" value={app.contactEmail || "info@mohcc.gov.zw"} />
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                {app.targetUsers?.map((user) => (
                  <span key={user} className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                    {user}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="mt-10 grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <SectionCard title="Key Features" icon={Layers}>
                <ul className="space-y-3">
                  {app.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>

              {app.modules && (
                <SectionCard title="Core Modules" icon={Sparkles}>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {app.modules.map((module) => (
                      <div key={module} className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center gap-3">
                        <ShieldCheck className="h-5 w-5 text-green-600" />
                        <span className="text-sm font-medium text-gray-800">{module}</span>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {app.integrationHighlights && (
                <SectionCard title="Integration Highlights" icon={Link2}>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    {app.integrationHighlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </SectionCard>
              )}
            </div>

            <div className="space-y-6">
              <SectionCard title="Deployment Snapshot" icon={MapPin}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Facilities</span>
                    <span className="font-semibold text-gray-900">{app.metrics?.facilities ?? "N/A"}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Daily Users</span>
                    <span className="font-semibold text-gray-900">{app.metrics?.dailyUsers ?? "N/A"}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Records / Transactions</span>
                    <span className="font-semibold text-gray-900">{app.metrics?.records ?? "N/A"}</span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Official Links" icon={ExternalLink}>
                <div className="space-y-3">
                  {app.links?.docs && (
                    <a
                      href={app.links.docs}
                      className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-100 hover:border-green-200 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">Documentation</p>
                        <p className="text-sm text-gray-500">Architecture, APIs, and onboarding guides</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-green-600" />
                    </a>
                  )}
                  {app.links?.support && (
                    <a
                      href={app.links.support}
                      className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-100 hover:border-green-200 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">Support</p>
                        <p className="text-sm text-gray-500">Contact programme owners and support desk</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-green-600" />
                    </a>
                  )}
                  {app.links?.releaseNotes && (
                    <a
                      href={app.links.releaseNotes}
                      className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-100 hover:border-green-200 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">Release Notes</p>
                        <p className="text-sm text-gray-500">Changelog and deployment cadence</p>
                      </div>
                      <GitBranch className="h-4 w-4 text-green-600" />
                    </a>
                  )}
                </div>
              </SectionCard>
            </div>
          </div>

          {app.updates?.length > 0 && (
            <SectionCard title="What's New" icon={GitBranch} accent="from-white via-blue-50/30 to-white" >
              <div className="space-y-4">
                {app.updates.map((update) => (
                  <div key={`${update.title}-${update.date}`} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{update.title}</p>
                      <p className="text-sm text-gray-600">{update.summary}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {new Date(update.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      {update.link && (
                        <a href={update.link} className="inline-flex items-center text-sm font-semibold text-green-700 hover:text-green-900">
                          View
                          <ExternalLink className="h-4 w-4 ml-1" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-12 text-center bg-gradient-to-r from-green-900 to-green-800 text-white rounded-3xl p-10 shadow-xl border border-white/20"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Want to contribute to {app.title}?
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Join the Impilo Community of Practice to collaborate on features, QA, translations, and deployments for this application.
            </p>
            <Link
              to="/community#contribute"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-700 rounded-full font-semibold hover:bg-green-50 transition-colors"
            >
              Join the Community
            </Link>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default AppDetails;

