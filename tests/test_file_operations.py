import json
import os
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import file_operations


class FileOperationsTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.old = os.getcwd()
        os.chdir(self.dir.name)

    def tearDown(self):
        os.chdir(self.old)
        self.dir.cleanup()

    def test_missing_file_returns_empty(self):
        self.assertEqual(file_operations.load_from_file(), [])

    def test_round_trip(self):
        bookings = [{"id": 1, "name": "Test Guest", "status": "booked"}]
        file_operations.save_to_file(bookings)
        self.assertEqual(file_operations.load_from_file(), bookings)
        self.assertEqual(json.loads(Path("bookings.json").read_text()), bookings)


if __name__ == "__main__":
    unittest.main()
