import json
from pathlib import Path
from tempfile import NamedTemporaryFile


def save_to_file(bookings):
    target = Path("bookings.json").resolve()
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=target.parent, delete=False) as handle:
        temporary = Path(handle.name)
        try:
            json.dump(bookings, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
        except Exception:
            handle.close()
            temporary.unlink(missing_ok=True)
            raise
    try:
        temporary.replace(target)
    finally:
        temporary.unlink(missing_ok=True)


def load_from_file():
    try:
        with open("bookings.json", encoding="utf-8") as handle:
            return json.load(handle)
    except FileNotFoundError:
        return []
