#!/usr/bin/env python3
"""Generate the portfolio résumé with Bitstream Charter, matching the previous RenderCV PDF.

Requires ReportLab and Charter Type 1 AFM/PFB files (texlive-fonts-recommended
on Debian). Override CHARTER_FONT_DIR if installed elsewhere.

    python scripts/build-resume.py > public/Allison-Coleman-Resume.pdf
"""
import os
import sys
from pathlib import Path

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfmetrics import EmbeddedType1Face, Font
from reportlab.pdfgen import canvas


FONT_DIR = Path(os.getenv("CHARTER_FONT_DIR", "/usr/share/fonts/type1/texlive-fonts-recommended"))
for key, basename in (("Charter", "bchr8a"), ("CharterBold", "bchb8a")):
    face = EmbeddedType1Face(str(FONT_DIR / (basename + ".afm")), str(FONT_DIR / (basename + ".pfb")))
    pdfmetrics.registerTypeFace(face)
    pdfmetrics.registerFont(Font(key, face.name, "WinAnsiEncoding"))

W, H = 612, 792
LEFT, RIGHT = 56.7, 555.3
INDENT = LEFT + 10
BODY = 10.5
REGULAR, BOLD = "Charter", "CharterBold"

c = canvas.Canvas(sys.stdout.buffer, pagesize=(W, H), pageCompression=1, invariant=1)
c.setTitle("Allison Coleman — Résumé")
c.setAuthor("Allison Coleman")

def width(txt, font=REGULAR, size=BODY):
    return pdfmetrics.stringWidth(txt, font, size)

def text(txt, x, y, font=REGULAR, size=BODY):
    c.setFont(font, size)
    c.drawString(x, H - y, txt)
    return x + width(txt, font, size)

def centered(txt, y, size=BODY):
    text(txt, (W - width(txt, size=size)) / 2, y, size=size)

def link(txt, x, y, url):
    c.linkURL(url, (x, H - y - 2, x + width(txt), H - y + 8), relative=0, thickness=0)

def centered_links(parts, y):
    whole = " | ".join(label for label, _ in parts)
    x = (W - width(whole)) / 2
    for i, (label, url) in enumerate(parts):
        if i:
            x = text(" | ", x, y)
        if url:
            link(label, x, y, url)
        x = text(label, x, y)

def section(title, y):
    text(title, LEFT - 1, y, BOLD, 12)
    c.setLineWidth(0.398)
    c.line(LEFT - 1, H - y - 5.4, RIGHT, H - y - 5.4)
    return y + 18.7

def label_value(label, value, x, y):
    return text(value, text(label, x, y, BOLD), y)

def row(title, detail, right, y, url=None):
    label_value(title, detail, LEFT, y)
    rx = RIGHT - width(right)
    text(right, rx, y)
    if url:
        link(right, rx, y, url)
    return y + 14.0

def wrap(txt, room):
    lines = []
    line = ""
    for word in txt.split():
        candidate = (line + " " + word).strip()
        if line and width(candidate) > room:
            lines.append(line)
            line = word
        else:
            line = candidate
    return lines + [line] if line else lines

def bullet(txt, y):
    # Match the original small round bullets and hanging indent.
    text("•", LEFT + .4, y, size=9)
    for line in wrap(txt, RIGHT - INDENT):
        text(line, INDENT, y)
        y += 12.6
    return y + 5.1

centered("Allison Coleman", 75.1, 24.9)
centered_links([
    ("San Francisco Bay Area", None),
    ("me@allisons.dev", "mailto:me@allisons.dev"),
    ("allisons.dev", "https://allisons.dev/"),
    ("linkedin.com/in/allie-cat", "https://www.linkedin.com/in/allie-cat/"),
], 98.1)
centered_links([("github.com/alliecatowo", "https://github.com/alliecatowo")], 116.0)

y = section("Skills", 134.9)
for label, details in [
    ("Languages:", " TypeScript, Rust, Python, SQL"),
    ("Backend and infrastructure:", " NestJS, Kafka, PostgreSQL, Docker, Kubernetes, CI/CD"),
    ("Agent tooling:", " MCP, WebMCP, Codex, Claude Code"),
]:
    label_value(label, details, LEFT, y)
    y += 14.3

y = section("Experience", y + 8.0)
y = row("Backend Software Engineer II", ", Hinge Health – San Francisco Bay Area", "February 2026 – Present", y)
for item in [
    "Migrated NestJS services into a monorepo, improved CI and test concurrency, and built developer tooling.",
    "Built an internal agent plugin marketplace and helped move engineering workflows from Cursor to Claude Code and Codex.",
    "Audited and corrected authorization guards across API endpoints and implemented a Kafka dead-letter queue.",
    "Supported backend launch work for peri-surgical and migraine programs in collaboration with cross-functional teams.",
]:
    y = bullet(item, y)

y = row("Software Engineer III", ", Parsec Education – Fresno, CA", "Dec 2021 – Sep 2025", y + 6.0)
for item in [
    "Early engineer who architected and deployed core application systems from MVP through production.",
    "Built containerized services and optimized cloud pipelines, reducing operating costs by thousands of dollars per month.",
    "Built ingestion pipelines that processed thousands of documents and media files; implemented IAM policies, encrypted storage, and access controls for sensitive datasets.",
]:
    y = bullet(item, y)

y = section("Projects", y + 14.0)
y = row("JupyterLite WebMCP", " — 2026 OpenAI WebMCP Challenge winner", "Devpost", y,
        "https://devpost.com/software/jupyterlite-webmcp")
y = bullet("Co-built with Juan Mendoza; one of 10 winners. Exposed 22 browser-local tools for live notebooks, with reviewable edits and stale-write checks that protect newer human changes.", y)

y = row("Lumen", "", "GitHub", y + 4.0, "https://github.com/alliecatowo/lumen")
y = bullet("Built a statically typed, Markdown-native language in Rust for agent workflows, with capability grants, effect tracking, and a WebAssembly playground.", y)

y = row("Ticketmaster", "", "Project", y + 4.0, "https://allisons.dev/projects/ticket-master/")
y = bullet("Prototyped a Rust coding-agent runtime with background workers, human review, and an append-only SQLite event log.", y)

y = section("Education", y + 14.0)
y = row("California State University, Monterey Bay", ", Computer Science", "Aug 2018 – May 2021", y)
y = bullet("Concentration: Software Engineering.", y)
assert y <= H - 40, f"Content overflow: {y:.1f} pt"
c.showPage()
c.save()
