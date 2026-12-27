import { Router } from "express";
import {
  listMovies,
  getMovieById,
  createMovie,
  replaceMovie,
  patchMovie,
  deleteMovie,
} from "../controllers/movies.controller.js";
import { validateMovie } from "../middleware/validate.js";

const router = Router();

router
  .route("/")
  .get(listMovies)
  .post(validateMovie({ partial: false }), createMovie)
  .all((_req, res) => {
    res.set("Allow", "GET, POST");
    res.status(405).json({ error: { status: 405, message: "Method Not Allowed" } });
  });

router
  .route("/:id")
  .get(getMovieById)
  .put(validateMovie({ partial: false }), replaceMovie)
  .patch(validateMovie({ partial: true }), patchMovie)
  .delete(deleteMovie)
  .all((_req, res) => {
    res.set("Allow", "GET, PUT, PATCH, DELETE");
    res.status(405).json({ error: { status: 405, message: "Method Not Allowed" } });
  });

export default router;