Single-cell demo datasets

Included CSVs:
- tp53_expression.csv (genes x cells)
- tp53_meta.csv (cell metadata)
- kras_expression.csv, kras_meta.csv
- brca1_expression.csv, brca1_meta.csv
- pdl1_expression.csv, pdl1_meta.csv

How to convert to .loom (recommended for many single-cell viewers):

1) Create a Python virtualenv and install dependencies:

```bash
python -m venv .venv
.\.venv\Scripts\activate
pip install scanpy anndata loompy
```

2) Run the included converter script (example):

```bash
python scripts/create_loom.py data/singlecell/tp53_expression.csv data/singlecell/tp53_meta.csv output/tp53.loom
```

3) Upload the generated `*.loom` file in the explorer UI.

Notes:
- The CSV expression matrices are genes x cells; the converter transposes them to cells x genes for AnnData.
- If your viewer accepts plain CSV (expression + metadata), you can upload those directly.
