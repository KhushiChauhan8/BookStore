export default function Input({ className = '', ...props }) {
  return (
    <input
      {...props}
      className={
        `w-full border border-gray-300 rounded-xl py-3 px-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary ${className}`
      }
    />
  );
}
