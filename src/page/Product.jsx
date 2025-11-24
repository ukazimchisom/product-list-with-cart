import data from "../data.json";

function Product() {
  return (
    <div className="flex flex-col gap-4 px-10 py-7">
      <h1 className="text-2xl font-bold">Desserts</h1>

      <div className="grid gap-3 sm:w-[50%] sm:grid-cols-3">
        {data.map((items) => (
          <div className="flex flex-col gap-5">
            <div className="relative flex justify-center">
              <img
                src={items.image.desktop}
                alt="dessert images"
                className="rounded-lg sm:rounded"
              />
              <button className="absolute bottom-[-12px] flex justify-center gap-1 rounded-2xl border border-red-500 bg-white px-4 py-2 text-[12px] sm:px-3 sm:py-1 sm:text-[11px]">
                <img
                  src="./assets/images/icon-add-to-cart.svg"
                  alt="add to cart image"
                  className="w-[14px]"
                />
                <p>Add to Cart</p>
              </button>
            </div>

            <div>
              <p className="text-xs">{items.category}</p>
              <h2 className="text-sm font-semibold">{items.name}</h2>
              <p className="text-xs font-semibold text-red-600">
                ${items.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
