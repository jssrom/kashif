#!/usr/bin/env python3
"""Trains the small on-device model and writes its weights into src/engine/model.js.

  node scripts/model/features.js rows.json messages.jsonl    # turns messages into feature numbers, with the engine's own code
  python3 -I scripts/model/build.py rows.json                # trains and writes the weights
The Arabic table is trained apart: add "ar" at the end of both commands.

It is a logistic regression over hashed words and word pairs: 8192 numbers, one byte each (4096 for Arabic). No message is stored, and a
word pair seen in fewer than 3 training messages is left out, so a name or number from one message cannot leave a trace.
Sources, licences and results: docs/model.md. Needs: numpy, scipy, scikit-learn."""
import base64, json, re, sys
from collections import Counter
from pathlib import Path
import numpy as np
import scipy.sparse as sp
from sklearn.linear_model import LogisticRegression

AR = "ar" in sys.argv[2:]          # the Arabic table; without it, the table for the other languages
BINS, CLIP, C = 4096 if AR else 8192, 12.0, 3.0
NAME = "AR_" if AR else ""
rows = json.load(open(sys.argv[1]))
seen = Counter(i for r in rows for i in r["f"])
ptr, idx, val = [0], [], []
for r in rows:
    f = [i for i in r["f"] if seen[i] >= 3]
    idx += f; val += [1 / np.sqrt(len(r["f"]))] * len(f); ptr.append(len(idx))
X = sp.csr_matrix((val, idx, ptr), shape=(len(rows), BINS))
y = np.array([r["y"] for r in rows]); w = np.array([r["w"] for r in rows], float)
m = LogisticRegression(C=C, max_iter=500, solver="liblinear").fit(X, y, sample_weight=w)
q = np.clip(np.round(m.coef_[0] / CLIP * 127), -127, 127).astype(np.int8)
path = Path(__file__).resolve().parents[2] / "src/engine/model.js"
s = path.read_text(encoding="utf8")
s = re.sub(rf"\b{NAME}BIAS = [^;]*;", f"{NAME}BIAS = {m.intercept_[0]:.3f};", s)
s = re.sub(rf'var {NAME}WEIGHTS = "[^"]*";', f'var {NAME}WEIGHTS = "' + base64.b64encode(q.tobytes()).decode() + '";', s)
path.write_text(s, encoding="utf8")
print(f"{len(rows)} messages, {int((q != 0).sum())} weights in use, {len(q)} bytes")
