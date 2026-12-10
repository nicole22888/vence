#!/usr/bin/env python3
"""Apply supabase/migrations/*.sql in filename order."""

import os
import sys
from pathlib import Path

import psycopg
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
MIGRATIONS = sorted((ROOT / "supabase" / "migrations").glob("*.sql"))

load_dotenv(ROOT / ".env.local")

DSN = os.getenv("SUPABASE_DB_URL")
if not DSN:
    sys.exit("SUPABASE_DB_URL missing from .env.local")

OPTS = "-c lock_timeout=8000 -c statement_timeout=180000"


def version_of(path: Path) -> str:
    return path.name.split("_", 1)[0]


def main() -> None:
    check_only = "--check" in sys.argv
    print("connecting ...", flush=True)

    with psycopg.connect(DSN, connect_timeout=20, options=OPTS) as conn:
        with conn.cursor() as cur:
            cur.execute("""
                create table if not exists public.schema_migrations (
                  version text primary key,
                  name text not null,
                  applied_at timestamptz not null default now()
                )
            """)
            conn.commit()

            cur.execute("select version from public.schema_migrations")
            done = {r[0] for r in cur.fetchall()}

            pending = [p for p in MIGRATIONS if version_of(p) not in done]
            print(f"applied: {len(done)}   pending: {len(pending)}", flush=True)

            if check_only:
                for p in pending:
                    print(f"  pending  {p.name}")
                return

            for path in pending:
                print(f"  applying {path.name} ...", end=" ", flush=True)
                try:
                    with conn.transaction():
                        cur.execute(path.read_text())
                        cur.execute(
                            "insert into public.schema_migrations (version, name) values (%s, %s)",
                            (version_of(path), path.name),
                        )
                    print("ok", flush=True)
                except psycopg.Error as err:
                    print("FAILED", flush=True)
                    print(f"\n{path.name}: {err}")
                    sys.exit(1)

    print("done")


if __name__ == "__main__":
    main()
