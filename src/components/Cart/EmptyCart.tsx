const EmptyCart = () => {
  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
        <span className="text-4xl">🛒</span>
      </div>
      <h3 className="text-xl font-semibold text-white mb-2 pixel-font">
        Your cart is empty
      </h3>
      <p className="text-white/60">Add some products to get started</p>
    </div>
  );
};

export default EmptyCart;
