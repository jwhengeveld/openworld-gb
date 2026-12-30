// Het Verenigd Koninkrijk: links rijden, snelheden in mijlen, wit kenteken voor en geel achter, en hulpdiensten met een dambord. Wat elk veld doet staat in docs/LANDEN.md.

/** tekent bord k; geeft niets terug als het bord hetzelfde is als in de rest van de wereld. Zelf getekend naar de officiële vorm */
function teken(g, k, { circ, rr, tri, tx, man, bike, vlak, BL, RD }) {
  const kader = (y, h) => {
    rr(6, y, 244, h, 10, '#111');
    rr(10, y + 4, 236, h - 8, 7, '#fff');
  };
  const snel = (n, y = 0) => {
    circ(120, RD);
    circ(92, '#fff');
    tx(n, 140 + y, 122, '#111');
  };
  switch (k) {
    case 'a30':
      return (snel('20'), true);
    case 'a50':
      return (snel('30'), true);
    case 'b1': // de gewone maximumsnelheid
      circ(120, '#fff');
      g.save();
      g.beginPath();
      g.arc(128, 128, 112, 0, 7);
      g.clip();
      vlak('#111', [28, 206], [50, 228], [228, 50], [206, 28]);
      g.restore();
      return true;
    case 'b6':
      tri(112, false, RD);
      tri(70, false, '#fff');
      tx('GIVE', 100, 30, '#111');
      tx('WAY', 130, 30, '#111');
      return true;
    case 'zone30':
    case 'z30e':
      rr(30, 4, 196, 248, 10, '#fff');
      g.save();
      g.translate(28, -10);
      g.scale(0.78, 0.78);
      snel('20');
      g.restore();
      tx('ZONE', 218, 46, '#111');
      return true;
    case 'l2':
      tri(118, true, RD);
      tri(80, true, '#fff');
      man(128, 142, 0.72, '#111');
      return true;
    case 'g12':
      circ(120, '#fff');
      circ(115, BL);
      man(128, 78, 0.8);
      bike(128, 174, 1.15);
      return true;
    case 'ob54':
      kader(74, 108);
      tx('Except', 108, 44, '#111');
      tx('cycles', 152, 44, '#111');
      return true;
  }
}

export default {
  id: 'gb',
  rijdt: 'links',
  borden: { teken },
  kenteken: { vlak: '#f3f3f0', achter: '#f2c21c', letter: '#101010', patronen: ['LLDD LLL'] },
  lichten: { paal: '#8f9396', kast: '#17181a', schild: '#17181a', rand: '#e6e6e2', knop: '#e1bf27' },
  naambord: { vlak: '#f5f5f2', letter: '#111111', rand: '#111111', kapitaal: true },
  politie: { lak: '#f4f5f6', blok: ['#0b3fa0', '#e6ef2e'], woord: 'POLICE', letter: '#0b3fa0', woordVlak: '#f4f5f6' },
  ambulance: { lak: '#f0dc1e', woord: 'AMBULANCE', letter: '#00703c', blok: ['#00843d', '#f0dc1e'], nummer: '999' },
};
