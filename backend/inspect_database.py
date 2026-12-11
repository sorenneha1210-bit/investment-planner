"""Print the SQLite application database in a read-only terminal view."""
import json
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / 'instance' / 'investment_planner.db'
uri = f'file:{DB_PATH.as_posix()}?mode=ro'
connection = sqlite3.connect(uri, uri=True)
connection.row_factory = sqlite3.Row

try:
    tables = [row['name'] for row in connection.execute(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
    )]
    print(f'Database: {DB_PATH}\nMode: read-only\n')
    if not tables:
        print('No application tables found.')
    for table in tables:
        columns = [row['name'] for row in connection.execute(f'PRAGMA table_info("{table}")')]
        print(f'=== {table} ({len(columns)} columns) ===')
        print('Columns:', ', '.join(columns))
        rows = connection.execute(f'SELECT * FROM "{table}"').fetchall()
        print(f'Records: {len(rows)}')
        for number, row in enumerate(rows, start=1):
            values = dict(row)
            if table == 'user' and 'password_hash' in values:
                values['password_hash'] = '[redacted]'
            print(f'  Record {number}:')
            for key, value in values.items():
                if isinstance(value, str) and key in ('snapshot', 'preferences'):
                    try:
                        value = json.dumps(json.loads(value), indent=2, ensure_ascii=False)
                    except (json.JSONDecodeError, TypeError):
                        pass
                print(f'    {key}: {value}')
        print()
finally:
    connection.close()

input('End of database. Press Enter to close this window.')
