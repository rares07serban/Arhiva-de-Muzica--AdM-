import { useState } from "react";
import { FORMATE, GENURI } from "../constants.js";
import styles from "./PiesaForm.module.css";

const TITLU_MAX = 100;
const GOL = {
  title: "",
  genre: "Electronic",
  audioFormat: "MP3",
  categorie_id: null,
  done: false
};

export default function PiesaForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă",
  resetDupaSalvare = true,
  arataStatus = false
}) {
  const [title, setTitle] = useState(initial.title ?? "");
  const [genre, setGenre] = useState(initial.genre ?? "Electronic");
  const [audioFormat, setAudioFormat] = useState(initial.audioFormat ?? "MP3");
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [done, setDone] = useState(Boolean(initial.done));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = title.trim();
    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await onSubmit({
        title: title.trim(),
        genre,
        audioFormat,
        categorie_id: categorieId,
        done
      });
      if (resetDupaSalvare) {
        setTitle(GOL.title);
        setGenre(GOL.genre);
        setAudioFormat(GOL.audioFormat);
        setCategorieId(GOL.categorie_id);
        setDone(GOL.done);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Titlu
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Back From Eternity"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Gen muzical
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          data-testid="form-genre"
        >
          {GENURI.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>

      <label>
        Format audio
        <select
          value={audioFormat}
          onChange={(e) => setAudioFormat(e.target.value)}
          data-testid="form-audioFormat"
        >
          {FORMATE.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={done}
            onChange={(e) => setDone(e.target.checked)}
            data-testid="form-done"
          />
          Finalizată
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}
