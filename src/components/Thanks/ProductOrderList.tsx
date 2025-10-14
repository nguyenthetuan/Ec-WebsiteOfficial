import Image from "next/image";

const ProductOrderList = ({ products }) => {
  return (
    <div className="space-y-4 mb-8">
      {products.map((item) => (
        <div
          key={item.ID}
          className="flex items-center space-x-4 p-4 rounded-lg bg-white/5"
        >
          <Image
            src={item.ImageUrl}
            alt={item.Name_EN}
            width={80}
            height={80}
            className="w-20 h-20 object-cover rounded"
          />

          <div className="flex-1 text-left">
            <p className="font-medium text-white">{item.Name_EN}</p>
            <p className="text-sm text-white/60">
              {item.Quantity} x ${item.UnitPrice.toFixed(2)}
            </p>
          </div>

          <p className="font-bold text-white">${item.TotalPrice.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductOrderList;
