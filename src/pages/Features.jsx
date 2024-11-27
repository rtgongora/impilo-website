import PageLayout from '../components/PageLayout';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Features = () => {
  const features = [
    {
      category: "Patient Care",
      color: "green",
      items: [
        "Client Registration",
        "General Consultation",
        "HIV Testing Services (HTS)",
        "Antiretroviral Therapy (ART)"
      ]
    },
    {
      category: "Maternal Health",
      color: "yellow",
      items: [
        "Antenatal Care (ANC)",
        "Labour and Delivery",
        "Postnatal care (PNC)",
        "Family Planning"
      ]
    },
    {
      category: "Clinical Services",
      color: "red",
      items: [
        "Tuberculosis (TB)",
        "STI Management",
        "Cervical Cancer Screening",
        "Vaccination Services"
      ]
    }
  ];

  // Color configuration for each category
  const colorStyles = {
    green: {
      border: "border-l-4 border-green-500",
      icon: "text-green-600",
      button: "text-green-600 hover:text-green-700"
    },
    yellow: {
      border: "border-l-4 border-yellow-500",
      icon: "text-yellow-600",
      button: "text-yellow-600 hover:text-yellow-700"
    },
    red: {
      border: "border-l-4 border-red-500",
      icon: "text-red-600",
      button: "text-red-600 hover:text-red-700"
    }
  };

  return (
    <PageLayout
      title="Our Features"
      description="Comprehensive healthcare modules designed for Zimbabwe's healthcare system"
    >
      <div className="py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((category, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all ${colorStyles[category.color].border}`}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {category.category}
                </h2>
                <ul className="space-y-4">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <CheckCircle 
                        className={`h-6 w-6 mt-0.5 mr-3 flex-shrink-0 ${colorStyles[category.color].icon}`}
                      />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  className={`mt-8 flex items-center font-semibold ${colorStyles[category.color].button}`}
                >
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Features;