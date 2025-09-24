export const Logo = () => {
  return (
    <div className="flex gap-x-2 items-center">
      <svg
        viewBox="0 0 16 16"
        className="w-15 h-15 text-pink-500"
        fill="currentColor"
      >
        <path d="M6 4h2v2H6V4zm2 2h2v2H8V6zm-2 2h2v2H6V8zm4-2h2v2h-2V6zm2 2h2v2h-2V8z"></path>
        <path d="M4 8h2v2H4V8zm-2 2h2v2H2v-2z"></path>
      </svg>
      <h1 className="text-2xl font-bold neo-gradient tracking-wider">PAKKU</h1>
    </div>
  );
};
