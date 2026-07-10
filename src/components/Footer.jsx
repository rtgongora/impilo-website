import { Link } from 'react-router-dom';
import { links } from '../config/links';

const Footer = () => {
  const footerSections = [
    {
      title: "About Impilo",
      content: [
        "Impilo means health. Impilo means life. Health. Life. Connected.",
        "The front door to Zimbabwe's National Health Operating System — information, training, resources and support, led by the Ministry of Health and Child Care."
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
    <footer className="bg-pine text-white py-16 border-t-2 border-emerald-500/60">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-xl font-bold mb-4 text-emerald-200">{section.title}</h3>
              {section.links ? (
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.path}
                        className="text-emerald-100/70 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-2">
                  {section.content.map((text, contentIndex) => (
                    <p key={contentIndex} className="text-emerald-100/70">
                      {text}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div>
            <h3 className="text-xl font-bold mb-4 text-emerald-200">For staff &amp; providers</h3>
            <p className="text-emerald-100/70 mb-3">
              Care delivery, EHR, telemedicine, learning and workflows happen securely inside Impilo vNext.
            </p>
            <a
              href={links.vnextWork}
              className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-emerald-700 hover:bg-green-50 transition-colors"
            >
              Log in for work
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-emerald-100/70">© 2026 Impilo · Ministry of Health and Child Care, Zimbabwe. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link to="/about" className="text-emerald-100/70 hover:text-white transition-colors">
                About Impilo
              </Link>
              <Link to="/contact" className="text-emerald-100/70 hover:text-white transition-colors">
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
