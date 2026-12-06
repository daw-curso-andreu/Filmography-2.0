import { useState, useEffect } from "react";
import FormNewFilm from "./components/FormNewFilm.jsx";
import GridFilms from "./components/GridFilms.jsx";

const API_URL = "http://localhost:3000/films";

function App() {
  const [films, setFilms] = useState([]);
  const [filmToEdit, setFilmToEdit] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setFilms(data));
  }, []);

  async function addFilm(newFilm) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFilm),
    });
    const created = await res.json();
    setFilms([...films, created]);
  }

  async function deleteFilm(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const newFilms = films.filter((film) => film.id !== id);
    setFilms(newFilms);
  }

  async function updateFilm(updatedFilm) {
    const res = await fetch(`${API_URL}/${updatedFilm.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFilm),
    });
    const saved = await res.json();
    const newFilms = films.map((film) => (film.id === saved.id ? saved : film));
    setFilms(newFilms);
    setFilmToEdit(null);
  }

  return (
    <div className="min-h-screen bg-black p-10">
      <h1 className="text-4xl font-bold text-center text-gray-500 mb-8">
        Filmography
      </h1>

      <FormNewFilm
        addFilm={addFilm}
        updateFilm={updateFilm}
        filmToEdit={filmToEdit}
      />

      <GridFilms
        films={films}
        deleteFilm={deleteFilm}
        setFilmToEdit={setFilmToEdit}
      />
    </div>
  );
}

export default App;
