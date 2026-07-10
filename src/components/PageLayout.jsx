/* eslint-disable react/prop-types */

// Shared page shell. The header is luminous rather than a heavy dark banner:
// a light ground with a soft emerald backlight and deep-pine text, so every
// sub-page shares the gateway's fresh identity.
const PageLayout = ({ children, title, description, className = '' }) => {
  return (
    <div className={`min-h-screen pt-16 ${className}`}>
      {(title || description) && (
        <div className="relative overflow-hidden">
          <div className="aurora" aria-hidden="true">
            <span className="blob blob-e" />
            <span className="blob blob-t" />
          </div>
          <div className="grain" aria-hidden="true" />
          <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            {title && (
              <h1 className="text-brand-gradient text-4xl md:text-5xl font-extrabold tracking-tight [text-wrap:balance] mb-3">
                {title}
              </h1>
            )}
            {description && (
              <p className="text-lg md:text-xl text-[#47635A] max-w-2xl [text-wrap:pretty]">{description}</p>
            )}
          </div>
        </div>
      )}
      {children}
    </div>
  );
};

export default PageLayout;
