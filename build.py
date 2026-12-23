import json
import shutil
import sqlite3
from pathlib import Path

root = Path(__file__).resolve().parent

def database():
    db = sqlite3.connect(':memory:')
    db.row_factory = sqlite3.Row
    db.executescript((root / 'data/catalog.sql').read_text(encoding='utf-8'))
    return db

def payload():
    title = (root / 'title.txt').read_text(encoding='utf-8-sig').strip()
    db = database()
    types = [dict(t) for t in db.execute('SELECT * FROM types ORDER BY id')]
    planets = [dict(p) for p in db.execute('SELECT * FROM planets ORDER BY id')]
    db.close()
    return dict(title=title, types=types, planets=planets)

def build(target):
    shutil.copytree(root / 'web', target, dirs_exist_ok=True)
    data = json.dumps(payload(), ensure_ascii=False)
    (target / 'catalog.js').write_text('window.DATA=' + data + ';', encoding='utf-8')

if __name__ == '__main__':
    build(root / 'dist')
