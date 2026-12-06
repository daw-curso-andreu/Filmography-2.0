import Film from "./Film.jsx";

function GridFilms({ films, deleteFilm, setFilmToEdit }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {films.map((film) => (
        <Film
          key={film.id}
          film={film}
          deleteFilm={deleteFilm}
          setFilmToEdit={setFilmToEdit}
        />
      ))}
    </div>
  );
}

export default GridFilms;
