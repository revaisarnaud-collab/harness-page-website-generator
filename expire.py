#!/usr/bin/env python3
"""Tâche programmée : désactive les liens de proposition échus du Générateur de site web."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import api  # noqa: E402

n = api.expire_all(str(Path(__file__).resolve().parent.parent.parent))  # <workspace>
print(f"{n} lien(s) de proposition désactivé(s)")
