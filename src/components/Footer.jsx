import { Link } from 'react-router-dom';
import { ecosystemApps } from '../data/apps';

const Footer = () => {
  const footerSections = [
    {
      title: "About Impilo Ecosystem",
      content: [
        "A comprehensive ecosystem of integrated healthcare applications designed to transform healthcare delivery across Zimbabwe.",
        "Empowering healthcare delivery through technology."
      ]
    },
    {
      title: "Quick Links",
      links: [
        { name: "Home", path: "/" },
        { name: "Ecosystem", path: "/ecosystem" },
        { name: "Features", path: "/features" },
        { name: "About", path: "/about" },
        { name: "Community", path: "/community" },
        { name: "Solutions", path: "/solutions" },
        { name: "Contact", path: "/contact" }
      ]
    },
    {
      title: "Ecosystem Applications",
      links: ecosystemApps.map(app => ({
        name: app.title,
        path: `/ecosystem#${app.id}`
      }))
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", path: "/docs" },
        { name: "Technical Standards", path: "/technical" },
        { name: "E-Learning", path: "/learning" }
      ]
    },
    {
      title: "Connect",
      content: [
        "Ministry of Health and Child Care",
        "Kaguvi Building, 4th Floor",
        "Central Avenue, Harare, Zimbabwe",
        "pr@mohcc.gov.zw",
        "+263 4 798555"
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-green-900 to-green-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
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
        </div>
        
        <div className="border-t border-green-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-green-200">© 2024 Impilo. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;