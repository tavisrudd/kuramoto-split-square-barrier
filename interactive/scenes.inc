<section id="split">
<div class="text"><div class="tag">01 · Starting configuration</div>
<h2>The middle pair separates about 40% farther</h2>
<p>Start with four phases a quarter-turn apart. Split A, B and C into pairs and leave W fixed. Solid blue tips mark the minus halves, hollow red tips the plus halves. The arcs show the separation in radians.</p>
<p>The separation at A and C is 2<i>s</i>. At B it is 2ω<i>s</i>, with ω ≈ 1.398. The slider illustrates the angles. The stability result applies for sufficiently small splitting.</p>
<a href="main.pdf#page=@page(sec:branch)">Split square · §2 ↗</a> · <a href="main.pdf#page=@page(part:rotations)">Rotation coordinates ↗</a></div>
<figure class="plate"><div class="label">Phase angles <i>prescribed branch</i></div>
<svg viewBox="0 0 410 276" id="phases" role="img" aria-label="Phase vectors of three split pairs and one unsplit corner"></svg>
<label>Splitting <i>s</i> <input id="s" type="range" min="0" max="180" value="115"><output id="sval"></output></label>
<figcaption id="separation"></figcaption>
</figure>
</section>
<section id="pass">
<div class="text"><div class="tag">02 · The lower and upper bounds</div>
<h2>Adjusting the third rotation halves the crossing cost</h2>
<p>Move the red point along <i>u</i> = <i>v</i> = λ. The dashed circle marks <i>u</i>² + <i>v</i>² = 2. The lower graph compares the two choices on the same scale. The dashed curve shows the other choice.</p>
<p data-adjusted>With <i>w</i> = −<i>uv</i> the least cost is <i>f</i> = <i>u</i>² + <i>v</i>² − <i>u</i>²<i>v</i>². Inside the circle, <i>f</i> ≥ (<i>u</i>² + <i>v</i>²)/2. Reaching negative energy requires crossing the circle. On it, <i>f</i> = 1 + (<i>u</i>² − 1)². Only the four corners cost 1.</p>
<p data-fixed hidden>With <i>w</i> = 0 the cost is <i>u</i>² + <i>v</i>². The blue level-one curve is a circle. Every point on the dashed circle costs 2. Along the diagonal, 2λ² keeps increasing. There is no saddle in this slice.</p>
<p>In the seven-phase problem, every nearly optimal escape first meets the boundary close to one of the four passes after rescaling. Which pass it approaches can vary.</p>
<a href="main.pdf#page=@page(part:contact)">Where nearly optimal paths must pass · §3 ↗</a></div>
<figure class="plate"><div class="label">Rescaled rotations <i>limiting cost</i></div>
<div class="toggle"><button id="free" aria-pressed="true">Let w adjust</button><button id="fixed" aria-pressed="false">Hold w at zero</button></div>
<label>λ <input id="lambda" type="range" min="0" max="150" value="100"><output id="lval"></output></label>
<div id="cost" aria-live="polite"></div>
<svg viewBox="0 0 410 326" id="well" role="img"></svg>
<svg viewBox="0 0 410 218" id="profile" role="img"></svg>
<figcaption id="crossing"></figcaption></figure>
</section>
<section id="sync">
<div class="text"><div class="tag">03 · Beyond the local approximation</div>
<h2>The four centres meet below the starting energy</h2>
<p>After the energy first drops below its starting value, the curved path <i>w</i> = −λ² brings the three physical rotations to comparable sizes. The energy stays below its starting value as the proof joins this path to the final straight segment.</p>
<p>On that segment, keep W fixed. Turn A, B and C by −θ, −2θ and −3θ. The C-to-W difference changes by −3θ. At 90° all four centres coincide.</p>
<a href="main.pdf#page=@page(part:continuation)">Continuation · §3 ↗</a> · <a href="main.pdf#page=@page(sec:cayley)">Formula and endpoint ↗</a></div>
<figure class="plate"><div class="label">Four corner centres <i>outer ray at s = t = 0</i></div>
<svg viewBox="0 0 410 247" id="clocks" role="img" aria-label="Four phase arrows rotate into alignment above a descending energy curve"></svg>
<label><span>Angle θ</span> <input id="theta" type="range" min="0" max="90" value="44"><output id="tval"></output></label>
<figcaption>The normalized energy change is −sin³θ. It equals −√2/4 at 45° and −1 at 90°. For small positive splitting, a final adjustment brings the seven groups together.</figcaption></figure>
</section>
<section id="cayley">
<div class="text"><div class="tag">04 · The critical level</div>
<h2>Each pass singles out one of four differences</h2>
<p>The critical surface is a Cayley cubic. Its four nodes project to the corners of the square. At each pass two rotations have magnitude 1 and the third equals minus their product.</p>
<p>States 5 and 6 agree on exactly four oscillators in the ten-oscillator comparison. Each sign row shown here identifies one of those oscillators across all six binary states.</p>
<p><a href="main.pdf#page=@page(sec:cayley)">Four passes · §4 ↗</a> · <a href="main.pdf#page=@page(sec:appendix)">Sign partitions · Appendix A ↗</a></p>
<a href="../math-papers-summary/paper/conference-noise-metastability/read/">Ten oscillators →</a> ·
<a href="../math-papers-summary/paper/skewness-k3/">Sample skewness →</a></div>
<figure class="plate" id="saddles"></figure></section>
<section id="orbit">
<div class="text"><div class="tag">05 · What skewness measures</div>
<h2>The orbit leaves in a different direction</h2>
<p>Blue follows one orbit of the unsplit 8<i>m</i>-oscillator network, with W as phase reference. Red shows a geometric comparison along <i>x</i> = <i>y</i> = <i>b</i>, <i>z</i> = −<i>b</i>. The full split-state escape also includes a curved segment.</p>
<p>Both have <i>x</i> = <i>y</i> = <i>b</i>. On the orbit, cos <i>z</i> = cos² <i>b</i>. As <i>b</i> approaches zero, <i>z</i>/<i>b</i> approaches −√2 on the orbit and equals −1 on the straight path. Both approach synchrony. The orbit takes infinite time to reach it.</p>
<p>Halving a small initial displacement roughly doubles the time to reach a fixed angle on this orbit. The random starts in Townsend, Stillman and Strogatz’s Figure 3 raise a separate question.</p>
<a href="main.pdf#page=@page(part:orbit)">The invariant curve and the escape time · §5 ↗</a></div>
<figure class="plate"><div class="label">Orbit and straight path <i>unsplit square</i></div>
<svg viewBox="0 0 410 315" id="routes" role="img" aria-label="Four clocks compare the actual orbit to the straight escape path. Their ratios z over b start at minus root two and minus one and converge to minus one."></svg>
<label><span>Angle <i>b</i></span> <input id="angle" type="range" min="0" max="90" value="48"><output id="bval"></output></label>
<figcaption id="ratio" aria-live="polite"></figcaption></figure>
</section>
