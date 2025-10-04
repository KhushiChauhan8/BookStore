export default function AuthCard({ children }) {
  return (
    <div className="w-[900px] h-[550px] bg-white shadow-2xl rounded-2xl flex overflow-hidden">
      {children}
    </div>
  );
}
