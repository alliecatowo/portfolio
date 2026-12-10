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
BODY = 10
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
        y += 11.8
    return y + 1.1

centered("Allison Coleman", 75.1, 24.9)
centered_links([
    ("San Francisco Bay Area", None),
    ("me@allisons.dev", "mailto:me@allisons.dev"),
    ("allisons.dev", "https://allisons.dev/"),
    ("linkedin.com/in/allie-cat", "https://www.linkedin.com/in/allie-cat/"),
], 98.1)
centered_links([("github.com/alliecatowo", "https://github.com/alliecatowo")], 116.0)

y = section("Skills", 134.9)
label_value("Languages:", " Python, TypeScript, Vue, React, Go, SQL, HTML/CSS, C/C++, Rust, JavaScript, Bash", LEFT, y)
y += 17.6
label_value("Technologies:", " Google Vertex AI, Claude API/Code, Google Firebase, LangGraph/LangChain, Haystack,", LEFT, y)
for line in [
    "LlamaIndex, n8n, FastAPI, Nuxt 4, Terraform, Zapier, Qdrant, GCP, Docker, Supabase, PostgreSQL, CI/CD, ETL",
    "pipelines, RAG systems, Tailwind CSS, Kubernetes, OAuth, GitHub Actions, Figma, Linear, GitLab, Asana",
]:
    y += 12
    text(line, LEFT, y)

y = section("Experience", y + 22.4)
y = row("Backend Software Engineer II", ", Hinge Health – San Francisco Bay Area", "February 2026 – Present", y)
y = bullet("Build distributed backend services with NestJS and Kafka, and contribute to agentic workflows.", y)
y = row("Software Engineer III", ", Parsec Education – Fresno, CA", "Dec 2021 – Sep 2025", y + 2.0)
for item in [
    "Core engineer during the company’s formative stage; architected and deployed every core system from MVP through production, forming the backbone for future product and data teams.",
    "Implemented containerized micro-services and cost-optimized cloud pipelines, cutting operational overhead by thousands per month.",
    "Mentored junior devs and interns, building a “strike-team” culture for rapid iteration and proof-of-concept delivery.",
    "Architected data-ingestion pipelines that processed thousands of documents and media files into searchable, structured formats.",
    "Built AI-assisted research tools that integrated retrieval-augmented generation (RAG), vector search, and custom transformers to surface critical evidence and insights.",
    "Developed interactive dashboards and document-rendering systems that transformed raw data into clean, human-readable visual reports.",
    "Deployed security-first architectures for sensitive datasets, including IAM policies, encrypted storage, and compliance-aligned access control.",
    "Developed agentic AI to interact with data from multiple internal data lakes, while protecting sensitive PII.",
]:
    y = bullet(item, y)

y = section("Projects", y + 9.5)
y = row("JupyterLite WebMCP", " — 2026 OpenAI WebMCP Challenge winner", "Project and demo", y,
        "https://allisons.dev/projects/jupyterlite-webmcp/")
y = bullet("Co-built with Juan Mendoza; one of 10 winning projects. Exposes 22 tools to browser agents in live notebooks and rejects stale edits that would overwrite newer human changes.", y)
y = row("Legalease", "", "legal-ease.app", y + 1.4, "https://legal-ease.app/")
for item in [
    "Developed a fully self-hosted legal service to manage case discovery with local LLM integrations.",
    "Created optical character recognition software to identify individuals in case discovery documents.",
    "Integrated speaker detection with Whisper, Pyannote, and spaCy to create transcripts of case discovery videos and audio.",
    "Built for scalability and management of 20+ terabytes of case discovery.",
    "Developed a user-friendly UI using Vue and Nuxt.",
]:
    y = bullet(item, y)
y = row("Shrike Publishing", "", "", y + 1.8)
for item in [
    "Reduced site management cost for a small business from $45 per month to $0 per month.",
    "Developed a small-business website with a user-friendly content management system in Nuxt Content Studio.",
]:
    y = bullet(item, y)

y = section("Education", y + 9.5)
y = row("California State University, Monterey Bay", ", Major in Computer Science", "Aug 2018 – May 2021", y)
y = bullet("Coursework: Software Architecture, Machine Learning Algorithms, Data Science, Web Development.", y)
y = bullet("Concentration: Software Engineering.", y)
assert y <= H - 40, f"Content overflow: {y:.1f} pt"
c.showPage()
c.save()
