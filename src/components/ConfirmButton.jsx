function ConfirmButton({ children }) {
  return (
    <div className="flex justify-center">
      <button className="mb-4 mt-2 rounded-2xl bg-red-800 px-10 py-1 align-middle text-sm text-white">
        {children}
      </button>
    </div>
  );
}

export default ConfirmButton;
