import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const DATA_PATH = path.resolve("data/movies.json");
const ALLOWED_FIELDS = ["title", "genre", "year", "rating"];

export async function readAllMovies() {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

export async function writeAllMovies(movies) {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(movies, null, 2) + "\n", "utf8");
}

export function validateMoviePayload(payload, { partial = false } = {}) {
  const errors = [];
  const clean = {};

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { valid: false, errors: ["Request body must be a JSON object"] };
  }

  if (partial) {
    const hasAnyField = ALLOWED_FIELDS.some((k) => Object.hasOwn(payload, k));
    if (!hasAnyField) {
      errors.push("At least one field (title, genre, year, rating) is required");
    }
  }

  const checkTitle = !partial || Object.hasOwn(payload, "title");
  if (checkTitle) {
    if (typeof payload.title !== "string" || payload.title.trim().length === 0) {
      errors.push("title is required and must be a non-empty string");
    } else {
      clean.title = payload.title.trim();
    }
  }

  const checkGenre = !partial || Object.hasOwn(payload, "genre");
  if (checkGenre) {
    if (typeof payload.genre !== "string" || payload.genre.trim().length === 0) {
      errors.push("genre is required and must be a non-empty string");
    } else {
      clean.genre = payload.genre.trim();
    }
  }

  const checkYear = !partial || Object.hasOwn(payload, "year");
  if (checkYear) {
    const maxYear = new Date().getFullYear() + 1;
    if (!Number.isInteger(payload.year) || payload.year < 1888 || payload.year > maxYear) {
      errors.push(`year must be an integer between 1888 and ${maxYear}`);
    } else {
      clean.year = payload.year;
    }
  }

  const checkRating = !partial || Object.hasOwn(payload, "rating");
  if (checkRating) {
    if (typeof payload.rating !== "number" || Number.isNaN(payload.rating) || payload.rating < 0 || payload.rating > 10) {
      errors.push("rating must be a number between 0 and 10");
    } else {
      clean.rating = payload.rating;
    }
  }

  return { valid: errors.length === 0, errors, clean };
}

export async function listMoviesModel(genre) {
  const records = await readAllMovies();
  if (!genre) return records;
  const target = String(genre).toLowerCase();
  return records.filter((r) => String(r.genre).toLowerCase() === target);
}

export async function getMovieByIdModel(id) {
  const records = await readAllMovies();
  return records.find((r) => r.id === id) ?? null;
}

export async function createMovieModel(cleanData) {
  const records = await readAllMovies();
  const now = new Date().toISOString();
  const movie = { id: crypto.randomUUID(), ...cleanData, createdAt: now, updatedAt: now };
  records.push(movie);
  await writeAllMovies(records);
  return movie;
}

export async function replaceMovieModel(id, cleanData) {
  const records = await readAllMovies();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const updated = {
    id: records[idx].id,
    ...cleanData,
    createdAt: records[idx].createdAt,
    updatedAt: new Date().toISOString(),
  };
  records[idx] = updated;
  await writeAllMovies(records);
  return updated;
}

export async function patchMovieModel(id, cleanData) {
  const records = await readAllMovies();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const updated = {
    ...records[idx],
    ...cleanData,
    id: records[idx].id,
    createdAt: records[idx].createdAt,
    updatedAt: new Date().toISOString(),
  };
  records[idx] = updated;
  await writeAllMovies(records);
  return updated;
}

export async function deleteMovieModel(id) {
  const records = await readAllMovies();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return false;

  records.splice(idx, 1);
  await writeAllMovies(records);
  return true;
}