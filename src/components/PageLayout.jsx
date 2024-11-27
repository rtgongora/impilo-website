/* eslint-disable react/prop-types */

const PageLayout = ({ children, title, description, className = '' }) => {
  return (
    <div className={`min-h-screen pt-16 ${className}`}>
      {(title || description) && (
        <div className="bg-gradient-to-br from-green-900 to-green-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {title && <h1 className="text-4xl font-bold mb-4">{title}</h1>}
            {description && <p className="text-xl text-green-50">{description}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
};

export default PageLayout;