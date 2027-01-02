// Full 28.5 s reel, built natively in EffectCraft. RTL text is real shaped text layers (no images of text).
var D = "__DIR__", W = 1080, H = 1920, FPS = 30, T = 28.5;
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
var c = app.project.items.addComp("Cashback reel", W, H, 1, T, FPS);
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
  var st = se.property("ADBE Text Percent Start"); for (var i = 0; i < times.length; i++) { st.setValueAtTime(times[i] - .06, i / n * 100); st.setValueAtTime(Math.min(times[i] + .14, i + 1 < times.length ? times[i + 1] - .07 : 1e9), (i + 1) / n * 100); } }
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

function out(l, t) { var o = P(l, "o"); if (!o.numKeys) o.setValueAtTime(t - .2, 100); else o.setValueAtTime(t - .2, 100); o.setValueAtTime(t, 0); l.outPoint = t; }
function line(s, size, col, pos, t, e, font) { var l = text(c, s, size, col, pos, null, font); l.name = "TXT " + s; fade(l, t); out(l, e); return l; }
function wline(s, size, col, pos, times, e) { var l = text(c, s, size, col, pos); l.name = "TXT " + s; glow(l, 30, 200, [0, 0, 0]); wordsIn(l, times, times.length); l.inPoint = times[0] - .1; P(l, "o").setValueAtTime(e - .2, 100); P(l, "o").setValueAtTime(e, 0); l.outPoint = e; return l; }
var PX = "IBMPlexSansArabic-Regular", SOFT = [.85, .89, .96], GR = [.314, .863, .471];
var n1 = line("إجمالي تراكمي تقريبي ويشمل تحويلًا يدويًا", 42, SOFT, [540, 1290], 6.6, 8.85, PX), n2 = line("والصورة تعرض جزءًا من الدفعات فقط", 42, SOFT, [540, 1350], 6.6, 8.85, PX);
out(num, 8.85); out(kd, 8.85); out(sub, 8.85);

// scene 4 (8.8–14.5): their risk / my commission, real payouts scrolling
var card2 = app.project.items.addComp("card scroll", 940, 900, 1, T, FPS); card2.layers.addSolid([1, 1, 1], "white", 940, 900, 1, T);
var sc = card2.layers.add(iPay); P(sc, "p").setValue([470, 450]); P(sc, "s").setValue([88, 88, 100]); P(sc, "a").setValueAtTime(8.7, [508, 1250]); P(sc, "a").setValueAtTime(14.7, [508, 3600]);
var f2 = rrect(c, "card2 frame", 948, 908, 52, [540, 1010], [1, 1, 1], LB, 6); glow(f2, 90, 120, LB); var d2 = c.layers.add(card2); P(d2, "p").setValue([540, 1010]);
var m2 = rrect(c, "card2 matte", 940, 900, 48, [540, 1010], [1, 1, 1]); d2.setTrackMatte(m2, TrackMatteType.ALPHA);
var g2 = [f2, d2, m2]; for (var i = 0; i < 3; i++) { g2[i].inPoint = 8.7; g2[i].outPoint = 14.75; keys(P(g2[i], "p"), [[8.72, [540, 2450]], [9.2, [540, 1010]], [14.4, [540, 1010]], [14.75, [540, 2450]]], 75); }
wline("هذيل تداولوا", 92, INK, [540, 340], [9.0, 9.32], 12.35); wline("والمخاطرة كانت من فلوسهم", 68, INK, [540, 465], [10.2, 10.88, 11.2, 11.32], 12.35);
wline("وأنا شاركتهم", 92, INK, [540, 340], [12.44, 13.0], 14.5); var co = wline("من عمولتي", 110, CY, [540, 475], [13.48, 13.64], 14.5);

// scene 5 (14.6–17.75): people, not rows
var per = app.project.items.addComp("person", 160, 160, 1, T, FPS);
var bd = rrect(per, "body", 112, 100, 50, [80, 138], [.122, .271, .565], LB, 5), hd = rrect(per, "head", 62, 62, 31, [80, 48], [.122, .271, .565], LB, 5), dt = rrect(per, "paid dot", 26, 26, 13, [122, 26], GR); 
for (var q = 0; q < 15; q++) { var pe = c.layers.add(per), t0 = 14.72 + q * .09; pe.name = "person " + (q + 1); P(pe, "p").setValue([900 - (q % 5) * 180, 560 + Math.floor(q / 5) * 205]); fade(pe, t0); pop(pe, t0, 40); out(pe, 17.75); }
wline("لأن اللي تحت وكالتي", 84, INK, [540, 1230], [14.7, 14.98, 15.18, 15.5], 17.75); wline("مو مجرد رقم", 130, CY, [540, 1400], [16.46, 16.62, 17.1], 17.75);

// scene 6 (17.8–22.8): 60% of my IB commission
wline("وإنت بعد", 100, INK, [540, 440], [17.9, 18.22], 22.85); wline("أردّ لك", 76, INK, [540, 570], [18.82, 19.13], 22.85);
var pc = text(c, "60%", 330, CY, [540, 850]); pc.name = "NUM 60%"; glow(pc, 90, 190); fade(pc, 19.2); pop(pc, 19.2, 60); out(pc, 22.85);
wline("من عمولتي", 92, INK, [540, 980], [20.06, 20.22], 22.85);
var bl = line("الناتجة عن تداولك", 50, SOFT, [540, 1090], 20.52, 22.85, "Tajawal-Bold");
var b0 = rrect(c, "bar 100", 860, 100, 50, [540, 1180], [.122, .271, .565], LB, 4); fade(b0, 20.58); out(b0, 22.85);
var b6 = rrect(c, "bar 60", 516, 88, 44, [708, 1180], CY); P(b6, "a").setValue([258, 0]); P(b6, "p").setValue([966, 1180]); keys(P(b6, "s"), [[21.1, [0, 100, 100]], [21.7, [100, 100, 100]]], 85); b6.inPoint = 21.1; out(b6, 22.85);
var b6t = line("60%", 50, NAVY, [885, 1196], 21.7, 22.85), b7t = line("لك كاش باك", 50, NAVY, [675, 1196], 21.7, 22.85), b4t = line("40%", 46, INK, [280, 1196], 21.7, 22.85);
line("من عمولتي كشريك، مو من ربحك أو خسارتك", 42, SOFT, [540, 1310], 20.9, 22.85, PX); line("ولا يعوّض مخاطر التداول", 42, SOFT, [540, 1368], 20.9, 22.85, PX);

// scene 7 (22.9–28.5): CTA + logo
var lg = c.layers.add(iLogo), lk = 440 / iLogo.width * 100; P(lg, "s").setValue([lk, lk, 100]); P(lg, "p").setValue([540, 440]); fade(lg, 26.0);
wline("اكتب", 130, INK, [540, 800], [23.0], 99); var kb = text(c, "كاش باك", 230, CY, [540, 1020]); kb.name = "TXT كاش باك"; glow(kb, 80, 190); fade(kb, 23.3); pop(kb, 23.3, 70);
var ar = c.layers.addShape(); ar.name = "arrow"; var ag = ar.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
function pth(v) { var s = new Shape(); s.vertices = v; s.closed = false; ag.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(s); } pth([[0, -48], [0, 48]]); pth([[-40, 10], [0, 50], [40, 10]]);
var as = ag.addProperty("ADBE Vector Graphic - Stroke"); as.property("ADBE Vector Stroke Color").setValue(CY); as.property("ADBE Vector Stroke Width").setValue(13); as.property("ADBE Vector Stroke Line Cap").setValue(2); as.property("ADBE Vector Stroke Line Join").setValue(2);
P(ar, "p").setValue([540, 1170]); P(ar, "p").expression = "[value[0], value[1] + 12*Math.sin(time*6)]"; fade(ar, 23.8);
wline("بالكومنت وأدزّ لك الطريقة", 74, INK, [540, 1340], [23.84, 24.6, 24.88, 25.04], 99);
var rk = text(c, "التداول ينطوي على مخاطر عالية وقد تخسر رأس مالك", 40, SOFT, [540, 1450], null, PX); rk.name = "TXT risk"; fade(rk, 25.6);
c.layers.add(iMix);
var bad = []; for (var i = 1; i <= c.numLayers; i++) { var l = c.layer(i); if (/^(TXT|NUM)/.test(l.name)) { var r = l.sourceRectAtTime(l.outPoint - .5, false); if (r.width > 940) bad.push(l.name + " " + Math.round(r.width)); } }
writeLn("layers " + c.numLayers + " too wide: " + JSON.stringify(bad));
