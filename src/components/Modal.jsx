import Cart from "../page/Cart";
import CartContent from "./CartContent";
import ConfirmButton from "./ConfirmButton";

function Modal({ cartItems = [], subtotal, hasItems, isOpen, handleOrder }) {
  if (!isOpen) {
    return null; // Don't render if not open
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-70 rounded-md bg-white px-2 pb-4 pt-4">
        <img
          src="/assets/images/icon-order-confirmed.svg"
          alt="order confirmed icon"
          className="mb-1 w-10 pl-5"
        />
        <h2 className="pl-5 text-xl font-bold">Order Confirmed</h2>
        <p className="mb-3 pl-5 text-[0.5rem]">We hope you enjoy your food!</p>

        {hasItems &&
          cartItems.map((item) => (
            <div key={item.id} className="mx-2 bg-red-50">
              <ul className="flex items-start justify-between">
                <li className="mb-2 ml-2 mt-2 flex gap-2 p-2">
                  <span>
                    <img
                      src={item.image.desktop}
                      alt=""
                      className="w-10 rounded-sm"
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-medium">{item.name}</span>
                    <span className="flex gap-3 text-sm">
                      <span className="text-red-500">{item.quantity}X</span>
                      <span className="mr-32">@{item.price.toFixed(2)}</span>
                      <span className="text-xs">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </span>
                  </span>
                </li>
              </ul>

              <hr className="h-[0.5px] bg-slate-100" />
            </div>
          ))}
        {hasItems && (
          <div className="mt-3 flex flex-col justify-center px-3 pb-4">
            <div className="m-3 flex justify-between">
              <p className="text-xs">Order Total</p>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
          </div>
        )}
        <div onClick={() => handleOrder()}>
          <ConfirmButton>Start New Order</ConfirmButton>
        </div>
      </div>
    </div>
  );
}

export default Modal;
