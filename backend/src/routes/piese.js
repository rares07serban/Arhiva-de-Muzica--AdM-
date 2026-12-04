import { Router } from "express";
import { parseId, valideazaPiesa } from "../validation.js";

const router = Router();

let piese = [
  {
    id: 1,
    title: "Back From Eternity",
    done: false,
    isFavorite: true,
    genre: "Electronic",
    category: "Uploads",
    user: "Creator demo",
    audioFormat: "MP3"
  },
  {
    id: 2,
    title: "Eleven",
    done: true,
    isFavorite: false,
    genre: "Ambient",
    category: "Playlists",
    user: "Creator demo",
    audioFormat: "WAV"
  },
  {
    id: 3,
    title: "Pet",
    done: false,
    isFavorite: false,
    genre: "Rock",
    category: "Saved Tracks",
    user: "Creator demo",
    audioFormat: "FLAC"
  }
];
let nextId = 4;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = piese.findIndex((p) => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Piesa nu există" });
    return -1;
  }

  return index;
}

router.get("/", (req, res) => {
  res.json(piese);
});

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(piese[index]);
});

router.post("/", (req, res) => {
  const { erori, date } = valideazaPiesa(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const piesa = { id: nextId++, ...date };
  piese.push(piesa);
  res.status(201).json(piesa);
});

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  const { erori, date } = valideazaPiesa(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  piese[index] = { ...piese[index], ...date };
  res.json(piese[index]);
});

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  piese.splice(index, 1);
  res.status(204).end();
});

export default router;
