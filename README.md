# Assignment 2 — Movies REST API (Express 5)

- **Full Name:** Yerassyl Sagimgaliyev
- **Group:** SE-2533
- **Variant:** 2 (`movies`, filter by `genre`)

## Installation & Run
```bash
npm install
npm start       # production (node src/server.js)
npm run dev     # development (nodemon src/server.js)
```
Endpoints
GET / — API metadata

GET /api/movies — list all movies (optional ?genre=<value>)

GET /api/movies/:id — get movie by ID

POST /api/movies — create movie (201 + Location header)

PUT /api/movies/:id — replace movie completely

PATCH /api/movies/:id — partially update movie

DELETE /api/movies/:id — delete movie (204 No Content)

Architecture
A request enters src/app.js and passes through custom requestId, logger, and built-in express.json() middleware. It is then matched by src/routes/movies.routes.js (express.Router()), where validateMovie checks the body before src/controllers/movies.controller.js handles req/res. The controller delegates data access and validation rules to src/models/movies.model.js, which reads and writes data/movies.json via fs/promises. Unknown paths hit notFound, and any error (including async errors) flows to the centralized errorHandler.

What Express Replaced from Assignment 1
Manual HTTP server routing (router.js) replaced by express.Router() and router.route().all().

Manual request stream body parsing (parseJsonBody) replaced by express.json().

Manual query string and path parameter parsing replaced by req.query and req.params.

Manual status/header/JSON response helpers (sendJson, sendNoContent) replaced by res.status(), res.set(), res.json(), and res.send().

AI Usage Statement
AI tools were used to assist with scaffolding the MVC structure, reviewing middleware order, and preparing documentation.