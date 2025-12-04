import { useState } from "react";
import data from "../data.json";
import Cart from "./Cart";
import { useMemo } from "react";
import Modal from "../components/Modal";

function Home() {
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + (i.quantity || 0), 0),
    [cartItems],
  );

  const addToCart = (product) => {
    setCartItems((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const cartIncrease = (product) => {
    setCartItems((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
      ),
    );
  };

  const cartDecrease = (product) => {
    setCartItems((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (!found) return prev;

      if (found.quantity === 1) {
        // remove item completely
        return prev.filter((p) => p.id !== product.id);
      }

      // decrease quantity
      return prev.map((p) =>
        p.id === product.id ? { ...p, quantity: p.quantity - 1 } : p,
      );
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 0),
    0,
  );

  const handleModel = () => {
    setIsOpen(true);
  };

  const handleOrder = () => {
    setIsOpen(false);
    setCartItems([]);
  };

  const hasItems = cartItems.length > 0;

  return (
    <div className="flex flex-col gap-1 px-10 py-7">
      {/*******************  Product Section ************************/}
      <h1 className="text-2xl font-bold">Desserts</h1>
      <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:items-start sm:justify-normal">
        <div className="mt-7 grid gap-3 sm:w-[60%] sm:grid-cols-3">
          {data.map((product) => {
            // derive per-product state from cartItems
            const cartItem = cartItems.find((i) => i.id === product.id);

            return (
              <div className="flex flex-col gap-5" key={product.id}>
                <div className="relative flex justify-center">
                  <img
                    src={product.image.desktop}
                    alt={product.name}
                    className="rounded-lg sm:rounded"
                  />

                  {cartItem ? (
                    // show controls for this product only
                    <div className="absolute bottom-[-12px] flex items-center gap-2 rounded-2xl bg-red-600 px-4 py-2 text-[12px] sm:px-3 sm:py-1 sm:text-[11px]">
                      <button
                        onClick={() => cartDecrease(product)}
                        className="flex items-center justify-center rounded-full bg-red-700 p-1"
                        aria-label={`Decrease ${product.name}`}
                      >
                        <img
                          src="./assets/images/icon-decrement-quantity.svg"
                          alt="decrement"
                          className="h-4 w-4"
                        />
                      </button>

                      <p className="min-w-[24px] text-center text-white">
                        {cartItem.quantity}
                      </p>

                      <button
                        onClick={() => cartIncrease(product)}
                        className="flex items-center justify-center rounded-full bg-red-700 p-1"
                        aria-label={`Increase ${product.name}`}
                      >
                        <img
                          src="./assets/images/icon-increment-quantity.svg"
                          alt="increment"
                          className="h-4 w-4"
                        />
                      </button>
                    </div>
                  ) : (
                    // add to cart button for this product only
                    <button
                      onClick={() => addToCart(product)}
                      className="absolute bottom-[-12px] flex items-center justify-center gap-1 rounded-2xl border border-red-500 bg-white px-4 py-2 text-[12px] sm:px-3 sm:py-1 sm:text-[11px]"
                    >
                      <img
                        src="./assets/images/icon-add-to-cart.svg"
                        alt="add to cart"
                        className="w-[14px]"
                      />
                      <p>Add to Cart</p>
                    </button>
                  )}
                </div>

                <div>
                  <p className="text-xs">{product.category}</p>
                  <h2 className="text-sm font-semibold">{product.name}</h2>
                  <p className="text-xs font-semibold text-red-600">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/******************* Cart Section ******************************/}
        <Cart
          cartItems={cartItems}
          cartCount={cartCount}
          removeFromCart={removeFromCart}
          subtotal={subtotal}
          hasItems={hasItems}
          handleModel={handleModel}
        />
      </div>
      <Modal
        cartItems={cartItems}
        subtotal={subtotal}
        hasItems={hasItems}
        isOpen={isOpen}
        handleOrder={handleOrder}
      />
    </div>
  );
}

export default Home;
