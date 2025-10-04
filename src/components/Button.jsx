export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = "px-6 py-3 rounded-full font-semibold shadow-sm";
  const styles = variant === 'primary'
    ? "bg-primary text-white"
    : "bg-gray-200 text-gray-700";
  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
