import json
import sqlite3
import tempfile
import unittest
from pathlib import Path
import build

class Catalog(unittest.TestCase):
    def setUp(self):
        self.db = build.database()
        self.addCleanup(self.db.close)

    def test_title(self):
        title = build.payload()['title']
        self.assertTrue(1 <= len(title) <= 60, 'Нужен заголовок длиной от 1 до 60 символов')
        self.assertEqual(len(title.splitlines()), 1)

    def test_planets(self):
        self.assertEqual(len(build.payload()['planets']), 8)

    def test_types(self):
        rows = self.db.execute('SELECT name FROM planets WHERE type_id=2 ORDER BY id')
        self.assertEqual([p['name'] for p in rows], ['Юпитер', 'Сатурн'])

    def test_foreign_key(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute('UPDATE planets SET type_id=77 WHERE id=1')

    def test_diameter(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute('UPDATE planets SET diameter=0 WHERE id=1')

    def test_build(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            build.build(out)
            for name in ['index.html', 'style.css', 'app.js', 'catalog.js']:
                self.assertGreater((out / name).stat().st_size, 100)
            js = (out / 'catalog.js').read_text(encoding='utf-8')
            self.assertEqual(json.loads(js.removeprefix('window.DATA=')[:-1]), build.payload())
