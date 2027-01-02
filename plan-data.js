const W=[
{"d":"2027-01-02","l":"Sat Jan 2","n":"Top 5 Sprint · Part 1 (2h 05m)","b":[{"t":"#1 · Next class continues from it (50 min)","c":[85]},{"t":"#2 · B1 uses it all the time (45 min)","c":[60]},{"t":"#3 · Short, B1 assumes you know it (30 min)","c":[20]}]},
{"d":"2027-01-03","l":"Sun Jan 3","n":"Top 5 Sprint · Part 2 (1h 20m)","b":[{"t":"#4 · COD & COI basics in one chapter (40 min)","c":[62]},{"t":"#5 · Speaking is your weakest area (40 min)","c":[67]}]}];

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
