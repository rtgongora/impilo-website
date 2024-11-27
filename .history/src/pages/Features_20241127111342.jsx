import PageLayout from '../components/PageLayout';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Features = () => {
  const features = [
    {
      category: "Patient Care",
      items: [
        "Client Registration",
        "General Consultation",
        "HIV Testing Services (HTS)",
        "Antiretroviral Therapy (ART)"
      ]
    },
    {
      category: "Maternal Health",
      items: [
        "Antenatal Care (ANC)",
        "Labour and Delivery",
        "Postnatal care (PNC)",
        "Family Planning"
      ]
    },
    {
      category: "Clinical Services",
      items: [
        "Tuberculosis (TB)",
        "STI Management",
        "Cervical Cancer Screening",
        "Vaccination Services"
      ]
    }
  ];

  return (
    <PageLayout
      title="Our Features"
      description="Comprehensive healthcare modules designed for Zimbabwe's healthcare system"
    >
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {category.category}
                </h2>
                <ul className="space-y-4">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-8 flex items-center text-green-600 hover:text-green-700 font-semibold">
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