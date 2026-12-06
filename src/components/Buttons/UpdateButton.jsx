function UpdateButton({ onEdit }) {
  return (
    <button
      onClick={onEdit}
      className="px-3 py-1 bg-blue-600 border border-blue-400 rounded text-lg text-white hover:bg-blue-500"
    >
      Update
    </button>
  );
}

export default UpdateButton;
