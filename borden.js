// Britse verkeersborden (TSRGD, snelheden in mijlen per uur).
function teken(g, k, { circ, rr, tri, tx, man, bike, vlak, BL, RD }) {
  const kader = (y, h) => { rr(6, y, 244, h, 10, '#111'); rr(10, y + 4, 236, h - 8, 7, '#fff'); };
  const snel = (n, y = 0) => { circ(120, RD); circ(92, '#fff'); tx(n, 140 + y, 122, '#111'); };
  switch (k) {
    case 'a30': return (snel('20'), true);
    case 'a50': return (snel('30'), true);
    case 'b1':
      circ(120, '#fff'); g.save(); g.beginPath(); g.arc(128, 128, 112, 0, 7); g.clip();
      vlak('#111', [28, 206], [50, 228], [228, 50], [206, 28]); g.restore(); return true;
    case 'b6': tri(112, false, RD); tri(70, false, '#fff'); tx('GIVE', 100, 30, '#111'); tx('WAY', 130, 30, '#111'); return true;
    case 'zone30': case 'z30e':
      rr(30, 4, 196, 248, 10, '#fff'); g.save(); g.translate(28, -10); g.scale(0.78, 0.78); snel('20'); g.restore(); tx('ZONE', 218, 46, '#111'); return true;
    case 'l2': tri(118, true, RD); tri(80, true, '#fff'); man(128, 142, 0.72, '#111'); return true;
    case 'g12': circ(120, '#fff'); circ(115, BL); man(128, 78, 0.8); bike(128, 174, 1.15); return true;
    case 'ob54': kader(74, 108); tx('Except', 108, 44, '#111'); tx('cycles', 152, 44, '#111'); return true;
  }
}
export const borden = { teken };
