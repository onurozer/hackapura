function Terminal({ title, children, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-white/15 bg-[#0a0a0a] shadow-[0_0_40px_rgba(220,38,38,0.08)] ${className}`}
    >
      <div className="relative flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <h2 className="pointer-events-none absolute inset-x-0 text-center font-sourceCodePro text-lg font-bold text-gray-300 sm:text-xl">
          {title}
        </h2>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

export default Terminal;
