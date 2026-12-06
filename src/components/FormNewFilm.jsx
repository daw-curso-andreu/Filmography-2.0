import { useState, useEffect } from "react";
import CreateButton from "./Buttons/CreateButton.jsx";

function FormNewFilm({ addFilm, updateFilm, filmToEdit }) {
  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (filmToEdit) {
      setName(filmToEdit.name);
      setYear(filmToEdit.year);
      setImage(filmToEdit.image);
    }
  }, [filmToEdit]);

  function handleSubmit(event) {
    event.preventDefault();

    if (filmToEdit) {
      updateFilm({
        id: filmToEdit.id,
        name: name,
        year: Number(year),
        image: image,
      });
    } else {
      addFilm({ name: name, year: Number(year), image: image });
    }

    setName("");
    setYear("");
    setImage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto mb-10 p-5 bg-slate-900 border border-slate-600 rounded-lg"
    >
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="text-xs font-bold text-slate-500">NAME</label>
          <input
            type="text"
            placeholder="Film Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="w-full mt-1 px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-500">YEAR</label>
          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(event) => setYear(event.target.value)}
            required
            className="w-full mt-1 px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="text-xs font-bold text-slate-500">FILM POSTER</label>
        <input
          type="text"
          placeholder="Film Poster"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          required
          className="w-full mt-1 px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white"
        />
      </div>

      <div className="mt-5 text-center">
        <CreateButton editing={filmToEdit !== null} />
      </div>
    </form>
  );
}

export default FormNewFilm;
