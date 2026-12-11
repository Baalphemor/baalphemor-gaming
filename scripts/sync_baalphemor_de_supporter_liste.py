"""
Schaltet https://www.baalphemor.de/supporter-liste/ (Page ID 9219) als saubere Sofort-Weiterleitung
auf die neue Heimat https://baalphemor-gaming.de/treuebonus/#supporter-liste um, nachdem die
öffentliche Supporter-Liste (272, 68, 60, 56, 45, 11 LP) vollständig nach baalphemor-gaming.de
umgezogen ist. Sichert vorab ein JSON-Backup unter C:\\Users\\info\\.gemini\\config\\backups\\.
"""

import os
import sys
import json
import datetime

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

sys.path.insert(0, r"C:\Users\info\.gemini\antigravity\bin")
import wordpress_manager as wm

BACKUP_DIR = r"C:\Users\info\.gemini\config\backups"
PAGE_ID = 9219
TARGET_SLUG = "supporter-liste"
TARGET_TITLE = "Weiterleitung Supporter-Liste"
NEW_URL = "https://baalphemor-gaming.de/treuebonus/#supporter-liste"

PAGE_CONTENT = f"""<!-- wp:html -->
<meta http-equiv="refresh" content="0; url={NEW_URL}">
<link rel="canonical" href="https://baalphemor-gaming.de/treuebonus/">
<script>window.location.replace("{NEW_URL}");</script>
<div style="max-width:720px;margin:2rem auto;padding:1.6rem 1.8rem;background:#14171e;border:1px solid rgba(220,38,38,0.35);border-radius:12px;font-family:'Poppins',system-ui,sans-serif;color:#f3f4f6;">
  <h1 style="margin:0 0 0.6rem 0;font-size:1.35rem;color:#ffffff;">Die Supporter-Liste ist auf BAALPHEMOR GAMING umgezogen</h1>
  <p style="margin:0 0 1rem 0;font-size:0.92rem;line-height:1.6;color:#cbd5e1;">
    Alle Unterstützer, Ordensränge und die exklusiven Patreon-Treuepunkte (1 € = 1 LP) findest du ab sofort direkt auf
    <a href="{NEW_URL}" style="color:#fca5a5;font-weight:600;">baalphemor-gaming.de/treuebonus/#supporter-liste</a>.
  </p>
  <a href="{NEW_URL}" style="display:inline-block;padding:0.55rem 1.1rem;border-radius:8px;background:linear-gradient(135deg,#dc2626 0%,#991b1b 100%);color:#ffffff;font-size:0.86rem;font-weight:600;text-decoration:none;">Zur Supporter-Liste wechseln ➔</a>
</div>
<!-- /wp:html -->"""


def main() -> None:
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    before = wm.wp_request(f"pages/{PAGE_ID}?context=edit", require_auth=True)
    backup_path = os.path.join(BACKUP_DIR, f"wp_page_{PAGE_ID}_supporter_liste_before_redirect_{ts}.json")
    with open(backup_path, "w", encoding="utf-8") as f:
        json.dump(before, f, indent=2, ensure_ascii=False)
    print(f"[BACKUP] Gespeichert unter: {backup_path}")

    res = wm.wp_request(
        f"pages/{PAGE_ID}",
        method="POST",
        data={
            "title": TARGET_TITLE,
            "slug": TARGET_SLUG,
            "status": "publish",
            "content": PAGE_CONTENT,
        },
        require_auth=True,
    )
    if not res or "error" in res:
        print(f"[FEHLER] Konnte Weiterleitung nicht speichern: {res}")
        sys.exit(1)
    print(f"[OK] Weiterleitung aktiv: ID {res['data']['id']} -> {res['data']['link']} ==> {NEW_URL}")

    # Altlink auf /support/ (Page ID 427) ebenfalls direkt auf baalphemor-gaming.de nachziehen
    p427 = wm.wp_request("pages/427?context=edit", require_auth=True)
    if p427 and "data" in p427:
        raw427 = p427["data"].get("content", {}).get("raw", "")
        if "baalphemor.de/supporter-liste" in raw427 or "baalphemor-gaming.de/schatzkammer" in raw427:
            b427_path = os.path.join(BACKUP_DIR, f"wp_page_427_support_{ts}.json")
            with open(b427_path, "w", encoding="utf-8") as f:
                json.dump(p427, f, indent=2, ensure_ascii=False)
            new_raw427 = (
                raw427.replace("https://www.baalphemor.de/supporter-liste/", NEW_URL)
                .replace("https://baalphemor-gaming.de/schatzkammer/#supporter-liste", NEW_URL)
                .replace("https://baalphemor-gaming.de/schatzkammer/", "https://baalphemor-gaming.de/treuebonus/")
            )
            upd427 = wm.wp_request(
                "pages/427",
                method="POST",
                data={"content": new_raw427},
                require_auth=True,
            )
            if upd427 and "data" in upd427:
                print("[OK] Interner Supporter-Link auf /support/ (ID 427) aktualisiert.")


if __name__ == "__main__":
    main()
