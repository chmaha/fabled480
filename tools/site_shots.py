#!/usr/bin/env python3
# Fabled480 website screenshots: renders the plugin with the dev tool, writes docs/img/<colour>/*.webp and fabled480.png
# Copyright (C) 2026 chmaha, GPL-3.0-or-later
import os, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
dev = root / "build/Fabled480Dev_artefacts/Release/Fabled480Dev"
scale = 1.5
colours = ["indigo", "gold", "cyan", "orange", "ruby", "jade", "yellow", "grass", "lime", "plum"]
panel_top = int(412 * scale)
tabs = {"advanced": "advanced", "ducker": "ducker", "motion": "motion", "eq": "readme", "surround": "surround-tab"}
out = root / "docs/img"


def render(folder, size, theme="dark", colour=1):
    home = folder / "home"
    home.mkdir(parents=True)
    env = {k: v for k, v in os.environ.items() if not k.startswith(("XDG_", "FABLED480_"))}
    env |= {"HOME": str(home), "FABLED480_VAPOR": str(root / "resources/vapor/Vapor480.irdata"),
            "FABLED480_PACK": os.environ.get("FABLED480_PACK", "off")}
    subprocess.run([str(dev), "gui", "--scale", str(size), "--theme", theme, "--colour", str(colour), "--out", str(folder)], env=env,
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def save(im, name):
    (out / name).parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(out / f"{name}.webp", quality=88, method=6)


def dark(tmp, i, colour):
    src = tmp / colour
    render(src, scale, "dark", i)
    save(Image.open(src / "readme.png"), f"{colour}/hero")
    save(Image.open(src / "collapsed.png"), f"{colour}/main")
    save(Image.open(src / "surround-view1.png"), f"{colour}/main-surround")
    save(Image.open(src / "surround-view2.png"), f"{colour}/main-surround-wet")
    for name, shot in tabs.items():
        im = Image.open(src / f"{shot}.png")
        save(im.crop((0, panel_top, im.width, im.height)), f"{colour}/panel-{name}")


def light(tmp, i, colour):
    src = tmp / f"{colour}-light"
    render(src, scale, "light", i)
    save(Image.open(src / "readme.png"), f"{colour}/light")


def small(tmp):
    render(tmp / "small", 1)
    Image.open(tmp / "small/readme.png").save(out / "fabled480.png", optimize=True)


with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(4) as pool:
    tmp = Path(folder)
    jobs = [pool.submit(small, tmp)]
    for i, colour in enumerate(colours, start=1):
        jobs += [pool.submit(dark, tmp, i, colour), pool.submit(light, tmp, i, colour)]
    for job in jobs:
        job.result()
