#!/usr/bin/env python3
"""
Verknüpft eine von Michael freigegebene und auf YouTube hochgeladene Folge
automatisch als Premiere- oder Live-Karte in der chronologischen Liste auf:
  - hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html (--series fuenf)
  - hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html (--series einzel)

Beispiel nach Michaels Freigabe & Upload von Folge 1:
  python scripts/link_warcraft_premiere.py ^
    --series fuenf ^
    --ep 1 ^
    --video-id <YOUTUBE_VIDEO_ID> ^
    --kicker "FOLGE #01 · AUFTAKT AM HANDELSWEG" ^
    --title "Folge 1: Ruf nach Nordhain — Rote Tücher in den Weinbergen" ^
    --location "Schauplätze: Stammlager bei Goldhain · Königsstraße nach Norden · Klostertal & Weinberge von Nordhain" ^
    --summary "Ein dringender Botenruf von Stellvertreter Willem erreicht das kleine Wagenlager der Fünf am Waldsaum vor Goldhain: Rund um die Weinberge und Nachschubwege der Abtei von Nordhain treiben ungewöhnlich straff organisierte Wegelagerer mit roten Halstüchern ihr Unwesen." ^
    --duration "35:44 Min. Voll-Hörspiel" ^
    --release-iso "2026-12-13T17:00:00+01:00" ^
    --release-label "So, 13.12.2026 · 17:00 Uhr" ^
    --push
"""

from __future__ import annotations
import argparse
import html
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SERIES_CFG = {
    "fuenf": {
        "file": ROOT / "hoerbuecher" / "warcraft" / "die-fuenf-vom-handelsweg" / "index.html",
        "start_marker": "<!-- WARCRAFT_EPISODES_FUENF_START -->",
        "end_marker": "<!-- WARCRAFT_EPISODES_FUENF_END -->",
        "default_img": "../../../assets/warcraft/panel_fuenf_vom_handelsweg.jpg",
        "playlist_url": "https://www.youtube.com/playlist?list=PLLbzCmcoxIzw",
    },
    "einzel": {
        "file": ROOT / "hoerbuecher" / "warcraft" / "wendepunkte-und-einzelschicksale" / "index.html",
        "start_marker": "<!-- WARCRAFT_EPISODES_EINZEL_START -->",
        "end_marker": "<!-- WARCRAFT_EPISODES_EINZEL_END -->",
        "default_img": "../../../assets/warcraft/panel_wendepunkte_medivh_thrall.jpg",
        "playlist_url": "https://www.youtube.com/playlist?list=PLF36QyNStuoo",
    },
}


def render_episode_card(args: argparse.Namespace, cfg: dict) -> str:
    ep_id = f"ep-{args.ep:02d}"
    yt_url = f"https://youtu.be/{args.video_id.strip()}"
    img_src = args.image or cfg["default_img"]
    esc = lambda s: html.escape(s, quote=True)
    return f"""          <article class="wow-episode-card" id="{ep_id}" data-ep-num="{args.ep}" data-premiere-card data-release-iso="{esc(args.release_iso)}" data-release-label="{esc(args.release_label)}">
            <div class="shop-card-head">
              <div class="episode-meta-row" style="margin-bottom: 6px;">
                <span class="episode-era-tag">{esc(args.kicker)}</span>
                <span class="episode-status-tag" data-premiere-badge>Premiere: {esc(args.release_label)}</span>
              </div>
              <h3>{esc(args.title)}</h3>
            </div>

            <div class="wow-episode-body">
              <a href="{esc(yt_url)}" target="_blank" rel="noopener" class="wow-episode-thumb" aria-label="{esc(args.title)} auf YouTube öffnen">
                <img src="{esc(img_src)}" alt="{esc(args.title)}">
              </a>

              <div class="wow-episode-content">
                <div>
                  <p class="episode-location">{esc(args.location)}</p>
                  <p class="episode-desc" style="margin-top: 8px;">
                    {esc(args.summary)}
                  </p>
                </div>

                <div class="shop-price-bar">
                  <div>
                    <span class="shop-price-tag" style="font-size: 0.98rem;">{esc(args.duration)}</span>
                    <span class="shop-price-sub">{esc(args.subnote)}</span>
                  </div>
                  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <a href="{esc(yt_url)}" target="_blank" rel="noopener" class="btn-primary btn-sm">
                      <span data-premiere-btn-text>Premiere auf YouTube vormerken ↗</span>
                    </a>
                    <a href="{esc(cfg['playlist_url'])}" target="_blank" rel="noopener" class="btn-secondary btn-sm">
                      <span>Playlist ↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>"""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--series", choices=["fuenf", "einzel"], required=True)
    ap.add_argument("--ep", type=int, required=True)
    ap.add_argument("--video-id", required=True)
    ap.add_argument("--kicker", required=True)
    ap.add_argument("--title", required=True)
    ap.add_argument("--location", required=True)
    ap.add_argument("--summary", required=True)
    ap.add_argument("--duration", required=True)
    ap.add_argument("--subnote", default="Ungeschnitten · Mit deutschen & englischen Untertiteln")
    ap.add_argument("--release-iso", required=True)
    ap.add_argument("--release-label", required=True)
    ap.add_argument("--image", default="")
    ap.add_argument("--push", action="store_true")
    args = ap.parse_args()

    cfg = SERIES_CFG[args.series]
    html_path: Path = cfg["file"]
    raw = html_path.read_text(encoding="utf-8")

    s_idx = raw.find(cfg["start_marker"])
    e_idx = raw.find(cfg["end_marker"])
    if s_idx == -1 or e_idx == -1 or e_idx <= s_idx:
        print(f"[FEHLER] Episoden-Marker in {html_path} nicht gefunden.", file=sys.stderr)
        return 1

    inner = raw[s_idx + len(cfg["start_marker"]):e_idx]
    new_card = render_episode_card(args, cfg)

    existing_re = re.compile(
        rf'\s*<article\b[^>]*\bdata-ep-num="{args.ep}"[^>]*>[\s\S]*?</article>',
        re.IGNORECASE,
    )
    if existing_re.search(inner):
        updated_inner = existing_re.sub("\n" + new_card, inner, count=1)
    else:
        updated_inner = inner.rstrip() + "\n\n" + new_card + "\n          "

    updated = raw[:s_idx + len(cfg["start_marker"])] + updated_inner + raw[e_idx:]
    html_path.write_text(updated, encoding="utf-8")
    print(f"[OK] Folge #{args.ep:02d} ({args.video_id}) in {html_path.relative_to(ROOT)} verknüpft.")

    lint_res = subprocess.run(["node", str(ROOT / "scripts" / "lint_portal.js")], cwd=str(ROOT))
    if lint_res.returncode != 0:
        print("[FEHLER] Portal-Linter hat Fehler gemeldet — kein Git-Push ausgeführt.", file=sys.stderr)
        return lint_res.returncode

    if args.push:
        rel = str(html_path.relative_to(ROOT)).replace("\\", "/")
        subprocess.run(["git", "add", rel], cwd=str(ROOT), check=True)
        subprocess.run(
            ["git", "commit", "-m", f"[deploy] feat(warcraft): link approved episode #{args.ep:02d} ({args.series}) premiere ({args.video_id})"],
            cwd=str(ROOT),
            check=True,
        )
        subprocess.run(["git", "push", "origin", "main"], cwd=str(ROOT), check=True)
        print("[OK] Direkt live auf baalphemor-gaming.de gepusht.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
