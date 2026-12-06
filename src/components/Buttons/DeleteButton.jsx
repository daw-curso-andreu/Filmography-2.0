function DeleteButton({ id, deleteFilm }) {
  return (
    <button
      onClick={() => deleteFilm(id)}
      className="absolute top-1 right-2 text-lg text-blue-300 hover:text-red-400"
    >
      X
    </button>
  );
}

export default DeleteButton;
