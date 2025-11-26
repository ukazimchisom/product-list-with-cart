import ConfirmButton from "../components/ConfirmButton";
import RemoveItemButton from "../components/RemoveItemButton";

function Cart({
  cartItems,
  cartCount,
  showRemoveButton,
  removeFromCart,
  setShowRemoveButton,
  setCartCount,
}) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="inline h-[50%] min-h-[200px] min-w-[250px] rounded-md bg-white">
      <h2 className="m-4 font-bold text-red-700">Your cart ({cartCount})</h2>
      {cartItems.length === 0 &&
        ((
          <div className="flex flex-col gap-24">
            <img
              src="/public/assets/images/illustration-empty-cart.svg"
              alt="illustration empty cart"
              className="w-20 self-center"
            />
          </div>
        ),
        setShowRemoveButton(false),
        setCartCount(0))}

      {cartItems.map((item, index) => (
        <div>
          <ul key={index} className="mb-2 flex justify-between">
            <li className="ml-5 mt-2 flex flex-col">
              <span className="text-sm font-medium">{item.name}</span>
              <span className="flex gap-3 text-sm">
                <span className="text-red-500">{item.quantity}X</span>
                <span>@{item.price.toFixed(2)}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </span>
            </li>

            <span onClick={() => removeFromCart(item.id)}>
              <RemoveItemButton />
            </span>
          </ul>
          <hr className="h-[0.5px] bg-slate-100" />
        </div>
      ))}

      {showRemoveButton && (
        <div className="flex flex-col justify-center">
          <span className="m-3 flex justify-between">
            <p className="text-xs">Order Total</p>{" "}
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </span>
          <span className="m-2 flex justify-center gap-1 rounded bg-rose-50 p-1 text-sm font-light">
            <img
              src="/assets/images/icon-carbon-neutral.svg"
              alt="carbon image"
            />
            <p>
              This is a <span className="font-normal">carbon-neutral</span>{" "}
              delivery
            </p>
          </span>
          <ConfirmButton>Confirm Order</ConfirmButton>
        </div>
      )}
    </div>
  );
}

export default Cart;
