import { validateMoviePayload } from "../models/movies.model.js";

export function validateMovie({ partial = false } = {}) {
  return (req, res, next) => {
    const check = validateMoviePayload(req.body, { partial });
    if (!check.valid) {
      return res.status(400).json({
        error: {
          status: 400,
          message: "Validation failed",
          details: check.errors,
        },
      });
    }
    req.validatedBody = check.clean;
    next();
  };
}