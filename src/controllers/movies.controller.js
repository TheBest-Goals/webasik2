import {
  listMoviesModel,
  getMovieByIdModel,
  createMovieModel,
  replaceMovieModel,
  patchMovieModel,
  deleteMovieModel,
} from "../models/movies.model.js";

const BASE_PATH = "/api/movies";

export function getApiInfo(_req, res) {
  res.status(200).json({
    fullName: "Yerassyl Sagimgaliyev",
    group: "SE-2533",
    variant: 2,
    resource: "movies",
    basePath: BASE_PATH,
    filterBy: "genre",
    endpoints: [
      "GET /",
      "GET /api/movies",
      "GET /api/movies/:id",
      "POST /api/movies",
      "PUT /api/movies/:id",
      "PATCH /api/movies/:id",
      "DELETE /api/movies/:id",
    ],
  });
}

export async function listMovies(req, res, next) {
  try {
    const genre = typeof req.query.genre === "string" ? req.query.genre : undefined;
    const data = await listMoviesModel(genre);
    res.status(200).json({ count: data.length, data });
  } catch (err) {
    next(err);
  }
}

export async function getMovieById(req, res, next) {
  try {
    const item = await getMovieByIdModel(req.params.id);
    if (!item) {
      return res.status(404).json({ error: { status: 404, message: "Movie not found" } });
    }
    res.status(200).json({ data: item });
  } catch (err) {
    next(err);
  }
}

export async function createMovie(req, res, next) {
  try {
    const movie = await createMovieModel(req.validatedBody);
    res
      .status(201)
      .set("Location", `${BASE_PATH}/${movie.id}`)
      .json({ data: movie });
  } catch (err) {
    next(err);
  }
}

export async function replaceMovie(req, res, next) {
  try {
    const updated = await replaceMovieModel(req.params.id, req.validatedBody);
    if (!updated) {
      return res.status(404).json({ error: { status: 404, message: "Movie not found" } });
    }
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

export async function patchMovie(req, res, next) {
  try {
    const updated = await patchMovieModel(req.params.id, req.validatedBody);
    if (!updated) {
      return res.status(404).json({ error: { status: 404, message: "Movie not found" } });
    }
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

export async function deleteMovie(req, res, next) {
  try {
    const deleted = await deleteMovieModel(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: { status: 404, message: "Movie not found" } });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}