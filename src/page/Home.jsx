import { useState } from "react";
import data from "../data.json";
import Cart from "./Cart";

function Home() {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [showRemoveButton, setShowRemoveButton] = useState(false);

  const addToCart = (product) => {
    const currentItem = cartItems.find((item) => item.id === product.id);

    if (currentItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    setCartCount((cartCount) => cartCount + 1);
    setShowRemoveButton(true);
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  return (
    <div className="flex flex-col gap-1 px-10 py-7">
      {/*******************  Product Section ************************/}
      <h1 className="text-2xl font-bold">Desserts</h1>
      <div className="flex flex-row gap-5">
        <div className="mt-7 grid gap-3 sm:w-[60%] sm:grid-cols-3">
          {data.map((product) => (
            <div className="flex flex-col gap-5">
              <div className="relative flex justify-center">
                <img
                  src={product.image.desktop}
                  alt="dessert images"
                  className="rounded-lg sm:rounded"
                />
                <button className="absolute bottom-[-12px] flex justify-center gap-1 rounded-2xl border border-red-500 bg-white px-4 py-2 text-[12px] sm:px-3 sm:py-1 sm:text-[11px]">
                  <img
                    src="./assets/images/icon-add-to-cart.svg"
                    alt="add to cart image"
                    className="w-[14px]"
                  />
                  <p onClick={() => addToCart(product)}>Add to Cart</p>
                </button>
              </div>

              <div>
                <p className="text-xs">{product.category}</p>
                <h2 className="text-sm font-semibold">{product.name}</h2>
                <p className="text-xs font-semibold text-red-600">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/******************* Cart Section ******************************/}
        <Cart
          cartItems={cartItems}
          cartCount={cartCount}
          showRemoveButton={showRemoveButton}
          removeFromCart={removeFromCart}
          setShowRemoveButton={setShowRemoveButton}
          setCartCount={setCartCount}
        />
      </div>
    </div>
  );
}

export default Home;
