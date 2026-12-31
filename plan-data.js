const W=[
{"d":"2026-12-31","l":"Thu Dec 31","n":"French Day 1 · Evening (1h 15m)","b":[{"t":"8:30–9:00 p.m.","c":[20]},{"t":"9:00–9:45 p.m.","c":[60]}]},
{"d":"2027-01-02","l":"Sat Jan 2","n":"French Day 2 & 3 (2h)","b":[{"t":"1:30–2:10 p.m. · Day 2","c":[62]},{"t":"2:10–2:40 p.m. · Day 2","c":[44]},{"t":"6:00–6:50 p.m. · Day 3","c":[85]}]},
{"d":"2027-01-03","l":"Sun Jan 3","n":"French Day 4 · Afternoon (1h 15m)","b":[{"t":"12:30–1:15 p.m.","c":[22]},{"t":"1:15–1:45 p.m.","c":[54]}]}];

// Shared by plan.html and index.html: where each chapter lands today.
// done(n) -> true when chapter n is fully ticked; M = manual moves; T = today 'YYYY-MM-DD'.
function planEff(done, M, T) {
  const days = W.map(d => d.d), first = days[0], last = days[days.length - 1];
  const orig = {};
  W.forEach(d => d.b.forEach(b => (b.c || []).forEach(n => orig[n] = d.d)));
  const eff = {};
  Object.keys(orig).forEach(n => {
    let d = M[n] || orig[n];
    if (d < T && !done(+n)) d = T;
    if (d < first) d = first;
    if (d > last) d = last;
    if (!days.includes(d)) d = days.find(x => x >= d) || last;
    eff[n] = d;
  });
  return { eff, orig, days };
}
