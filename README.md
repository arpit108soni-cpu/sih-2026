# BioBridge Bharat — Front-end Demo (Client-only)

This repository now contains a purely static, client-side prototype for the BioBridge Bharat research decision-support UI. The goal is to showcase the Target-to-Trial Mapper and evidence synthesis UX without a running Python backend — all data is predefined and loaded locally or simulated in the browser.

Pages included:

- `index.html` — Research Question / landing (interactive synthesize button)
- `evidencemap.html` — Evidence Map visualization (loads synthesized data)
- `singlecell.html` — Single-Cell Explorer demo
- `dashboard.html` — Evidence Dashboard
- `priorities.html` — Priority Ranking

How the front-end demo works

- The synthesize flow is implemented in `js/app.js`. When you enter a query (for example "TP53 + breast cancer") and click `Synthesize`, the app:
	- Attempts to match the query to a bundled example in `data/evidence.json`.
	- If a match is found, the predefined evidence object is stored in `sessionStorage` and the app navigates to the Evidence Map page.
	- If no bundled example matches, the app generates a simulated synthesis object (with evidence scores, candidate genes, compounds, trials and gaps), stores it in `sessionStorage`, and navigates to the Evidence Map page.

Data model (what's stored / shown)

- `qid` — query identifier (slug of the query)
- `query` — original query string
- `evidence_score` — overall synthesis score (0–100)
- `reproducibility`, `biological_support`, `clinical_evidence` — component scores
- `publications`, `datasets` — counts
- `mechanisms`, `strategies`, `compounds`, `trials`, `candidates`, `evidence_items`, `gaps` — structured arrays describing the evidence chain

Bundled example

- `data/evidence.json` contains a curated example for `TP53 + breast cancer` (key: `tp53_breast_cancer`). This demonstrates the full Target→Mechanism→Compound→Trial pipeline for judges and reviewers.

Run the prototype

Serve the folder as static files (any static server will do). Example using Python's builtin server:

```bash
# from the repository root
python -m http.server 8000
# then open http://localhost:8000/index.html in your browser
```

Notes for future development

- This front-end demo intentionally simulates backend behavior so the UI looks and feels like a tech platform. To connect a real backend later, replace the `synthesizeQuery` implementation in `js/app.js` with API calls and remove the sessionStorage fallback.
- The bundled data format is intentionally simple and documented above — add more entries to `data/evidence.json` to expand the demo.

