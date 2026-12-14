import os
import psycopg2
from pathlib import Path

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://wellspring:wellspring@localhost:5432/wellspring")
# psycopg2 expects without sqlalchemy driver
DATABASE_URL_PG = DATABASE_URL.replace("+psycopg2","")

def run_sql(path: str):
    with psycopg2.connect(DATABASE_URL_PG) as conn:
        with conn.cursor() as cur:
            cur.execute(Path(path).read_text())
        conn.commit()

def main():
    base = Path("migrations")
    for sql in sorted(base.glob("*.sql")):
        print(f"Applying {sql.name}")
        run_sql(str(sql))

if __name__ == "__main__":
    main()
