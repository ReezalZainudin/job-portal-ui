export const Tooltip = ({ title, content, children }) => {
  return (
    <span className="group relative inline-block">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-64 max-w-[80vw] -translate-x-1/2 rounded-xl border border-gray-700/50 bg-gray-900/95 p-4 text-left shadow-xl backdrop-blur invisible opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        {title && (
          <span className="mb-1 block text-sm font-bold bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
            {title}
          </span>
        )}
        <span className="block text-sm leading-relaxed text-gray-300">
          {content}
        </span>
        <span className="absolute left-1/2 top-full -mt-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-gray-700/50 bg-gray-900"></span>
      </span>
    </span>
  );
};
