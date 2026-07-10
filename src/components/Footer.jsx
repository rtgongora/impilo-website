import { Link } from 'react-router-dom';
import { links } from '../config/links';

const Footer = () => {
  const footerSections = [
    {
      title: "About Impilo",
      content: [
        "Zimbabwe's national digital health ecosystem for care, connection and service delivery.",
        "A public gateway to digital health information, training, resources and support — led by the Ministry of Health and Child Care."
      ]
    },
    {
      title: "Explore",
      links: [
        { name: "Home", path: "/" },
        { name: "About Impilo", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Resources", path: "/resources" },
        { name: "Training & Support", path: "/training" },
        { name: "Get Involved", path: "/get-involved" }
      ]
    },
    {
      title: "Connect",
      content: [
        "Ministry of Health and Child Care",
        "Zimbabwe",
        "pr@mohcc.gov.zw"
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-green-900 to-green-800 text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-xl font-bold mb-4 text-green-100">{section.title}</h3>
              {section.links ? (
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.path}
                        className="text-green-200 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-2">
                  {section.content.map((text, contentIndex) => (
                    <p key={contentIndex} className="text-green-200">
                      {text}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div>
            <h3 className="text-xl font-bold mb-4 text-green-100">For staff &amp; providers</h3>
            <p className="text-green-200 mb-3">
              Care delivery, EHR, telemedicine, learning and workflows happen securely inside Impilo vNext.
            </p>
            <a
              href={links.vnextWork}
              className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-green-800 hover:bg-green-50 transition-colors"
            >
              Log in for work
            </a>
          </div>
        </div>

        <div className="border-t border-green-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-green-200">© 2026 Impilo · Ministry of Health and Child Care, Zimbabwe. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link to="/about" className="text-green-200 hover:text-white transition-colors">
                About Impilo
              </Link>
              <Link to="/contact" className="text-green-200 hover:text-white transition-colors">
                Contact &amp; Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
