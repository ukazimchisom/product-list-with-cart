function RemoveItemButton() {
  return (
    <div>
      <button className="mr-3 mt-3 flex h-4 w-4 border-spacing-5 items-center justify-center rounded-full border-2 border-black bg-gray-200">
        <img
          src="/assets/images/icon-remove-item.svg"
          className="h-4 w-3"
          alt="remove icon"
        />
      </button>
    </div>
  );
}

export default RemoveItemButton;
