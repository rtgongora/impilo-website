import { useState } from "react";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import AppCard from "../components/AppCard";
import { ecosystemApps, statusConfig } from "../data/apps";
import { Filter, Search, Grid, List as ListIcon, X } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const Ecosystem = () => {
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  // Filter apps based on status and search
  const filteredApps = ecosystemApps.filter((app) => {
    const matchesStatus = !selectedStatus || app.deploymentStatus === selectedStatus;
    const matchesSearch =
      !searchQuery ||
      app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.keyFeatures.some((feature) =>
        feature.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesStatus && matchesSearch;
  });

  // Count apps by status
  const statusCounts = {
    all: ecosystemApps.length,
    live: ecosystemApps.filter((app) => app.deploymentStatus === "live").length,
    "rolling-out": ecosystemApps.filter(
      (app) => app.deploymentStatus === "rolling-out"
    ).length,
    pilot: ecosystemApps.filter((app) => app.deploymentStatus === "pilot").length,
  };

  const handleStatusFilter = (status) => {
    setSelectedStatus(selectedStatus === status ? null : status);
  };

  const clearFilters = () => {
    setSelectedStatus(null);
    setSearchQuery("");
  };

  return (
    <PageLayout
      title="Ecosystem Hub"
      description="Explore all Impilo ecosystem applications, their status, features, and latest updates"
    >
      <SEO
        title="Impilo Ecosystem - Products & Apps Hub | MoHCC"
        description="Discover all Impilo ecosystem applications including EHR, Telemedicine, Provider Registry, Port Health MIS, Payments, Learning Management, and Analytics. Explore features, deployment status, and latest updates."
        keywords="Impilo apps, healthcare applications, EHR ecosystem, Impilo products, health technology, healthcare software, medical applications, Zimbabwe healthcare"
        canonical="/ecosystem"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Impilo Ecosystem Applications",
          "description": "Comprehensive suite of integrated healthcare applications in the Impilo ecosystem",
          "url": "https://impilo.mohcc.gov.zw/ecosystem",
          "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": ecosystemApps.length,
            "itemListElement": ecosystemApps.slice(0, 5).map((app, index) => ({
              "@type": "SoftwareApplication",
              "position": index + 1,
              "name": app.title,
              "description": app.purpose,
              "applicationCategory": "HealthcareApplication",
              "operatingSystem": "Web, Android, iOS"
            }))
          }
        }}
      />

      <div className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Impilo Ecosystem Applications
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              A comprehensive suite of integrated healthcare applications designed
              to transform healthcare delivery across Zimbabwe. Each application
              is purpose-built and seamlessly integrated with the Impilo platform.
            </p>
            <p className="text-sm text-gray-500">
              {ecosystemApps.length} applications in the ecosystem
            </p>
          </motion.div>

          {/* Search and Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="bg-white rounded-xl shadow-md p-6">
              {/* Search Bar */}
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search applications by name, features, or purpose..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Status Filters */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Filter className="h-4 w-4" />
                  Filter by Status:
                </div>
                <button
                  onClick={() => handleStatusFilter(null)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    !selectedStatus
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  All ({statusCounts.all})
                </button>
                {Object.entries(statusConfig).map(([status, config]) => (
                  <button
                    key={status}
                    onClick={() => handleStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all ${
                      selectedStatus === status
                        ? config.color + " border-current"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <span className="mr-1">{config.icon}</span>
                    {config.label} ({statusCounts[status]})
                  </button>
                ))}
              </div>

              {/* Active Filters Display */}
              {(selectedStatus || searchQuery) && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-gray-600">Active filters:</span>
                  {selectedStatus && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      Status: {statusConfig[selectedStatus].label}
                      <button
                        onClick={() => setSelectedStatus(null)}
                        className="hover:text-green-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  {searchQuery && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      Search: "{searchQuery}"
                      <button
                        onClick={() => setSearchQuery("")}
                        className="hover:text-blue-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-600 hover:text-gray-900 underline"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* View Mode Toggle */}
              <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-600 mr-2">View:</span>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <ListIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-sm text-gray-600">
              Showing {filteredApps.length} of {ecosystemApps.length} applications
            </p>
          </div>

          {/* Apps Grid/List */}
          {filteredApps.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                  : "space-y-6"
              }
            >
              {filteredApps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  onFilter={handleStatusFilter}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white rounded-xl shadow-md"
            >
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No applications found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 bg-gradient-to-br from-green-900 to-green-800 rounded-xl md:rounded-2xl p-8 md:p-12 text-white text-center border-2 md:border-4 border-white shadow-xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              Want to help build or improve these applications?
            </h2>
            <p className="text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              Join our Community of Practice and contribute to the Impilo ecosystem
            </p>
            <Link to="/community#contribute">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-white text-green-600 px-6 md:px-8 py-3 rounded-full hover:bg-green-50 transition-colors duration-300 border-2 border-green-200 font-semibold"
              >
                Join the Community
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Ecosystem;

