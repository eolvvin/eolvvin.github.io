// data-home.js
// Home page: showcase of the current primary paper (Emergence: 1c15)

function generateHome() {
    const crt = document.body.classList.contains('crt-mode');
    const p = PRIMARY_PAPER;

    return `
<div class="paper-hero">
    <div class="paper-kicker">${crt ? 'PRIMARY PAPER :: EMERGENCE 1C15' : 'Primary paper · Emergence: 1c15'}</div>
    <h1>Waves, the Universe<br>and Everything</h1>
    <div class="paper-subtitle">${p.subtitle}</div>
    <div class="paper-meta">${p.author} &middot; ${p.date} &middot; <a href="${p.url}" target="_blank" rel="noopener noreferrer">doi.org/${p.doi}</a></div>
    <div class="paper-cta-row">
        <a class="paper-cta primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
        <a class="paper-cta" href="#paper">Explore the paper</a>
        <a class="paper-cta" href="#predictions">Testable predictions</a>
    </div>
</div>

<div class="paper-abstract">
    <div class="section-label">The one event</div>
    <p>Space, time, matter and definite outcomes emerge from a single event: two waves cross on a pre-geometric canvas and pass a threshold. One rule then closes turning (complex) families at exactly <strong>three</strong>, plain (real) families at <strong>two</strong>, and waves at rest together at <strong>four</strong> &mdash; just enough to fix one place in space and time.</p>
</div>

<h2>The numbers that carry the case</h2>
<div class="result-grid">
    <div class="result-card">
        <div class="result-value">1776.969 MeV</div>
        <div class="result-label">Tau mass from e and &mu;</div>
        <div class="result-foot">Measured 1776.93 &plusmn; 0.09 MeV. The formula is Koide's; the paper offers the reason for it.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0.171572875&hellip;</div>
        <div class="result-label">Neutrino mass ratio m<sub>2</sub>/m<sub>3</sub></div>
        <div class="result-foot">Measured 0.1716 &plusmn; 0.0013. From plain waves that close at two.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0.029437252&hellip;</div>
        <div class="result-label">Neutrino splitting ratio</div>
        <div class="result-foot">Measured 0.0295 &plusmn; 0.0004. The sharpest test: JUNO is measuring it now.</div>
    </div>
    <div class="result-card">
        <div class="result-value">125.1 &plusmn; 0.8 GeV</div>
        <div class="result-label">Higgs mass</div>
        <div class="result-foot">From the three force strengths and the top mass, with a first crossing fair to both hands. Measured 125.2 GeV.</div>
    </div>
    <div class="result-card">
        <div class="result-value">42.98&Prime;</div>
        <div class="result-label">Mercury&rsquo;s shift per century</div>
        <div class="result-foot">From the exact trade &psi; + &chi; = 2 and the path with the most voxels. Measured 42.98&Prime;.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0.998 &plusmn; 0.007</div>
        <div class="result-label">Moving clock at 0.6c</div>
        <div class="result-foot">Count on crossing wave sets, divided by relativity. Time is a count of voxels.</div>
    </div>
</div>
<p class="mini-note">The tau, neutrino and Higgs relations were known before, through Koide, Alikhanov, and Hall and Harigaya. Here they stand in one picture: one crossing rule, one angle ladder, one table of matter.</p>

<h2>Why this paper is different</h2>
<div class="feature-grid">
    <div class="feature-card">
        <div class="feature-index">01</div>
        <h3>Three is not a choice</h3>
        <p>A closed family of turning waves has exactly three members, in any dimension. Any two distinct waves lead to the three at right angles, with nothing fine-tuned. Plain waves cannot take the made wave, so their family stops at two.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">02</div>
        <h3>2/3 and 3/4 from one rule</h3>
        <p>Koide's 2/3 and Alikhanov's 3/4 are the same 45&deg; rung of an angle ladder: <span class="math-inline">Q<sub>N</sub> = (N+1)/2N</span>, with N = 3 for turning waves and N = 2 for plain ones.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">03</div>
        <h3>Three make matter, four make a voxel</h3>
        <p>The same crossing rule that closes a family at three settles waves at rest together as four, along the corners of a tetrahedron. Four fronts are what one place in space and time needs.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">04</div>
        <h3>Gravity as a trade</h3>
        <p>Around a mass the space wave gains exactly what the time wave gives up: &psi; + &chi; = 2. That is the exact Schwarzschild solution, and it gives Mercury, starlight bending and radar delay as measured.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">05</div>
        <h3>Time is a count</h3>
        <p>A thing left alone takes, stretch by stretch, the path with the most voxels. Moving clocks, a thrown ball, the twin effect and the orbit of Mercury all follow from that one sentence.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">06</div>
        <h3>One table for all 17 particles</h3>
        <p>A row is a family, a column is a generation. Light rides on one of four waves, the half-twist is spin, closing is mass, and the quark thirds are the cosine between two directions of a tetrahedron.</p>
    </div>
</div>

<div class="theorem-card">
    <div class="theorem-label">Quote from the conclusion</div>
    <p>&ldquo;If it survives, the number of generations would no longer be a free choice of nature: three is the number at which crossing waves close.&rdquo;</p>
</div>

<h2>The table of matter</h2>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Family</th><th>1st generation</th><th>2nd generation</th><th>3rd generation</th><th>Predicted right hand</th></tr></thead>
    <tbody>
        <tr><td>Neutrinos <span class="mini-note">(plain, Majorana)</span></td><td>&nu;<sub>1</sub> &asymp; 0</td><td>&nu;<sub>2</sub> &asymp; 8.60 meV</td><td>&nu;<sub>3</sub> &asymp; 50.1 meV</td><td>&nu;<sub>R</sub> (three)</td></tr>
        <tr><td>Charged leptons</td><td>e</td><td>&mu;</td><td>&tau;</td><td>&mdash; no fourth</td></tr>
        <tr><td>Down-type quarks</td><td>d</td><td>s</td><td>b</td><td>&mdash; no fourth</td></tr>
        <tr><td>Up-type quarks</td><td>u</td><td>c</td><td>t</td><td>&mdash; no fourth</td></tr>
    </tbody>
</table>
</div>
<p>Below the line stand the open waves: photon, gluon, W, Z and the Higgs filling wave. The paper also predicts a right-handed W, a second Higgs wave, and right-handed neutrinos. The lightest neutrino has almost no mass, and the three neutrino masses sum to about 0.0587 eV in normal order.</p>

<h2>Go deeper</h2>
<div class="paper-cta-row">
    <a class="paper-cta" href="#paper">The full paper showcase</a>
    <a class="paper-cta" href="#derivations">Theorems &amp; results</a>
    <a class="paper-cta" href="#predictions">Predictions &amp; tests</a>
    <a class="paper-cta" href="#framework">Foundations</a>
</div>

<div class="archive-note">
    <strong>Primary paper:</strong> <a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.title}</a> &middot; ${p.author} &middot; ${p.date} &middot; ${p.series} &middot; doi:${p.doi}. This site is focused on this paper.
</div>
`;
}

window.generateHome = generateHome;
