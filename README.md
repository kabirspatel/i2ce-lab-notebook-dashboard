# I2CE Research Notebook

No-dependency interactive prototype for a notebook-first I2CE research workspace.

## Product model

- `Home`: concise portfolio status, current work, review pressure, group progress, and lab activity
- `Notebooks`: project notebook library, page index, and full scientific record reader
- `New entry`: structured create/update editor for real-lab, in-silico, bridge, and general research notes
- `Roadmap`: program, project, aim, work package, experiment, entry, and evidence traceability
- `Labs`: multi-location physical, field, and computational workspace status
- `People`: accomplishment, workload, review, and evidence gaps by group and researcher
- `Data & review`: review queues, data-lake layers, manifest JSON, audit history, and security requirements

The prototype enforces the core operating rule from the source documents: the notebook is the evidence record. Signed and co-reviewed entries become locked; later corrections create linked amendments instead of overwriting the original record.

## Run locally

From `/Users/kabirpatel/Documents/Playground`:

```bash
python3 -m http.server 8010
```

Then open `http://127.0.0.1:8010/i2ce-lab-notebook-dashboard/`.

## Prototype boundary

This static frontend uses browser `localStorage` for demonstration data. It is not a secure storage system and must not be used for PHI, clinical records, or confidential research data.

A production build still requires authenticated users, project- and record-level RBAC, encryption at rest and in transit, managed keys, append-only audit integrity, immutable signature services, secure file storage, retention policies, backup/recovery, monitoring, and formal validation against the applicable institutional and regulatory requirements.
