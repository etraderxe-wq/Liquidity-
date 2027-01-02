// 8 s Arabic / sync test, built natively in EffectCraft. RTL text is real shaped text layers (no images of text).
var D = "__DIR__", W = 1080, H = 1920, FPS = 30, T = 8;
var INK = [.988, .988, .988], CY = [.576, .976, 1], LB = [.341, .631, .937], NAVY = [0, .02, .102];
function imp(f) { return app.project.importFile(new ImportOptions(new File(D + "/assets/" + f))); }
var iBg = imp("bg.png"), iPay = imp("payouts_crop.png"), iLogo = imp("logo.png"), iMix = imp("mix.wav");
function tr(l) { return l.property("ADBE Transform Group"); }
function P(l, n) { return tr(l).property({ a: "ADBE Anchor Point", p: "ADBE Position", s: "ADBE Scale", o: "ADBE Opacity" }[n]); }
function keys(pr, ks, inf) { for (var i = 0; i < ks.length; i++) pr.setValueAtTime(ks[i][0], ks[i][1]);
  var n = (pr.matchName == "ADBE Scale") ? 3 : 1; 
  for (var j = 1; j <= pr.numKeys; j++) { var a = [], b = []; for (var d = 0; d < n; d++) { a.push(new KeyframeEase(0, inf || 75)); b.push(new KeyframeEase(0, 30)); } pr.setTemporalEaseAtKey(j, a, b); } }
function text(c, s, size, col, pos, just, font) { var l = c.layers.addText(s), st = l.property("ADBE Text Properties").property("ADBE Text Document"), d = st.value;
  d.font = font || "Tajawal-Black"; d.fontSize = size; d.applyFill = true; d.fillColor = col; d.applyStroke = false; d.tracking = 0; d.justification = just || ParagraphJustification.CENTER_JUSTIFY;
  st.setValue(d); P(l, "p").setValue(pos); return l; }
function glow(l, rad, op, col) { var g = l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow"); g.property(1).setValue(col || CY); g.property(2).setValue(op); g.property(4).setValue(0); g.property(5).setValue(rad); return g; }
function rrect(c, name, w, h, r, pos, fill, stroke, sw) { var l = c.layers.addShape(); l.name = name; var g = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
  var q = g.addProperty("ADBE Vector Shape - Rect"); q.property("ADBE Vector Rect Size").setValue([w, h]); q.property("ADBE Vector Rect Roundness").setValue(r);
  if (stroke) { var s = g.addProperty("ADBE Vector Graphic - Stroke"); s.property("ADBE Vector Stroke Color").setValue(stroke); s.property("ADBE Vector Stroke Width").setValue(sw); }
  if (fill) { var f = g.addProperty("ADBE Vector Graphic - Fill"); f.property("ADBE Vector Fill Color").setValue(fill); } P(l, "p").setValue(pos); return l; }
function fade(l, a, b) { keys(P(l, "o"), b === undefined ? [[a, 0], [a + .2, 100]] : [[a, 0], [a + .2, 100], [b - .2, 100], [b, 0]]); }
function pop(l, t, from) { keys(P(l, "s"), [[t, [from, from, 100]], [t + .45, [100, 100, 100]]], 90); }

// ── sheet: cropped screenshot (status + paid amount only) + highlights
var sheet = app.project.items.addComp("sheet", 1016, 4240, 1, T, FPS); sheet.layers.add(iPay);
var hs = rrect(sheet, "HL status", 330, 190, 40, [194, 376], null, [.224, .467, .835], 10); fade(hs, 1.25, 2.2);
var ha = rrect(sheet, "HL amount", 470, 190, 40, [752, 376], null, [.224, .467, .835], 10); fade(ha, 2.2);
// ── card: camera move over the sheet
var card = app.project.items.addComp("card", 940, 900, 1, T, FPS); card.layers.addSolid([1, 1, 1], "white", 940, 900, 1, T);
var sh = card.layers.add(sheet); P(sh, "p").setValue([470, 450]);
keys(P(sh, "a"), [[0, [508, 800]], [.55, [508, 760]], [1.25, [260, 376]], [1.95, [290, 376]], [2.3, [700, 376]], [3.0, [715, 400]]]);
keys(P(sh, "s"), [[0, [60, 60, 100]], [.55, [64, 64, 100]], [1.25, [150, 150, 100]], [1.95, [156, 156, 100]], [2.3, [150, 150, 100]], [3.0, [158, 158, 100]]]);

// ── main
var c = app.project.items.addComp("Cashback test 8s", W, H, 1, T, FPS);
var bg = c.layers.add(iBg); keys(P(bg, "s"), [[0, [100, 100, 100]], [T, [108, 108, 100]]], 30);
// scene 1 (0–3)
var fr = rrect(c, "card frame", 948, 908, 52, [540, 1010], [1, 1, 1], LB, 6); glow(fr, 90, 120, LB);
var cd = c.layers.add(card); P(cd, "p").setValue([540, 1010]); var mt = rrect(c, "card matte", 940, 900, 48, [540, 1010], [1, 1, 1]); cd.setTrackMatte ? cd.setTrackMatte(mt, TrackMatteType.ALPHA) : (cd.trackMatteType = TrackMatteType.ALPHA);
var s1 = [fr, cd, mt]; for (var i = 0; i < 3; i++) { s1[i].outPoint = 3.05; keys(P(s1[i], "p"), [[0, [540, 1060]], [.5, [540, 1010]], [2.72, [540, 1010]], [3.05, [540, 2450]]], 60); }
function wordsIn(l, times, n) { // one text layer, revealed word by word in logical (RTL reading) order
  var an = l.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator"), pr = an.property("ADBE Text Animator Properties");
  pr.addProperty("ADBE Text Opacity").setValue(0); pr.addProperty("ADBE Text Position 3D").setValue([0, 46, 0]);
  var se = an.property("ADBE Text Selectors").addProperty("ADBE Text Selector"), ad = se.property("Advanced");
  ad.property("Based On").setValue(3);
  var st = se.property("ADBE Text Percent Start"); for (var i = 0; i < times.length; i++) { st.setValueAtTime(times[i] - .06, i / n * 100); st.setValueAtTime(times[i] + .14, (i + 1) / n * 100); } }
var h1 = text(c, "هذيل مو مجرد أرقام", 98, INK, [540, 420]); h1.name = "TXT هذيل مو مجرد أرقام"; h1.outPoint = 3.0; glow(h1, 30, 200, [0, 0, 0]); wordsIn(h1, [.63, 1.03, 1.19, 1.59], 4); keys(P(h1, "o"), [[2.72, 100], [2.95, 0]]);
// scene 2 (3–5)
var h2 = text(c, "هذيل", 180, INK, [540, 800]), h3 = text(c, "عملائي", 250, CY, [540, 1090]);
h2.name = "TXT هذيل"; h3.name = "TXT عملائي"; glow(h3, 70, 190); fade(h2, 2.96, 5.0); fade(h3, 3.5, 5.0); pop(h2, 2.96, 78); pop(h3, 3.5, 70); h2.outPoint = h3.outPoint = 5.0;
// scene 3 (5–8)
var num = text(c, "1,574", 270, CY, [645, 960]); num.name = "NUM 1,574"; num.property("ADBE Text Properties").property("ADBE Text Document").expression =
  "var v=Math.round(ease(time,5.02,6.0,0,1574)); var s=''+v; v>=1000 ? s.slice(0,-3)+','+s.slice(-3) : s;";
glow(num, 80, 190); fade(num, 4.98); keys(P(num, "s"), [[4.98, [80, 80, 100]], [5.4, [100, 100, 100]], [5.98, [100, 100, 100]], [6.06, [109, 109, 100]], [6.4, [100, 100, 100]]]);
var kd = text(c, "د.ك", 110, INK, [232, 960]); kd.name = "TXT د.ك"; fade(kd, 5.05);
var sub = text(c, "إجمالي الكاش باك المدفوع تقريبًا", 58, INK, [540, 1150], null, "Tajawal-Bold"); sub.name = "TXT إجمالي"; fade(sub, 6.2); keys(P(sub, "p"), [[6.2, [540, 1190]], [6.6, [540, 1150]]], 90); glow(sub, 26, 200, [0, 0, 0]);
var lg = c.layers.add(iLogo); var k = 300 / iLogo.width * 100; P(lg, "s").setValue([k, k, 100]); P(lg, "p").setValue([540, 1430]); fade(lg, 6.4);
c.layers.add(iMix); c.openInViewer && c.openInViewer();
writeLn("layers " + c.numLayers + " rect1574=" + JSON.stringify(num.sourceRectAtTime(6.5, false)) + " h1=" + JSON.stringify(h1.sourceRectAtTime(2.5, false)) + " sub=" + JSON.stringify(sub.sourceRectAtTime(7, false)) + " kd=" + JSON.stringify(kd.sourceRectAtTime(7, false)));
