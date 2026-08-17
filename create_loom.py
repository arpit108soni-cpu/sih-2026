"""Create a .loom file from expression and metadata CSVs.
Usage:
  python scripts/create_loom.py data/singlecell/tp53_expression.csv data/singlecell/tp53_meta.csv output/tp53.loom

This script uses `scanpy` / `anndata`. Install with:
  pip install scanpy anndata loompy

The script will create the `output` folder if missing.
"""
import sys
from pathlib import Path
import pandas as pd

try:
    import anndata as ad
except Exception as e:
    raise SystemExit("Please install anndata/scanpy: pip install anndata scanpy loompy")

def main():
    if len(sys.argv) < 4:
        print(__doc__)
        raise SystemExit(1)
    expr_path = Path(sys.argv[1])
    meta_path = Path(sys.argv[2])
    out_path = Path(sys.argv[3])
    expr = pd.read_csv(expr_path, index_col=0)
    meta = pd.read_csv(meta_path, index_col=0)
    # expr is genes x cells -> transpose to cells x genes
    adata = ad.AnnData(X=expr.T.values)
    adata.var_names = expr.index.astype(str)
    adata.obs_names = expr.columns.astype(str)
    # attach metadata if cell ids match
    try:
        meta = meta.reindex(adata.obs_names)
        adata.obs = meta
    except Exception:
        pass
    out_path.parent.mkdir(parents=True, exist_ok=True)
    adata.write_loom(str(out_path))
    print('Wrote', out_path)

if __name__ == '__main__':
    main()
