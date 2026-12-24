// "The Workshop" drawn as one thin line, for Footer v06: a geometric monoline made of straight strokes and circle
// arcs, written as two continuous strokes, one per word. Every letter leaves from its foot on the baseline and the
// next one is entered with the same curve, rising into it; where a hand would go back over a stroke (a T's bar, an
// r's stem) the line retraces it, which can't be seen at rest. The p's tail ends in a short level stroke, the
// signature's full stop. Units: baseline at y 200, small letters 104 to 200, capitals and ascenders from 60, the p's
// tail to 250. Drawn here by hand, no font.
export const drawnName = {
  viewBox: '-8 52 1260 222',
  d: [
    // The: T, on into h, on into e
    'M0 60 H84 H42 V200 C52 200 110 180 110 150 V60 V200 V150 A46 46 0 0 1 202 150 V200',
    'C212 200 228 182 228 152 H324 A48 48 0 1 0 310 186',
    // Workshop: W, back down its last stroke and on into o
    'M400 60 L430 200 L460 60 L490 200 L520 60 L490 200 C500 200 546 182 546 152',
    // o, once round, then on from its foot into r
    'A48 48 0 1 1 642 152 A48 48 0 1 1 546 152 A48 48 0 0 0 594 200 C604 200 668 182 668 150',
    // r: up its stem, its shoulder, back down, on into k
    'V104 V150 A46 46 0 0 1 714 104 A46 46 0 0 0 668 150 V200 C678 200 734 182 734 150',
    // k: up its stem, its arm and leg, then along the baseline into the s, written from its foot up
    'V60 V162 L790 104 L752 144 L794 200 C798 204 816 200 834 200',
    'C856 200 882 194 882 177 C882 162 868 156 852 152 C838 148 824 143 824 127 C824 113 836 104 852 104 C864 104 874 108 880 118',
    // from the s's top on into h, then from its foot into o
    'C890 134 908 136 908 150 V60 V200 V150 A46 46 0 0 1 1000 150 V200 C1010 200 1026 182 1026 152',
    // o, once round, then on from its foot into p
    'A48 48 0 1 1 1122 152 A48 48 0 1 1 1026 152 A48 48 0 0 0 1074 200 C1084 200 1148 182 1148 152',
    // p: its bowl, up its stem, down to its tail, and the level stroke that ends the name
    'A48 48 0 1 1 1244 152 A48 48 0 1 1 1148 152 V104 V250 C1148 260 1156 266 1168 266 H1244',
  ].join(' '),
}
