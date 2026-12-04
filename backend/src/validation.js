export const GENURI = ["Electronic", "Hip-Hop", "Rock", "Jazz", "Ambient"];
export const FORMATE = ["MP3", "WAV", "FLAC"];
const TITLU_MAX = 100;

export function valideazaPiesa(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      erori.push("title este obligatoriu");
    } else if (body.title.trim().length > TITLU_MAX) {
      erori.push(`title are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.title = body.title.trim();
    }
  }

  if (!partial || body.genre !== undefined) {
    const g = body.genre ?? "Electronic";
    if (!GENURI.includes(g)) {
      erori.push(`genre trebuie să fie unul din: ${GENURI.join(", ")}`);
    } else {
      date.genre = g;
    }
  }

  if (!partial || body.audioFormat !== undefined) {
    const fmt = body.audioFormat ?? "MP3";
    if (!FORMATE.includes(fmt)) {
      erori.push(`audioFormat trebuie să fie unul din: ${FORMATE.join(", ")}`);
    } else {
      date.audioFormat = fmt;
    }
  }

  if (body.done !== undefined) {
    if (typeof body.done !== "boolean") {
      erori.push("done trebuie să fie true sau false");
    } else {
      date.done = body.done;
    }
  } else if (!partial) {
    date.done = false;
  }

  if (body.isFavorite !== undefined) {
    if (typeof body.isFavorite !== "boolean") {
      erori.push("isFavorite trebuie să fie true sau false");
    } else {
      date.isFavorite = body.isFavorite;
    }
  } else if (!partial) {
    date.isFavorite = false;
  }

  if (body.category !== undefined) {
    if (typeof body.category !== "string" || body.category.trim() === "") {
      erori.push("category trebuie să fie un text nevid");
    } else {
      date.category = body.category.trim();
    }
  } else if (!partial) {
    date.category = "Uploads";
  }

  if (body.user !== undefined) {
    if (typeof body.user !== "string" || body.user.trim() === "") {
      erori.push("user trebuie să fie un text nevid");
    } else {
      date.user = body.user.trim();
    }
  } else if (!partial) {
    date.user = "Creator demo";
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
