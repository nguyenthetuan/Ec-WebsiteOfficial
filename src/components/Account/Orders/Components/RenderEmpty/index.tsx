export const RenderEmpty = (activeTab) => {
  return (
    <div className="bg-[#0a1448]/60 rounded-xl w-[80%] py-20 px-8 flex flex-col items-center gap-3">
      <div className="text-6xl mb-3">📦</div>
      <h3 className="text-lg font-semibold">No orders found</h3>
      <p className="text-gray-400 text-sm">
        No orders with status "{activeTab}".
      </p>
    </div>
  );
};
