/* eslint-disable react/prop-types */
const Card = ({ children, className = "", hover = true, gradient = false }) => {
  const baseClasses = "rounded-xl shadow-lg p-6";
  const hoverClasses = hover ? "hover:shadow-xl transition-shadow" : "";
  const bgClasses = gradient
    ? "bg-gradient-to-br from-green-900 to-green-800 text-white"
    : "bg-white";

  return (
    <div className={`${baseClasses} ${hoverClasses} ${bgClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
