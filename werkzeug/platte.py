#!/usr/bin/env python3
"""Macht aus einer Aufnahme eine Platte für die Arbeiten: Film, Standbild und Druck.

  python3 werkzeug/platte.py aufnahme.mp4 name [Sekunde des Standbilds] [Farbauftrag]

Schneidet das mittlere Quadrat aus. Der Farbauftrag (üblich 0.36) sorgt dafür, dass alle
Platten gleich kräftig drucken. Benötigt ffmpeg, dazu: pip install numpy scipy pillow
"""
import os
import subprocess
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

N = 880
PAPIER, PETROL = (247, 247, 244), (0, 109, 119)


def druck(bild, auftrag, name):
    zufall = np.random.default_rng(sum(map(ord, name)))
    hell = np.asarray(bild.convert("RGB")).astype(float) @ (0.3, 0.59, 0.11) / 255
    lo, hi = np.percentile(hell, [1, 99])
    hell = np.clip((hell - lo) / (hi - lo + 1e-6), 0, 1)
    dunkel, g = 1 - hell, 1.0
    for _ in range(30):  # Tonwert angleichen, bis der Farbauftrag stimmt
        g *= (np.log(auftrag) / np.log(np.clip((dunkel**g).mean(), 1e-3, 0.999))) ** 0.5
    dunkel = np.clip(dunkel**g, 0, 1) * 0.93 + 0.07
    y, x = np.mgrid[0:N, 0:N] * np.pi / 9.2 * np.sqrt(0.5)
    punkte = (np.cos(x + y) * np.cos(y - x) + 1) / 2
    # Schrift und Kanten stehen als volle Farbe, im Raster wären sie nicht lesbar
    umfeld = gaussian_filter(hell, 9)
    farbe = ((dunkel > 1 - punkte) | (hell < umfeld - 0.2)) & ~(hell > umfeld + 0.2)
    fehler = gaussian_filter(zufall.standard_normal((N, N)), 1.6)
    farbe &= fehler / fehler.std() < 2.45
    platte = Image.fromarray(farbe.astype("uint8"), "P")
    platte.putpalette([*PAPIER, *PETROL] + [0] * 762)
    return platte.convert("RGB")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    quelle, name = sys.argv[1:3]
    sekunde = sys.argv[3] if len(sys.argv) > 3 else "1"
    auftrag = float(sys.argv[4]) if len(sys.argv) > 4 else 0.36
    ziel = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
    quadrat = f"crop='min(iw,ih)':'min(iw,ih)',scale={N}:{N}:flags=lanczos"
    film, still = f"{ziel}/clip/{name}.mp4", f"{ziel}/bild/{name}.webp"
    ff = ["ffmpeg", "-v", "error", "-y"]
    # 60 Bilder pro Sekunde: Chrome passt sonst das Scrollen an die Bildrate des Films an
    subprocess.run([*ff, "-i", quelle, "-vf", quadrat + ",fps=60", "-an", "-c:v", "libx264", "-crf", "28",
                    "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", film], check=True)
    roh = subprocess.run([*ff, "-ss", sekunde, "-i", quelle, "-frames:v", "1", "-vf", quadrat,
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], check=True, capture_output=True).stdout
    bild = Image.frombytes("RGB", (N, N), roh)
    bild.save(still, quality=78, method=6)
    druck(bild, auftrag, name).save(still.replace(".webp", "-druck.webp"), lossless=True, method=6)
    print("Fertig:", name, os.path.getsize(film) // 1024, "KB Film")


if __name__ == "__main__":
    main()
