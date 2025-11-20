import Image from "next/image";

const ProductOrderList = ({ products }) => {
  console.log(products);
  return (
    <div className="space-y-4 mb-8">
      {products.map((item) => (
        <div
          key={item.ID}
          className="flex items-center space-x-4 p-4 rounded-lg bg-white/5"
        >
          <Image
            src={item.ProductImage}
            alt={item.ProductName}
            width={150}
            height={150}
            className="w-30 h-30 object-cover rounded"
          />

          <div className="flex-1 text-left">
            <p className="font-medium text-white">{item.ProductName}</p>
            <p className="text-sm text-white/60">
              {item.Quantity} x ${item.UnitPrice.toLocaleString()}
            </p>
          </div>

          <p className="font-bold text-white">
            ${item.TotalPrice.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductOrderList;
