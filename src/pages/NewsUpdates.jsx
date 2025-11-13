import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import { Newspaper, Calendar, ArrowRight, ExternalLink } from "lucide-react";
import copImage from "../assets/images/partners/community/cop.webp";
import entImage from "../assets/images/architecture/ent.webp";
import healthcareImage from "../assets/images/closeup-african-american-doctor-analyzing-sickness-expertise-using-tablet-monitoring-patient-symptoms-clinical-examinati.jpg";
import patientCareImage from "../assets/images/patientcare-circle-3fab79e8083f31aa0654fd42090d348e-ckmr86u5o3xy.jpg";
import techImage from "../assets/images/tech-circle-d7b14e573bd1f9cd415a1b0ad119d83e-ot2uz3vs5k7n.jpg";
import deliveryImage from "../assets/images/dellivery-circle-a73f428d1b1fd7e5491c53424d0fc499-lf3s0xogarnt.png";

const NewsUpdates = () => {
  const newsItems = [
    {
      id: 1,
      date: "2025-01-15",
      title: "Impilo EHR Version 2.3.0 Released",
      summary: "Enhanced reporting capabilities and improved data synchronization across all facilities.",
      category: "Release",
      link: "#",
      image: techImage,
      imageAlt: "Impilo EHR Technology",
    },
    {
      id: 2,
      date: "2024-12-20",
      title: "New Module: Maternal Health Tracking",
      summary: "Comprehensive ANC, delivery, and PNC tracking added to improve maternal health outcomes.",
      category: "Feature",
      link: "#",
      image: deliveryImage,
      imageAlt: "Maternal Health Care",
    },
    {
      id: 3,
      date: "2024-11-10",
      title: "Performance Improvements Deployed",
      summary: "Optimized database queries and reduced load times by 40% across all facilities.",
      category: "Update",
      link: "#",
      image: healthcareImage,
      imageAlt: "Healthcare Technology",
    },
    {
      id: 4,
      date: "2024-10-05",
      title: "Community of Practice Launched",
      summary: "New community platform launched to bring together healthcare innovators and stakeholders.",
      category: "Announcement",
      link: "/community",
      image: copImage,
      imageAlt: "Community of Practice",
    },
    {
      id: 5,
      date: "2024-09-18",
      title: "1,000+ Facilities Now Using Impilo",
      summary: "Milestone reached with over 1,000 health facilities actively using Impilo EHR system.",
      category: "Milestone",
      link: "#",
      image: patientCareImage,
      imageAlt: "Patient Care",
    },
    {
      id: 6,
      date: "2024-08-12",
      title: "Technical Standards Documentation Published",
      summary: "Comprehensive technical standards and interoperability guidelines now available.",
      category: "Documentation",
      link: "/technical",
      image: entImage,
      imageAlt: "Technical Architecture",
    },
  ];

  const categories = ["All", "Release", "Feature", "Update", "Announcement", "Milestone", "Documentation"];

  return (
    <PageLayout
      title="News & Updates"
      description="Stay informed about the latest developments in Impilo EHR"
    >
      <SEO
        title="News & Updates - Impilo EHR | MoHCC"
        description="Stay up to date with the latest news, updates, releases, and announcements about Impilo EHR system."
        keywords="Impilo news, EHR updates, healthcare technology news, Zimbabwe healthcare updates, MoHCC announcements"
        canonical="/news"
      />

      <main className="min-h-screen py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 rounded-full p-4">
                <Newspaper className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              News & Updates
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed about the latest developments, releases, and announcements
              from the Impilo EHR system.
            </p>
          </motion.div>

          {/* News Items Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {newsItems.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 group"
              >
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-green-100 to-green-50">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Newspaper className="h-16 w-16 text-green-300" />
                    </div>
                  )}
                  {/* Category Badge Overlay */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-green-700 text-xs font-semibold rounded-full shadow-sm">
                      {item.category}
                    </span>
                  </div>
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Calendar className="h-4 w-4 mr-1.5" />
                    <time dateTime={item.date}>
                      {new Date(item.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </time>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                  <a
                    href={item.link}
                    className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold text-sm transition-colors group/link"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Subscribe Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 md:mt-20 bg-gradient-to-br from-green-900 to-green-800 rounded-xl p-8 md:p-12 text-white text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto text-green-100">
              Subscribe to our newsletter to receive the latest news and updates
              about Impilo EHR directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </PageLayout>
  );
};

export default NewsUpdates;

