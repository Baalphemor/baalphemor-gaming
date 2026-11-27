// ==========================================================================
// AGC Kartenwerk & Reise-Wiki v3.0 (Reiner Stand: WoW Classic / Jahr 25 n.d.D.P.)
// - KEIN Zeitstrahl, KEINE späteren Erweiterungs-Verwüstungen
// - Blatt 1: Detail-Regionskarte Königreich Sturmwind (Elwynn, Westfall, Rotkamm, Dämmerwald)
// - Blatt 2: See- & Inselkarte Azeroth (inkl. Kul Tiras, Tol Barad, Tol Dagor, Insel Alcaz, Kezan)
// - Blatt 3: Vollständiges Hintergrund-Wiki (Fuß/Pferd/Wagen/Flusskahn/Schiff & Inseln)
// ==========================================================================

(function () {
  "use strict";

  // 1. Handgezeichnete Zonen-Polygone für Blatt 1: KÖNIGREICH STURMWIND & STARTPROVINZEN
  var STORMWIND_REGION_SHAPES = [
    {
      id: "zone_stormwind_hills",
      label: "STURMWIND & NORDKLIPPEN",
      lx: 430, ly: 162,
      fill: "url(#continentVellum)",
      d: "M 295,120 C 375,92 525,95 665,125 L 695,255 L 525,310 L 325,315 C 292,265 282,185 295,120 Z"
    },
    {
      id: "zone_elwynn",
      label: "WALD VON ELWYNN",
      lx: 735, ly: 292,
      fill: "url(#elwynnGreen)",
      d: "M 515,305 L 690,248 C 785,225 915,245 998,305 L 1018,495 L 815,528 L 595,522 L 478,448 Z"
    },
    {
      id: "zone_westfall",
      label: "WESTFALL",
      lx: 318, ly: 668,
      fill: "url(#westfallGold)",
      d: "M 325,315 L 478,448 L 535,535 L 492,725 L 435,848 L 228,888 C 182,835 178,705 215,565 C 242,458 288,375 325,315 Z"
    },
    {
      id: "zone_redridge",
      label: "ROTKAMMGEBIRGE",
      lx: 1245, ly: 342,
      fill: "url(#redridgeochre)",
      d: "M 998,305 C 1125,258 1315,248 1455,288 C 1495,355 1485,485 1425,562 L 1145,578 L 1018,495 Z"
    },
    {
      id: "zone_burning_steppes_south",
      label: "BRENNENDE STEPPE (SÜDRAND)",
      lx: 1285, ly: 128,
      fill: "url(#steppesAsh)",
      d: "M 1065,112 C 1215,82 1385,88 1465,135 L 1455,288 C 1315,248 1125,258 998,305 L 1025,185 Z"
    },
    {
      id: "zone_duskwood",
      label: "DÄMMERWALD",
      lx: 842, ly: 685,
      fill: "url(#duskwoodShade)",
      d: "M 535,535 L 815,528 L 1018,495 L 1145,578 C 1158,695 1125,828 1035,882 L 625,888 L 492,725 Z"
    }
  ];

  // 2. Kontinente & im Jahr 25 erreichbare Inseln für Blatt 2: AZEROTH CLASSIC SEEKARTE
  var AZEROTH_CLASSIC_SHAPES = [
    {
      name: "KALIMDOR", lx: 308, ly: 465,
      d: "M 235,195 C 282,175 348,182 395,222 C 425,252 405,292 432,332 C 468,378 462,422 425,445 C 448,488 456,542 438,605 C 452,668 442,738 428,808 C 415,868 358,902 302,892 C 254,882 232,824 238,758 C 218,688 236,618 218,542 C 204,468 224,392 206,318 C 198,258 208,212 235,195 Z"
    },
    {
      name: "NORDEND", lx: 785, ly: 185,
      d: "M 615,192 C 648,134 718,92 806,82 C 888,76 958,118 976,178 C 986,222 944,264 892,258 C 845,244 804,274 752,278 C 692,282 632,252 615,192 Z"
    },
    {
      name: "ÖSTLICHE KÖNIGREICHE", lx: 1290, ly: 515,
      d: "M 1318,108 C 1362,102 1398,136 1392,188 C 1384,228 1358,252 1378,298 C 1394,344 1368,396 1328,426 C 1284,448 1252,458 1298,478 C 1344,506 1358,568 1376,638 C 1392,708 1388,788 1356,852 C 1318,904 1232,916 1192,878 C 1168,844 1172,796 1126,772 C 1112,732 1142,682 1168,642 C 1178,592 1206,548 1196,486 C 1212,454 1162,442 1118,416 C 1106,376 1142,338 1174,322 C 1166,268 1214,232 1278,218 C 1296,178 1292,126 1318,108 Z"
    },
    // Im Jahr 25 physisch existierende & per Schiff ansteuerbare Inseln!
    {
      name: "KUL TIRAS", lx: 1035, ly: 502, smallLabel: true,
      d: "M 992,492 C 1028,474 1072,490 1078,526 C 1074,558 1035,572 1002,556 C 982,540 980,508 992,492 Z"
    },
    {
      name: "ZANDALAR", lx: 918, ly: 766, smallLabel: true,
      d: "M 882,752 C 916,738 954,752 958,784 C 954,812 918,824 888,810 C 872,796 870,768 882,752 Z"
    },
    {
      name: "KEZAN", lx: 795, ly: 822, smallLabel: true,
      d: "M 766,816 C 792,804 824,814 828,838 C 824,860 794,868 770,856 C 756,844 756,826 766,816 Z"
    }
  ];

  function initAtlas() {
    var DATA = window.AGC_ATLAS_DATA;
    if (!DATA) return;

    var state = {
      sheet: "stormwind_region", // "stormwind_region" | "azeroth_classic" | "wiki_view"
      x: 740,
      y: 485,
      z: 1.08,
      selectedId: "reg_goldshire",
      showRoads: true,
      showShips: true,
      showNovel: true,
      routeStartId: "reg_goldshire",
      routeEndId: "reg_sentinel_hill"
    };

    var svg = document.getElementById("agc-map-svg");
    var stage = document.getElementById("agc-map-stage");
    var vp = document.getElementById("agc-viewport");
    var gridLayer = document.getElementById("agc-grid-layer");
    var terrainLayer = document.getElementById("agc-terrain-layer");
    var routesLayer = document.getElementById("agc-routes-layer");
    var plannerLayer = document.getElementById("agc-planner-layer");
    var nodesLayer = document.getElementById("agc-nodes-layer");
    var wikiOverlay = document.getElementById("agc-wiki-overlay");
    var mapControls = document.getElementById("wow-map-controls");
    var banner = document.getElementById("wow-floating-banner");
    var bannerName = document.getElementById("banner-zone-name");
    var bannerSub = document.getElementById("banner-zone-sub");
    var hud = document.getElementById("agc-coords-hud");
    var tooltip = document.getElementById("wow-map-tooltip");

    var btnRegion = document.getElementById("btn-sheet-region");
    var btnSea = document.getElementById("btn-sheet-sea");
    var btnWiki = document.getElementById("btn-sheet-wiki");

    var chkRoads = document.getElementById("chk-layer-roads");
    var chkShips = document.getElementById("chk-layer-ships");
    var chkNovel = document.getElementById("chk-layer-novel");

    var searchInput = document.getElementById("agc-search-input");
    var searchDropdown = document.getElementById("agc-search-results");
    var selStart = document.getElementById("sel-route-start");
    var selEnd = document.getElementById("sel-route-end");
    var selMode = document.getElementById("sel-travel-mode");
    var routeOut = document.getElementById("agc-route-output");

    var nodeById = {};
    (DATA.nodes || []).forEach(function (n) { nodeById[n.id] = n; });

    function activeSheetKey() {
      return state.sheet === "azeroth_classic" ? "azeroth_classic" : "stormwind_region";
    }

    function parseHash() {
      var h = (window.location.hash || "").replace(/^#/, "");
      if (!h) return;
      var p = new URLSearchParams(h);
      var sh = p.get("sheet");
      if (sh === "stormwind_region" || sh === "azeroth_classic" || sh === "wiki_view") {
        state.sheet = sh;
      }
      if (p.get("x")) state.x = parseFloat(p.get("x")) || state.x;
      if (p.get("y")) state.y = parseFloat(p.get("y")) || state.y;
      if (p.get("z")) state.z = Math.max(0.75, Math.min(5.5, parseFloat(p.get("z")) || state.z));
      if (p.get("place") && nodeById[p.get("place")]) {
        state.selectedId = p.get("place");
        state.sheet = nodeById[state.selectedId].map_sheet;
      }
    }

    function syncHashAndHud() {
      var hashStr = "sheet=" + encodeURIComponent(state.sheet) +
        "&x=" + state.x.toFixed(1) +
        "&y=" + state.y.toFixed(1) +
        "&z=" + state.z.toFixed(2) +
        "&place=" + encodeURIComponent(state.selectedId);
      window.history.replaceState(null, "", "#" + hashStr);

      var cx = ((state.x / 1600) * 100).toFixed(1);
      var cy = ((state.y / 1000) * 100).toFixed(1);
      var sheetLbl = state.sheet === "azeroth_classic" ? "See- & Inselkarte Azeroth" : "Regionskarte Sturmwind";
      hud.textContent = sheetLbl + " · Koord. " + cx + ", " + cy + " · Zoom " + state.z.toFixed(2) + "× · Stand: Jahr 25 Classic";

      if (state.sheet === "stormwind_region") {
        bannerName.textContent = "Königreich Sturmwind – Startregion (Jahr 25)";
        bannerSub.textContent = "Wald von Elwynn · Westfall · Rotkammgebirge · Dämmerwald · Rechtsklick zum Herauszoomen";
      } else if (state.sheet === "azeroth_classic") {
        bannerName.textContent = "See-, Hafen- & Inselkarte von Azeroth (Jahr 25 Classic)";
        bannerSub.textContent = "Alle ansteuerbaren Häfen, Inseln & Gefängnisinseln (Alcaz, Tol Barad, Tol Dagor, Kul Tiras, Kezan)";
      }
    }

    function applyTransform() {
      var tx = 800 - state.x * state.z;
      var ty = 500 - state.y * state.z;
      vp.setAttribute("transform", "translate(" + tx.toFixed(2) + "," + ty.toFixed(2) + ") scale(" + state.z.toFixed(3) + ")");
      syncHashAndHud();
    }

    function renderGrid() {
      var html = "";
      for (var gx = 100; gx < 1600; gx += 150) {
        html += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="1000" stroke="rgba(88,58,26,0.18)" stroke-width="0.9" stroke-dasharray="4 4"/>';
      }
      for (var gy = 100; gy < 1000; gy += 150) {
        html += '<line x1="0" y1="' + gy + '" x2="1600" y2="' + gy + '" stroke="rgba(88,58,26,0.18)" stroke-width="0.9" stroke-dasharray="4 4"/>';
      }
      // Kompassrose
      html += '<g transform="translate(96, 898)" opacity="0.7">' +
        '<circle cx="0" cy="0" r="36" fill="none" stroke="#5b3d1d" stroke-width="1.8"/>' +
        '<polygon points="0,-42 8,-10 0,-18 -8,-10" fill="#7f1d1d" stroke="#3b230d" stroke-width="1"/>' +
        '<polygon points="0,42 7,10 0,18 -7,10" fill="#5b3d1d"/>' +
        '<polygon points="42,0 10,7 18,0 10,-7" fill="#5b3d1d"/>' +
        '<polygon points="-42,0 -10,7 -18,0 -10,-7" fill="#5b3d1d"/>' +
        '<text x="0" y="-47" text-anchor="middle" font-family="Cinzel,serif" font-size="11" font-weight="700" fill="#3b230d">N</text>' +
      '</g>';

      if (activeSheetKey() === "azeroth_classic") {
        html += '<circle cx="760" cy="485" r="46" fill="rgba(14,116,144,0.18)" stroke="#155e75" stroke-dasharray="7 5" stroke-width="2.0"/>';
        html += '<text x="760" y="548" fill="#1e3a8a" font-size="11" font-weight="700" text-anchor="middle" font-family="Cinzel,serif">DER MAHLSTROM</text>';
        html += '<text x="690" y="375" fill="rgba(62,40,18,0.45)" font-size="16" font-weight="700" text-anchor="middle" font-family="Cinzel,serif" letter-spacing="4">DAS GROSSE MEER</text>';
        html += '<text x="820" y="925" fill="rgba(62,40,18,0.45)" font-size="14" font-weight="700" text-anchor="middle" font-family="Cinzel,serif" letter-spacing="3">DAS SÜDMEER</text>';
        html += '<text x="1115" y="405" fill="rgba(62,40,18,0.52)" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Cinzel,serif">BARADINBUCHT</text>';
      } else {
        html += '<text x="135" y="485" fill="rgba(62,40,18,0.48)" font-size="15" font-weight="700" text-anchor="middle" font-family="Cinzel,serif" letter-spacing="3" transform="rotate(-90 135 485)">DAS GROSSE MEER (WESTKÜSTE)</text>';
      }
      gridLayer.innerHTML = html;
    }

    function renderTerrain() {
      var html = "";
      if (activeSheetKey() === "stormwind_region") {
        // Provinzen
        STORMWIND_REGION_SHAPES.forEach(function (z) {
          html += '<path class="agc-continent-poly" d="' + z.d + '" fill="' + z.fill + '" filter="url(#coastalHalo)" />';
          html += '<text class="agc-continent-label" x="' + z.lx + '" y="' + z.ly + '" style="font-size:17px;">' + z.label + '</text>';
        });
        // Flüsse & Seen: Kristallsee, Immerruhsee, Nazferiti-Grenzstrom!
        html += '<ellipse cx="748" cy="356" rx="32" ry="18" fill="#4f86a8" stroke="#2c536d" stroke-width="1.6"/>';
        html += '<ellipse cx="1235" cy="468" rx="88" ry="44" fill="#44799b" stroke="#284c66" stroke-width="1.8"/>';
        html += '<text x="1235" y="473" text-anchor="middle" font-size="10" font-weight="700" fill="#e0f2fe" font-family="Cinzel,serif">IMMERRUHSEE</text>';
        // Nazferiti-Strom (Osttal -> Süd-Elwynn -> Dämmerwald-Nordgrenze -> Weststrom-Brücke -> Mündung!)
        html += '<path d="M 965,425 C 885,512 745,528 595,522 C 535,518 498,482 478,448 C 442,495 485,635 462,775 L 435,848" fill="none" stroke="#3b7699" stroke-width="7.5" stroke-linecap="round"/>';
        html += '<path d="M 595,522 C 725,532 895,522 1018,495" fill="none" stroke="#3b7699" stroke-width="6.5" stroke-linecap="round"/>';
        // Gebirgskämme (Nordhain/Schwarzfels & Rotkamm)
        html += '<path d="M 995,295 L 1030,265 L 1065,295 L 1105,258 L 1145,292 L 1188,252 L 1232,288 L 1278,248 L 1325,285" fill="none" stroke="#5c4028" stroke-width="2.6"/>';
      } else {
        AZEROTH_CLASSIC_SHAPES.forEach(function (c) {
          html += '<path class="agc-continent-poly" d="' + c.d + '" fill="url(#continentVellum)" filter="url(#coastalHalo)" />';
          var fs = c.smallLabel ? "11.5px" : "20px";
          html += '<text class="agc-continent-label" x="' + c.lx + '" y="' + c.ly + '" style="font-size:' + fs + ';">' + c.name + '</text>';
        });
        // Weltenbaum Teldrassil (grünend im Jahr 25!)
        html += '<circle cx="215" cy="175" r="24" fill="#658c38" stroke="#365314" stroke-width="2" filter="url(#coastalHalo)"/>';
        // Kleine Felsen- & Gefängnisinseln sichtbar als Insel-Punkte im Meer
        var isles = [
          [1092, 418, 10], // Tol Barad
          [1072, 562, 7],  // Tol Dagor
          [1165, 494, 8],  // Wappenfall / Zul'Dare
          [456, 586, 9],   // Insel Alcaz
          [1035, 865, 11], // Plünderinsel
          [635, 795, 11]   // Tel'Abim
        ];
        isles.forEach(function (it) {
          html += '<circle cx="' + it[0] + '" cy="' + it[1] + '" r="' + it[2] + '" fill="#dfc798" stroke="#5c4022" stroke-width="1.5"/>';
        });
      }
      terrainLayer.innerHTML = html;
    }

    function renderRoutes() {
      var sheetKey = activeSheetKey();
      var html = "";
      (DATA.routes || []).forEach(function (r) {
        if (r.map_sheet !== sheetKey) return;
        var isNovel = r.type === "novel_questline";
        var isRoadOrRiver = r.type === "road_main" || r.type === "road_sub" || r.type === "mountain_pass" || r.type === "river_boat";
        var isShipOrTram = r.type === "official_ship" || r.type === "coastal_ship" || r.type === "prison_route" || r.type === "tram";

        if (isNovel && !state.showNovel) return;
        if (isRoadOrRiver && !state.showRoads) return;
        if (isShipOrTram && !state.showShips) return;

        var pts = r.waypoints.map(function (id) { return nodeById[id]; }).filter(Boolean);
        if (pts.length < 2) return;
        var d = pts.map(function (p, idx) { return (idx === 0 ? "M " : "L ") + p.x + "," + p.y; }).join(" ");

        if (r.type === "road_main") {
          html += '<path d="' + d + '" fill="none" stroke="#6b4423" stroke-width="3.2" opacity="0.82"/>';
        } else if (r.type === "road_sub" || r.type === "mountain_pass") {
          html += '<path d="' + d + '" fill="none" stroke="#78350f" stroke-width="2.2" stroke-dasharray="5 4" opacity="0.85"/>';
        } else if (r.type === "river_boat") {
          html += '<path d="' + d + '" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="3 5" opacity="0.9"/>';
        } else if (r.type === "official_ship") {
          html += '<path d="' + d + '" fill="none" stroke="#1d4ed8" stroke-width="2.3" stroke-dasharray="8 5" opacity="0.82"/>';
        } else if (r.type === "coastal_ship") {
          html += '<path d="' + d + '" fill="none" stroke="#0f766e" stroke-width="1.9" stroke-dasharray="4 4" opacity="0.82"/>';
        } else if (r.type === "prison_route") {
          html += '<path d="' + d + '" fill="none" stroke="#991b1b" stroke-width="2.0" stroke-dasharray="3 4" opacity="0.88"/>';
        } else if (r.type === "tram") {
          html += '<path d="' + d + '" fill="none" stroke="#b45309" stroke-width="2.5" stroke-dasharray="2 3" opacity="0.9"/>';
        } else if (r.type === "novel_questline") {
          html += '<path d="' + d + '" fill="none" stroke="#b91c1c" stroke-width="' + (3.2 / Math.sqrt(state.z)).toFixed(2) + '" stroke-dasharray="9 5" filter="url(#glowGold)" opacity="0.88"/>';
        }
      });
      routesLayer.innerHTML = html;
    }

    function getNodeColor(node) {
      if (node.category === "prison_or_pirate") return "#991b1b";
      if (node.category === "capital") return "#eab308";
      if (node.category === "novel_hub") return "#d97706";
      if (node.category === "port") return "#1d4ed8";
      if (node.category === "island") return "#0f766e";
      if (node.category === "dungeon" || node.category === "battle") return "#b91c1c";
      return "#4b5563";
    }

    function renderNodes() {
      var sheetKey = activeSheetKey();
      var html = "";
      var invScale = 1 / Math.pow(state.z, 0.65);

      (DATA.nodes || []).forEach(function (n) {
        if (n.map_sheet !== sheetKey) return;
        var col = getNodeColor(n);
        var isSel = n.id === state.selectedId;
        var baseR = n.category === "capital" ? 8.6 : (n.category === "novel_hub" || n.category === "prison_or_pirate" ? 7.4 : 6.2);
        var r = (baseR * invScale).toFixed(2);
        var showLbl = state.z >= (n.min_zoom || 0.7) || isSel;

        html += '<g class="agc-node-group" data-node-id="' + n.id + '">';
        if (isSel) {
          html += '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (baseR * invScale * 2.05).toFixed(2) + '" fill="none" stroke="#7f1d1d" stroke-width="' + (2.4 * invScale).toFixed(2) + '" />';
        }
        html += '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + r + '" fill="' + col + '" stroke="#fef3c7" stroke-width="' + (1.8 * invScale).toFixed(2) + '" />';
        if (showLbl) {
          var fs = Math.max(5.2, 11.4 * invScale).toFixed(2);
          var sw = Math.max(1.5, 3.2 * invScale).toFixed(2);
          var ly = n.label_pos === "below"
            ? (n.y + baseR * invScale + 13.5 * invScale).toFixed(2)
            : (n.y - baseR * invScale - 4.4 * invScale).toFixed(2);
          html += '<text class="agc-node-label" x="' + n.x + '" y="' + ly + '" text-anchor="middle" style="font-size:' + fs + 'px;stroke-width:' + sw + 'px;">' + n.name_de + "</text>";
        }
        html += "</g>";
      });
      nodesLayer.innerHTML = html;

      Array.prototype.forEach.call(nodesLayer.querySelectorAll(".agc-node-group"), function (el) {
        var nid = el.getAttribute("data-node-id");
        el.addEventListener("click", function (ev) {
          ev.stopPropagation();
          selectNode(nid, false);
        });
        el.addEventListener("mouseenter", function (ev) {
          var n = nodeById[nid];
          if (!n) return;
          tooltip.innerHTML =
            '<div class="wow-tt-title">' + n.name_de + "</div>" +
            '<div class="wow-tt-sub">' + n.zone + "</div>" +
            '<div style="color:#fde68a;font-size:11.5px;">' + n.status_classic + "</div>";
          tooltip.hidden = false;
          moveTooltip(ev);
        });
        el.addEventListener("mousemove", moveTooltip);
        el.addEventListener("mouseleave", function () { tooltip.hidden = true; });
      });
    }

    function moveTooltip(ev) {
      var rect = stage.getBoundingClientRect();
      tooltip.style.left = Math.min(rect.width - 290, Math.max(10, ev.clientX - rect.left + 16)) + "px";
      tooltip.style.top = Math.min(rect.height - 110, Math.max(10, ev.clientY - rect.top + 16)) + "px";
    }

    function renderWikiOverlay() {
      var W = DATA.travel_wiki || {};
      var modes = W.travel_modes || {};
      var regRoutes = W.regional_routes_stormwind_realm || [];
      var seaLines = W.maritime_lines_year_25 || [];
      var isles = W.reachable_islands_year_25 || [];
      var blocked = W.unreachable_in_year_25 || [];

      var html = '<h2>1. Verbindliche Reisegeschwindigkeiten (Maßstab ~1:30 · Jahr 25 Classic)</h2>' +
        '<table class="wow-wiki-table"><thead><tr><th>Fortbewegungsart</th><th>Schnitt</th><th>Tagesleistung</th></tr></thead><tbody>';
      Object.keys(modes).forEach(function (k) {
        var m = modes[k];
        var spd = m.fixed_minutes ? "Feste Schnelltrasse" : ("~" + m.km_per_hour + " km/h");
        var day = m.fixed_minutes ? ("~" + m.fixed_minutes + " Minuten") : ("~" + m.km_per_day + " km / Tag");
        html += "<tr><td><strong>" + m.label_de + "</strong></td><td>" + spd + "</td><td><strong>" + day + "</strong></td></tr>";
      });
      html += "</tbody></table>";

      var wikiPlaceNames = {
        goldshire: "Goldhain",
        northshire: "Abtei von Nordhain",
        stormwind: "Königsstadt Sturmwind",
        fargodeep_mine: "Tiefenschachtmine & Höfe",
        jasperlode_azora: "Jaspismine & Turm von Azora",
        eastvale: "Holzfällerlager Osttal",
        westbrook_hogger: "Weststromgarnison (Hogger)",
        sentinel_hill: "Späherkuppe (Westfall)",
        deadmines: "Mondbruch & Todesminen",
        westfall_lighthouse: "Westfall-Leuchtturm",
        lakeshire: "Seenhain (Rotkamm)",
        darkshire: "Dunkelhain (Dämmerwald)",
        raven_hill: "Rabenflucht",
        morgans_vigil: "Morgans Wacht (Brennende Steppe)"
      };
      html += "<h2>2. Feste Etappenzeiten im Königreich Sturmwind (Elwynn, Westfall, Rotkamm, Dämmerwald)</h2>" +
        '<table class="wow-wiki-table"><thead><tr><th>Strecke</th><th>Distanz</th><th>Zu Fuß (5er-Gruppe)</th><th>Mit Reitpferd</th><th>Straßen- &amp; Wegbeschaffenheit</th></tr></thead><tbody>';
      regRoutes.forEach(function (r) {
        var fromLbl = wikiPlaceNames[r.from] || r.from;
        var toLbl = wikiPlaceNames[r.to] || r.to;
        html += "<tr><td><strong>" + fromLbl + " ↔ " + toLbl + "</strong></td><td>~" + r.km + " km</td><td><strong>" + r.foot + "</strong></td><td><strong>" + r.mount + "</strong></td><td>" + r.road + "</td></tr>";
      });
      html += "</tbody></table>";

      html += "<h2>3. Schiffslinien, Küstenkutter, Flusskähne &amp; Gelegenheitsboote (Jahr 25)</h2>" +
        '<table class="wow-wiki-table"><thead><tr><th>Verbindung</th><th>Schiffstyp</th><th>Fahrtzeit</th></tr></thead><tbody>';
      seaLines.forEach(function (s) {
        html += "<tr><td><strong>" + s.name_de + "</strong></td><td>" + s.vessel + "</td><td><strong>" + s.duration + "</strong></td></tr>";
      });
      html += "</tbody></table>";

      html += "<h2>4. Alle im Jahr 25 per Schiff erreichbaren Inseln &amp; Gefängnisinseln</h2>" +
        '<table class="wow-wiki-table"><thead><tr><th>Insel / Archipel</th><th>Meer</th><th>Zustand &amp; Bedeutung im Jahr 25 (WoW Classic)</th></tr></thead><tbody>';
      isles.forEach(function (isl) {
        var b = isl.category === "prison_island"
          ? '<span class="wow-wiki-badge-prison">GEFÄNGNISINSEL</span> '
          : '<span class="wow-wiki-badge-island">ERREICHBAR</span> ';
        html += "<tr><td>" + b + "<strong>" + isl.name_de + "</strong></td><td>" + isl.sea_de + "</td><td>" + isl.status_year_25 + "</td></tr>";
      });
      html += "</tbody></table>";

      html += "<h2>5. Im Jahr 25 bewusst NICHT ansteuerbare Gebiete (Autoren-Sperrliste)</h2><ul>" +
        blocked.map(function (x) { return "<li><strong>" + x + "</strong></li>"; }).join("") +
        "</ul>";

      wikiOverlay.innerHTML = html;
    }

    function updateSheetVisibility() {
      btnRegion.classList.toggle("active", state.sheet === "stormwind_region");
      btnSea.classList.toggle("active", state.sheet === "azeroth_classic");
      btnWiki.classList.toggle("active", state.sheet === "wiki_view");

      var isWiki = state.sheet === "wiki_view";
      wikiOverlay.hidden = !isWiki;
      mapControls.style.display = isWiki ? "none" : "flex";
      banner.style.display = isWiki ? "none" : "block";
      hud.style.display = isWiki ? "none" : "block";
      if (isWiki) renderWikiOverlay();
    }

    function selectNode(id, centerCamera) {
      var n = nodeById[id];
      if (!n) return;
      state.selectedId = id;
      if (state.sheet !== "wiki_view" && n.map_sheet !== state.sheet) {
        state.sheet = n.map_sheet;
        state.x = n.x;
        state.y = n.y;
        state.z = 1.25;
      } else if (centerCamera) {
        state.x = n.x;
        state.y = n.y;
        if (state.z < 1.35) state.z = 1.65;
      }

      updateSheetVisibility();

      document.getElementById("detail-region").textContent = n.zone + " · Stand: Jahr 25 Classic";
      document.getElementById("detail-title").textContent = n.name_de;
      document.getElementById("detail-faction").textContent = n.status_classic;
      document.getElementById("detail-desc").textContent = n.desc_de || "";
      document.getElementById("detail-travel-notes").textContent = n.travel_hub_notes || "Über Land- oder Küstenwege angebunden.";

      document.getElementById("detail-npcs").innerHTML = (n.notable_npcs || []).map(function (p) {
        return '<span class="agc-npc-tag">' + p + "</span>";
      }).join("");

      var eps = n.agc_episodes || [];
      document.getElementById("detail-episodes").innerHTML = eps.length
        ? eps.map(function (ep) { return '<div class="wow-ep-card">🎙️ <strong>' + ep.title + "</strong></div>"; }).join("")
        : '<div style="font-size:12px;color:#5c4022;">Offener Schauplatz im Jahr-25-Kartenwerk – bereit für künftige Episoden!</div>';

      populatePlannerSelects();
      refreshMap();
    }

    function renderPlannerLine() {
      var a = nodeById[state.routeStartId];
      var b = nodeById[state.routeEndId];
      if (!a || !b || a.map_sheet !== activeSheetKey() || b.map_sheet !== activeSheetKey() || a.id === b.id) {
        plannerLayer.innerHTML = "";
        return;
      }
      plannerLayer.innerHTML = '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y +
        '" stroke="#15803d" stroke-width="' + (3.2 / Math.sqrt(state.z)).toFixed(2) + '" stroke-dasharray="6 4" />';
    }

    function populatePlannerSelects() {
      var sheetKey = activeSheetKey();
      var sheetNodes = (DATA.nodes || []).filter(function (n) { return n.map_sheet === sheetKey; });
      var opts = sheetNodes.map(function (n) {
        return '<option value="' + n.id + '">' + n.name_de + "</option>";
      }).join("");
      var prevS = selStart.value;
      var prevE = selEnd.value;
      selStart.innerHTML = opts;
      selEnd.innerHTML = opts;
      if (nodeById[prevS] && nodeById[prevS].map_sheet === sheetKey) {
        selStart.value = prevS;
      } else if (sheetNodes[0]) {
        selStart.value = sheetNodes[0].id;
      }
      if (nodeById[prevE] && nodeById[prevE].map_sheet === sheetKey) {
        selEnd.value = prevE;
      } else if (sheetNodes[Math.min(3, sheetNodes.length - 1)]) {
        selEnd.value = sheetNodes[Math.min(3, sheetNodes.length - 1)].id;
      }
      updateRouteCalculator();
    }

    function updateRouteCalculator() {
      var a = nodeById[selStart.value];
      var b = nodeById[selEnd.value];
      state.routeStartId = selStart.value;
      state.routeEndId = selEnd.value;
      renderPlannerLine();
      if (!a || !b) return;
      if (a.id === b.id) {
        routeOut.textContent = "Start und Ziel sind identisch (" + a.name_de + ").";
        return;
      }

      var dx = a.x - b.x;
      var dy = a.y - b.y;
      var raw = Math.sqrt(dx * dx + dy * dy);
      // Auf Blatt 1 (Regionskarte Sturmwind): 100 Einheiten ≈ 12,5 km Straßenmaßstab (inkl. Wegwindungen ×1.22)
      // Auf Blatt 2 (Weltkarte Azeroth): 100 Einheiten ≈ 410 km See-/Kontinentmaßstab
      var km = activeSheetKey() === "stormwind_region"
        ? Math.max(8, Math.round(raw * 0.125 * 1.22))
        : Math.max(35, Math.round(raw * 4.1));

      var modes = (DATA.travel_wiki && DATA.travel_wiki.travel_modes) || {};
      var modeKey = selMode.value;
      var m = modes[modeKey] || { label_de: "Fußmarsch", km_per_hour: 4.2, km_per_day: 30 };

      // Spezialfall Tiefenbahn Sturmwind <-> Eisenschmiede
      var pairStr = a.id + "|" + b.id;
      if (pairStr.indexOf("stormwind") !== -1 && pairStr.indexOf("ironforge") !== -1 && (modeKey === "deeprun_tram" || modeKey === "ocean_caravel")) {
        routeOut.innerHTML = "<strong>Verbindung:</strong> Die Tiefenbahn (Zwergen-Schnelltrasse)<br><strong>Reisedauer:</strong> <span style='color:#f4cf6d;font-weight:700;'>ca. 50 Minuten</span>";
        return;
      }

      // Auf der See- & Inselkarte prüfen, ob eine Insel oder Übersee-Passage involviert ist
      var needsShip = activeSheetKey() === "azeroth_classic" && (
        a.category === "island" || b.category === "island" ||
        a.category === "prison_or_pirate" || b.category === "prison_or_pirate" ||
        Math.abs(a.x - b.x) > 360 || a.id === "w_northrend_coast" || b.id === "w_northrend_coast"
      );
      var isLandMode = modeKey === "party_foot" || modeKey === "wagon" || modeKey === "mount" || modeKey === "courier_relay";
      if (needsShip && isLandMode) {
        var dCutter = Math.max(0.2, km / 180).toFixed(1);
        var dCaravel = Math.max(0.2, km / 240).toFixed(1);
        routeOut.innerHTML =
          "<strong>Seeweg (1:30 Maßstab):</strong> ca. " + km + " km über Wasser<br>" +
          "<span style='color:#f4cf6d;font-weight:700;'>⚓ Schiff erforderlich:</span> Küstenkutter ~<strong>" + dCutter + " Seetage</strong> · Karavelle ~<strong>" + dCaravel + " Seetage</strong>";
        return;
      }

      var hours = km / (m.km_per_hour || 4.2);
      var days = km / (m.km_per_day || 30);
      var durTxt = days < 0.75
        ? Math.max(1.0, hours).toFixed(1) + " Stunden"
        : days.toFixed(1) + (modeKey.indexOf("ship") !== -1 || modeKey.indexOf("cutter") !== -1 || modeKey.indexOf("caravel") !== -1 ? " Seetage" : " Reisetage");

      routeOut.innerHTML =
        "<strong>Strecke (1:30 Lore-Maßstab):</strong> ca. " + km + " km<br>" +
        "<strong>Dauer (" + m.label_de + "):</strong> <span style='color:#f4cf6d;font-weight:700;'>" + durTxt + "</span>";
    }

    function refreshMap() {
      renderGrid();
      renderTerrain();
      renderRoutes();
      renderNodes();
      renderPlannerLine();
      applyTransform();
    }

    // Pan & Zoom
    var dragging = false;
    var lastX = 0;
    var lastY = 0;
    stage.addEventListener("mousedown", function (e) {
      if (e.button !== 0 || state.sheet === "wiki_view") return;
      if (e.target.closest(".wow-map-controls") || e.target.closest(".agc-node-group")) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.classList.add("is-dragging");
    });
    window.addEventListener("mousemove", function (e) {
      if (!dragging) return;
      var rect = svg.getBoundingClientRect();
      var factor = Math.max(1600 / Math.max(1, rect.width), 1000 / Math.max(1, rect.height));
      state.x = Math.max(60, Math.min(1540, state.x - ((e.clientX - lastX) * factor) / state.z));
      state.y = Math.max(60, Math.min(940, state.y - ((e.clientY - lastY) * factor) / state.z));
      lastX = e.clientX;
      lastY = e.clientY;
      applyTransform();
    });
    window.addEventListener("mouseup", function () {
      dragging = false;
      stage.classList.remove("is-dragging");
    });

    stage.addEventListener("contextmenu", function (e) {
      if (state.sheet === "wiki_view") return;
      e.preventDefault();
      if (state.z > 1.45) {
        state.z = 1.05;
        state.x = 800;
        state.y = 500;
      } else if (state.sheet === "stormwind_region") {
        // Klassischer WoW-Rechtsklick aus der Regionskarte heraus -> auf die große Azeroth-Seekarte wechseln!
        state.sheet = "azeroth_classic";
        state.x = 820;
        state.y = 520;
        state.z = 0.98;
        selectNode("w_stormwind", false);
        return;
      }
      refreshMap();
    });

    stage.addEventListener("wheel", function (e) {
      if (state.sheet === "wiki_view") return;
      e.preventDefault();
      var delta = e.deltaY < 0 ? 1.18 : 0.85;
      state.z = Math.max(0.75, Math.min(5.5, state.z * delta));
      renderRoutes();
      renderNodes();
      renderPlannerLine();
      applyTransform();
    }, { passive: false });

    // Top Sheet Tabs
    btnRegion.addEventListener("click", function () {
      state.sheet = "stormwind_region";
      state.x = 740; state.y = 485; state.z = 1.08;
      selectNode("reg_goldshire", false);
    });
    btnSea.addEventListener("click", function () {
      state.sheet = "azeroth_classic";
      state.x = 820; state.y = 520; state.z = 0.98;
      selectNode("w_kul_tiras_boralus", false);
    });
    btnWiki.addEventListener("click", function () {
      state.sheet = "wiki_view";
      updateSheetVisibility();
      syncHashAndHud();
    });

    // Zoom & Quick Focus
    document.getElementById("btn-zoom-in").addEventListener("click", function () {
      state.z = Math.min(5.5, state.z * 1.28);
      refreshMap();
    });
    document.getElementById("btn-zoom-out").addEventListener("click", function () {
      state.z = Math.max(0.75, state.z / 1.28);
      refreshMap();
    });
    document.getElementById("btn-zoom-reset").addEventListener("click", function () {
      state.x = 780; state.y = 500; state.z = 1.0;
      refreshMap();
    });
    document.getElementById("btn-focus-elwynn").addEventListener("click", function () {
      state.sheet = "stormwind_region";
      state.x = 640; state.y = 370; state.z = 1.75;
      selectNode("reg_goldshire", false);
    });
    document.getElementById("btn-focus-prisons").addEventListener("click", function () {
      state.sheet = "azeroth_classic";
      state.x = 840; state.y = 540; state.z = 1.05;
      selectNode("w_tol_barad", false);
    });

    chkRoads.addEventListener("change", function () { state.showRoads = chkRoads.checked; renderRoutes(); });
    chkShips.addEventListener("change", function () { state.showShips = chkShips.checked; renderRoutes(); });
    chkNovel.addEventListener("change", function () { state.showNovel = chkNovel.checked; renderRoutes(); });

    document.getElementById("btn-set-route-start").addEventListener("click", function () {
      selStart.value = state.selectedId;
      updateRouteCalculator();
    });
    document.getElementById("btn-set-route-end").addEventListener("click", function () {
      selEnd.value = state.selectedId;
      updateRouteCalculator();
    });
    selStart.addEventListener("change", updateRouteCalculator);
    selEnd.addEventListener("change", updateRouteCalculator);
    selMode.addEventListener("change", updateRouteCalculator);

    document.getElementById("btn-copy-deeplink").addEventListener("click", function () {
      var btn = document.getElementById("btn-copy-deeplink");
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      var old = btn.textContent;
      btn.textContent = "✓ Kopiert";
      setTimeout(function () { btn.textContent = old; }, 1400);
    });

    searchInput.addEventListener("input", function () {
      var q = (searchInput.value || "").trim().toLowerCase();
      if (!q) { searchDropdown.hidden = true; return; }
      var hits = (DATA.nodes || []).filter(function (n) {
        return n.name_de.toLowerCase().indexOf(q) !== -1 ||
          n.zone.toLowerCase().indexOf(q) !== -1 ||
          (n.status_classic || "").toLowerCase().indexOf(q) !== -1 ||
          (n.notable_npcs || []).some(function (p) { return p.toLowerCase().indexOf(q) !== -1; });
      });
      searchDropdown.innerHTML = hits.length
        ? hits.slice(0, 12).map(function (h) {
            var tag = h.map_sheet === "stormwind_region" ? "Regionskarte" : "See-/Inselkarte";
            return '<div class="agc-search-item" data-hit="' + h.id + '"><strong>' + h.name_de + '</strong><span style="color:#fde68a;">' + tag + "</span></div>";
          }).join("")
        : '<div class="agc-search-item">Kein Ort gefunden</div>';
      searchDropdown.hidden = false;
      Array.prototype.forEach.call(searchDropdown.querySelectorAll("[data-hit]"), function (item) {
        item.addEventListener("click", function () {
          var id = item.getAttribute("data-hit");
          searchDropdown.hidden = true;
          searchInput.value = "";
          state.sheet = nodeById[id].map_sheet;
          selectNode(id, true);
        });
      });
    });

    // Init
    parseHash();
    updateSheetVisibility();
    selectNode(state.selectedId, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAtlas);
  } else {
    initAtlas();
  }
})();
