import React from "react";
import ConfirmButton from "../components/ConfirmButton";
import RemoveItemButton from "../components/RemoveItemButton";

function Cart({
  cartItems = [],
  cartCount = 0,
  removeFromCart,
  subtotal,
  hasItems,
  handleModel,
}) {
  return (
    <div className="inline h-[50%] min-h-[200px] min-w-[350px] rounded-md bg-white sm:min-w-[250px]">
      <h2 className="m-4 font-bold text-red-700">Your cart ({cartCount})</h2>
      {/*********************  Empty state ************************************/}
      {!hasItems && (
        <div className="flex flex-col items-center gap-6 py-8">
          <img
            src="/assets/images/illustration-empty-cart.svg"
            alt="Empty cart illustration"
            className="w-24"
          />
          <p className="text-sm text-gray-500">Your cart is empty</p>
        </div>
      )}
      {/********************************  Items ******************************************/}
      {hasItems &&
        cartItems.map((item) => (
          <div key={item.id} className="px-3">
            <ul className="mb-2 flex items-start justify-between">
              <li className="ml-2 mt-2 flex flex-col">
                <span className="text-sm font-medium">{item.name}</span>
                <span className="flex gap-3 text-sm">
                  <span className="text-red-500">{item.quantity}X</span>
                  <span>@{item.price.toFixed(2)}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </span>
              </li>

              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.name}`}
                className="ml-2"
              >
                <RemoveItemButton />
              </button>
            </ul>

            <hr className="h-[0.5px] bg-slate-100" />
          </div>
        ))}

      {/*****************************  Order summary / Confirm *******************************/}
      {hasItems && (
        <div className="mt-3 flex flex-col justify-center px-3 pb-4">
          <div className="m-3 flex justify-between">
            <p className="text-xs">Order Total</p>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>

          <div className="m-2 flex items-center gap-2 rounded bg-rose-50 p-2 text-sm font-light">
            <img
              src="/assets/images/icon-carbon-neutral.svg"
              alt="carbon neutral"
            />
            <p className="text-xs">
              This is a <span className="font-normal">carbon-neutral</span>{" "}
              delivery
            </p>
          </div>
          <div onClick={() => handleModel()}>
            <ConfirmButton>Confirm Order</ConfirmButton>
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(Cart);
