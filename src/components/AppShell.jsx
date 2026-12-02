export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[#F9F9FB] text-[#18181B]">
      <div className="mx-auto w-full max-w-[680px] px-4 pb-32 pt-6 sm:px-6 md:pb-16 md:pt-16">
        {children}
      </div>
    </div>
  );
}