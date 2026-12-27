# oversight wiki

The documentation of [oversight](https://github.com/lambda-orm/oversight) for who uses it, in English and Spanish:
<https://lambda-orm.github.io/oversight-wiki/>. It is built with [MkDocs](https://www.mkdocs.org/).

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements-docs.txt
.venv/bin/mkdocs serve            # http://127.0.0.1:8000
.venv/bin/mkdocs build --strict   # as the workflow does: a broken link is an error
```

- A page is `docs/Name.md`, and its translation, `docs/Name.es.md`. The menu is `nav` in `mkdocs.yml`.
- A push to `main` publishes it (`.github/workflows/pages.yml`), if the repository has *Settings > Pages > Source: GitHub Actions*.
- The design of oversight, with every key, is [docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md) in its repository.
