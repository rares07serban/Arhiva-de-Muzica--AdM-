import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaPiesa } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id (din token),
// niciodată după un identificator trimis de client.

function mapPiesa(row) {
  return {
    ...row,
    done: Boolean(row.done),
    isFavorite: Boolean(row.isFavorite)
  };
}

async function getPiesa(id, userId) {
  const [rows] = await pool.query(
    "SELECT p.id, p.title, p.done, p.isFavorite, p.genre, p.audioFormat, p.categorie_id, c.nume AS categorie_nume, p.created_at FROM piese p LEFT JOIN categorii c ON c.id = p.categorie_id WHERE p.id = ? AND p.user_id = ?",
    [id, userId]
  );
  return rows.length ? mapPiesa(rows[0]) : null;
}

async function loadPiesa(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const piesa = await getPiesa(id, req.user.id);
  if (!piesa) {
    res.status(404).json({ error: "Piesa nu există" });
    return null;
  }
  return piesa;
}

// GET /piese
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT p.id, p.title, p.done, p.isFavorite, p.genre, p.audioFormat, p.categorie_id, c.nume AS categorie_nume, p.created_at FROM piese p LEFT JOIN categorii c ON c.id = p.categorie_id WHERE p.user_id = ? ORDER BY p.done ASC, p.created_at DESC, p.id DESC",
    [req.user.id]
  );
  res.json(rows.map(mapPiesa));
});

// GET /piese/:id
router.get("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (piesa) res.json(piesa);
});

// POST /piese
router.post("/", async (req, res) => {
  const { erori, date } = valideazaPiesa(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    "INSERT INTO piese (user_id, categorie_id, title, done, isFavorite, genre, audioFormat) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [
      req.user.id,
      date.categorie_id,
      date.title,
      date.done,
      date.isFavorite,
      date.genre,
      date.audioFormat
    ]
  );

  res.status(201).json(await getPiesa(result.insertId, req.user.id));
});

// PATCH /piese/:id
router.patch("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (!piesa) return;

  const { erori, date } = valideazaPiesa(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  if (Object.keys(date).length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  await pool.query(
    "UPDATE piese SET title = ?, genre = ?, audioFormat = ?, categorie_id = ?, done = ?, isFavorite = ? WHERE id = ? AND user_id = ?",
    [
      date.title ?? piesa.title,
      date.genre ?? piesa.genre,
      date.audioFormat ?? piesa.audioFormat,
      date.categorie_id !== undefined ? date.categorie_id : piesa.categorie_id,
      date.done ?? piesa.done,
      date.isFavorite ?? piesa.isFavorite,
      piesa.id,
      req.user.id
    ]
  );

  res.json(await getPiesa(piesa.id, req.user.id));
});

// DELETE /piese/:id
router.delete("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (!piesa) return;

  await pool.query("DELETE FROM piese WHERE id = ? AND user_id = ?", [
    piesa.id,
    req.user.id
  ]);
  res.status(204).end();
});

export default router;