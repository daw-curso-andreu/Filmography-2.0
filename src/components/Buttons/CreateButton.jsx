function CreateButton({ editing }) {
  return (
    <button
      type="submit"
      className="px-4 py-1.5 bg-blue-900 border border-blue-700 rounded text-white hover:bg-blue-800"
    >
      {editing ? "Guardar" : "Crear"}
    </button>
  );
}

export default CreateButton;
