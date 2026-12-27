export function errorHandler(err, req, res, _next) {
  const requestId = req.id;

  if (err?.type === "entity.parse.failed" || (err instanceof SyntaxError && err.status === 400)) {
    return res.status(400).json({
      error: {
        status: 400,
        message: "Invalid JSON in request body",
      },
    });
  }

  console.error(`[${requestId || "no-id"}]`, err);
  res.status(500).json({
    error: {
      status: 500,
      message: "Internal server error",
      requestId,
    },
  });
}