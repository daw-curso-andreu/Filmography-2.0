import DeleteButton from "./Buttons/DeleteButton.jsx";
import UpdateButton from "./Buttons/UpdateButton.jsx";

function Film({ film, deleteFilm, setFilmToEdit }) {
  return (
    <div className="relative w-44 p-4 pt-6 bg-indigo-950 border border-blue-700 rounded-lg text-center shadow-lg shadow-blue-900">
      <DeleteButton id={film.id} deleteFilm={deleteFilm} />

      <img
        src={film.image}
        alt={film.name}
        className="w-32 h-48 mx-auto object-cover border-2 border-blue-600 rounded"
      />

      <div>
        <p className="mt-3 text-lg text-blue-300">{film.name}</p>
        <p className="mb-2 text-lg text-blue-300">{film.year}</p>
      </div>

      <UpdateButton onEdit={() => setFilmToEdit(film)} />
    </div>
  );
}

export default Film;
