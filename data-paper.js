// data-paper.js
// Primary paper showcase: Waves, the Universe and Everything (Emergence: 1c15)

const PRIMARY_PAPER = {
    title: "Waves, the Universe and Everything",
    subtitle: "Space, Time, Light, Gravity and the Periodic Table of Particles from a Unified Theory of Waves",
    author: "Edwin Ong",
    date: "25 December 2026",
    series: "Emergence: 1c15",
    doi: "10.5281/zenodo.25536408",
    url: "https://doi.org/10.5281/zenodo.25536408"
};

function generatePaperPage() {
    const crt = document.body.classList.contains('crt-mode');
    const p = PRIMARY_PAPER;

    return `
<div class="paper-hero compact">
    <div class="paper-kicker">${crt ? 'PRIMARY PAPER :: EMERGENCE 1C15' : 'Primary paper · Emergence: 1c15'}</div>
    <h1>${p.title}</h1>
    <div class="paper-subtitle">${p.subtitle}</div>
    <div class="paper-meta">${p.author} &middot; ${p.date} &middot; <a href="${p.url}" target="_blank" rel="noopener noreferrer">doi.org/${p.doi}</a></div>
    <div class="paper-cta-row">
        <a class="paper-cta primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
        <a class="paper-cta" href="#predictions">Testable predictions</a>
        <a class="paper-cta" href="#derivations">Results &amp; proofs</a>
        <a class="paper-cta" href="#framework">Foundations</a>
    </div>
</div>

<div class="paper-abstract">
    <div class="section-label">Abstract</div>
    <p>Space, time, matter and definite outcomes emerge here from a single event: two waves cross on a pre-geometric canvas and pass a threshold. We prove that waves which turn (complex ones) form families of exactly three, plain (real) ones families of two, and waves at rest together settle as four, just what fixes one place in space and time, a voxel. Light rides on one of the four, and the thirds of the quarks are the cosine between two such directions. The families give Koide's number 2/3 for the electron, muon and tau, Alikhanov's number 3/4 for the neutrinos, and one table for all seventeen known elementary particles. The electron and the muon give the tau a mass of 1776.97 MeV (measured 1776.93 &plusmn; 0.09). If the first crossing is fair to both hands, the Higgs has a mass of 125.1 &plusmn; 0.8 GeV (measured 125.2). We predict a lightest neutrino with almost no mass, a mass sum of 0.0587 eV, and right-handed partners. Time is the number of voxels on a path, and a thing left alone takes, stretch by stretch, the path with the most. The same crossing gives gravity as a trade between a space wave and a time wave, &psi; + &chi; = 2, which is the exact Schwarzschild solution and gives the orbit of Mercury and the bending of starlight as measured. What a black hole shows, its weight, charge and spin, is what no loose wave can carry away. The mixing of the families remains open.</p>
</div>

<h2>One event, four pillars</h2>
<p>The paper builds everything on a wave crossing a threshold on a canvas that has order but no distance. Four equations organise the loop: waves propose, the threshold decides, the levels remember, and the feed equation lets what has formed settle.</p>

<div class="feature-grid">
    <div class="feature-card">
        <div class="feature-index">I</div>
        <h3>Wave equation with back-reaction</h3>
        <p>Open waves add; two waves together drive a third. The source term says that what a closed wave gains, the open waves lose.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">II</div>
        <h3>Crossing and threshold</h3>
        <p>Structure becomes definite where two waves cross and their product passes a limit. For families the threshold is not a separate rule: it follows from the equation of the whole loop.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">III</div>
        <h3>Eigenvalue equation</h3>
        <p>The levels of the overlap table are what lasts. The waves come and go; the levels stay the same. The share of levels gives the mass ratios.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">IV</div>
        <h3>Feed equation</h3>
        <p>What has formed keeps adjusting until it reaches an attractor. For crossing waves the energy is &minus;&sum;<sub>i&lt;j</sub> s<sub>ij</sub><sup>2</sup>, so the waves move toward whole crossings.</p>
    </div>
</div>

<p>The foundations rest on eight primitives and eighteen postulates. The same eight primitives form 255 possible sets; exactly 76 of them hang together. That count is proved, and the complete table is in the appendix of the paper.</p>

<h2>Three is not a choice</h2>
<p>A family starts as two waves that cross whole, together with the wave they make. The paper proves that a family which makes itself has one size.</p>

<div class="theorem-card">
    <div class="theorem-label">Theorem &middot; Three members</div>
    <p>A closed family of turning (complex) waves has exactly three members, in every dimension d &ge; 2. The three span a two-dimensional space, and their directions are mutually perpendicular.</p>
    <p class="proof-note">The made wave has odds of one half with both parents. Any further member would have to sit at the same projection on that two-dimensional space, and the wave it makes with a member gives a contradiction. Two crossings suffice: any two distinct waves lead to the three at right angles. Nothing is tuned.</p>
</div>

<p>The same logic run on <strong>plain</strong> (real) waves gives two members. A plain wave equals its mirror image; it is its own antiparticle. The made wave always turns, so it cannot belong, and the family stops at two.</p>

<div class="equation-card">
$$Q_N=\\frac{1+(N-1)\\bar o}{N},\\qquad Q_3=\\frac{2}{3}\\ \\text{(turning waves)},\\qquad Q_2=\\frac{3}{4}\\ \\text{(plain waves)}$$
</div>

<p>At the rung where every pair is half alike, &theta; = 45&deg;, the odds are one half. Setting <span class="math-inline">&theta;</span> there gives Koide's 2/3 for the charged leptons and Alikhanov's 3/4 for the neutrinos. Both relations were known before; the paper offers one rule for why the count is three in one case and two in the other. Written as an angle between waves, both are the same 45&deg; rung of an angle ladder.</p>

<div class="equation-card">
$$\\frac{m_e+m_\\mu+m_\\tau}{(\\sqrt{m_e}+\\sqrt{m_\\mu}+\\sqrt{m_\\tau})^2}=\\frac{2}{3},\\qquad
\\frac{\\Delta m^2_{31}+\\Delta m^2_{21}}{(\\sqrt{\\Delta m^2_{31}}+\\sqrt{\\Delta m^2_{21}})^2}=\\frac{3}{4}$$
</div>

<h2>Three make matter. Four make a voxel.</h2>
<div class="result-grid">
    <div class="result-card">
        <div class="result-value">3</div>
        <div class="result-label">Matter family</div>
        <div class="result-foot">Turning waves close at three. The table has no fourth column, and the dynamic primitives run out after Polarity.</div>
    </div>
    <div class="result-card">
        <div class="result-value">4</div>
        <div class="result-label">Waves per voxel</div>
        <div class="result-foot">Waves at rest together settle as four, along the corners of a regular tetrahedron. Four fronts fix one place in space and time.</div>
    </div>
    <div class="result-card">
        <div class="result-value">2</div>
        <div class="result-label">Polarisations of light</div>
        <div class="result-foot">Light rides on one of the four waves. Its three crossings cancel, leaving two ways and no mass.</div>
    </div>
    <div class="result-card">
        <div class="result-value">3</div>
        <div class="result-label">Polarisations of W and Z</div>
        <div class="result-foot">A heavy open wave rides on all four. It is passed by their flips, so it moves slower than light.</div>
    </div>
</div>
<p>The theorem behind the four is the same crossing rule: in D directions of space, D+1 waves of equal strength at mutual cosines &minus;1/D maximise the pair term. In three directions they are the four corners of a tetrahedron. <em>Emergence I</em> postulated four waves per voxel; here it is a theorem. Matter and voxels share the pair term, but their walls are different, and the difference is stated in the paper rather than hidden.</p>

<h2>Gravity as a trade between two waves</h2>
<p>Around a mass, the space wave gains exactly what the time wave gives up.</p>
<div class="equation-card">
$$\\psi=1+\\frac{GM}{2rc^2},\\qquad \\chi=1-\\frac{GM}{2rc^2},\\qquad \\psi+\\chi=2$$
</div>
<p>With lengths scaling as &psi;<sup>2</sup> and clocks running at &chi;/&psi;, the metric solves Einstein's vacuum equations <em>if and only if</em> the two amplitudes trade one for one. With <span class="math-inline">a = m/2</span>, it is the exact Schwarzschild solution. The horizon is where the time wave alone passes through zero; the slope with which it passes gives Hawking's temperature.</p>
<div class="equation-card">
$$ds^2=-\\left(\\frac{\\chi}{\\psi}\\right)^2dt^2+\\psi^4\\left(dr^2+r^2d\\Omega^2\\right)$$
</div>

<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Test around the Sun</th><th>Clocks only</th><th>Both waves (&psi; + &chi; = 2)</th><th>Measured</th></tr></thead>
    <tbody>
        <tr><td>Mercury, per century</td><td>14.33&Prime;</td><td><strong>42.98&Prime;</strong></td><td>42.98&Prime;</td></tr>
        <tr><td>Light at the Sun's edge</td><td>0.8756&Prime;</td><td><strong>1.7512&Prime;</strong></td><td>1.7510 &plusmn; 0.0003&Prime;</td></tr>
        <tr><td>Radar to Mars and back</td><td>124 &micro;s</td><td><strong>247 &micro;s</strong></td><td>agrees to 2 &times; 10<sup>&minus;5</sup></td></tr>
    </tbody>
</table>
</div>
<p>Adding drift and shape to the canvas recovers Einstein's action. A spinning mass drags the canvas; ripples travel at the local speed of light and have two shapes; growth reproduces the Friedmann equations. The paper's reading of gravity is a trade, but it does not add a new gravitational theory. What it adds is the reason and the exact rule in wave language.</p>

<h2>Time is a count of voxels</h2>
<p><strong>Time is the number of voxels on a path, and a thing left alone takes, stretch by stretch, the path with the most.</strong> A thing left alone follows the longest path. To move is to take diagonal steps and count fewer; to be pushed is to be kept off the longest path; to fall is to follow it.</p>
<div class="result-grid">
    <div class="result-card">
        <div class="result-value">0.998 &plusmn; 0.007</div>
        <div class="result-label">Moving clock at 0.6c</div>
        <div class="result-foot">Count on many crossing wave sets, divided by relativity. The matter wave keeps the right time to about 0.1% even on one plain grid.</div>
    </div>
    <div class="result-card">
        <div class="result-value">1.4&sigma;</div>
        <div class="result-label">Ball on real crossings</div>
        <div class="result-foot">All 24 points agree with general relativity within 1.4 errors, with no force and no law of motion put in.</div>
    </div>
    <div class="result-card">
        <div class="result-value">42.98&Prime;</div>
        <div class="result-label">Mercury's orbit</div>
        <div class="result-foot">The path with the most voxels on every stretch, using the trade, gives the observed shift in a century.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0</div>
        <div class="result-label">Rate at a horizon</div>
        <div class="result-foot">The waves run on, but the share of their beats that counts goes to zero at a horizon and at the beginning of the universe.</div>
    </div>
</div>
<p>Two results need no calculation. The traveller who turns back is never older, because the best path from start to finish is at least the concatenation of the two best pieces. A feather and a hammer fall alike, because the count belongs to the voxels and does not know what is falling. The paper also gives a one-sentence rule for falling, slow clocks and cosmic growth: the waves beat, and the share of the beats that counts is local time.</p>

<h2>Matter, light, spin and charge</h2>
<p>A matter wave has a left and a right hand. Every voxel turns one into the other by a small angle; one round takes the wave to the opposite sign, and two rounds bring it back. Closing is mass, and the half-twist is spin one half.</p>

<div class="theorem-card">
    <div class="theorem-label">Theorem &middot; Mass gap of a half-twisted loop</div>
    <p>A free wave on a closed loop of length L that changes sign after one round has energies E<sub>n</sub> = (n + 1/2)hc/L. Its lowest energy hc/2L is not zero. A wave on an untwisted loop, or an open wave, has a state of zero energy.</p>
</div>
<p>Only a half-twist can close when the two hands are turned into one another, so lasting matter has spin one half. The electron's two hands make it a magnet of strength two; with the field of light added, the strength becomes 2.0023, close to the measured 2.002319. A swap of two equal matter waves is a full turn, so the half-twist gives a minus sign: two electrons cannot share a place. With the pull of light, this builds the rows of the periodic table and the binding of atoms.</p>

<h3>Four pairs of primitives and sixteen kinds of matter</h3>
<p>Three of the four primitive pairs are alike; the fourth is the sign of charge. With m alike pairs on and f = 0 or 1 for the fourth, the charge is q = m/3 &minus; f. The eight states are the corners of a cube; matter and antimatter are two regular tetrahedra.</p>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>m</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead>
    <tbody>
        <tr><td>f = 0</td><td>neutrino</td><td>anti-down</td><td>up</td><td>positron</td></tr>
        <tr><td>f = 1</td><td>electron</td><td>anti-up</td><td>down</td><td>anti-neutrino</td></tr>
        <tr><td>copies (colour)</td><td>1</td><td>3</td><td>3</td><td>1</td></tr>
    </tbody>
</table>
</div>
<p>The quark thirds are the cosine between two directions of a regular tetrahedron: B &minus; L is &minus;1 for the lepton and +1/3 for each quark. One lepton balances three quarks, one of each colour. The charges add up to zero, so the electron and the proton cancel exactly. The same pair structure excludes force waves that would turn a proton into antimatter, so the proton is stable in this framework.</p>

<h2>The periodic table of particles</h2>
<p>A row is a family; a column is a generation. Members share charge, colour and angle; only the mass changes. All seventeen known elementary particles have a place, and no place is left over.</p>

<h3>Matter: four families, three generations</h3>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Family</th><th>1st generation</th><th>2nd generation</th><th>3rd generation</th><th>Predicted right hand</th></tr></thead>
    <tbody>
        <tr><td>Neutrinos <span class="mini-note">(plain, Majorana)</span></td><td>&nu;<sub>1</sub> &asymp; 0</td><td>&nu;<sub>2</sub> &asymp; 8.60 meV</td><td>&nu;<sub>3</sub> &asymp; 50.1 meV</td><td>&nu;<sub>R</sub> (three)</td></tr>
        <tr><td>Charged leptons</td><td>e (0.511 MeV)</td><td>&mu; (105.66 MeV)</td><td>&tau; (1776.97 MeV predicted)</td><td>&mdash; no fourth</td></tr>
        <tr><td>Down-type quarks</td><td>d</td><td>s</td><td>b</td><td>&mdash; no fourth</td></tr>
        <tr><td>Up-type quarks</td><td>u</td><td>c</td><td>t</td><td>&mdash; no fourth</td></tr>
    </tbody>
</table>
</div>

<h3>Open waves: the forces and the filling wave</h3>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Wave</th><th>Carries</th><th>Mass</th><th>What it does in the canvas</th></tr></thead>
    <tbody>
        <tr><td>Photon</td><td>no charge</td><td>none</td><td>glides</td></tr>
        <tr><td>Gluon</td><td>colour</td><td>none</td><td>bound by colour</td></tr>
        <tr><td>W</td><td>electric charge</td><td>80.4 GeV</td><td>drags</td></tr>
        <tr><td>Z</td><td>no charge</td><td>91.2 GeV</td><td>drags</td></tr>
        <tr><td>Higgs (filling wave)</td><td>&mdash;</td><td>125.2 GeV (measured)</td><td>turns the hand; gives matter its common mass scale</td></tr>
    </tbody>
</table>
</div>
<p class="mini-note">The paper predicts right-handed partners: right-handed neutrinos, a right-handed W at about 4 &times; 10<sup>10</sup> GeV, and a second Higgs wave at about 1.0 &times; 10<sup>11</sup> GeV. The third right-handed neutrino may get a mass from gravity, at most about 240 GeV; the other two are around 3 &times; 10<sup>6</sup> and 1.7 &times; 10<sup>7</sup> GeV in the paper's second reading.</p>

<h2>Atoms from the same event</h2>
<p>The two pieces are the pull of the nucleus and the refusal of two electrons to share a place. With the strength of light, the electron mass and the nuclear charge put in, and no further number fitted, the rows close at 2, 8, 8 and 18 electrons.</p>
<div class="result-grid">
    <div class="result-card">
        <div class="result-value">2, 8, 8, 18</div>
        <div class="result-label">Rows of the periodic table</div>
        <div class="result-foot">The same rows as nature. The first 37 ionisation energies come out 9% off on average in the simple average-cloud calculation.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0.748 &Aring;</div>
        <div class="result-label">Hydrogen molecule</div>
        <div class="result-foot">Measured 0.741 &Aring;. Opposite hands of spin can share the middle; equal hands push apart.</div>
    </div>
    <div class="result-card">
        <div class="result-value">104.0&deg;</div>
        <div class="result-label">Angle of water</div>
        <div class="result-foot">Measured 104.5&deg;. The molecule comes out bent from the same two pieces.</div>
    </div>
    <div class="result-card">
        <div class="result-value">2.910 &times; 10<sup>&minus;13</sup> s</div>
        <div class="result-label">Life of the tau</div>
        <div class="result-foot">From the muon life and one branching share. Measured 2.903(5) &times; 10<sup>&minus;13</sup> s.</div>
    </div>
</div>
<p>The paper is explicit: the atoms are known physics. What is offered is one picture that runs from a crossing wave to a bent water molecule, and the reasons for the two pieces that any such theory must supply.</p>

<h2>Exact numbers waiting for experiment</h2>
<p>These follow from &ldquo;half alike&rdquo; with nothing to adjust. They are sharper than their measurements, so every better measurement is a test.</p>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Number</th><th>Value from the bare rule</th><th>Measured</th></tr></thead>
    <tbody>
        <tr><td>m<sub>2</sub>/m<sub>3</sub> for neutrinos</td><td>3 &minus; 2&radic;2 = 0.171572875254&hellip;</td><td>0.1716 &plusmn; 0.0013 (JUNO)</td></tr>
        <tr><td>&Delta;m<sup>2</sup><sub>21</sub>/&Delta;m<sup>2</sup><sub>31</sub></td><td>17 &minus; 12&radic;2 = 0.029437251523&hellip;</td><td>0.0295 &plusmn; 0.0004</td></tr>
        <tr><td>The same, turned round</td><td>17 + 12&radic;2 = 33.970562748&hellip;</td><td>33.9 &plusmn; 0.5</td></tr>
        <tr><td>&Sigma;m<sub>&nu;</sub> / &radic;(&Delta;m<sup>2</sup><sub>21</sub>)</td><td>4 + 2&radic;2 = 6.828427125&hellip;</td><td>not measured</td></tr>
        <tr><td>Mass of the tau</td><td>1776.96903 &plusmn; 0.00004 MeV</td><td>1776.93 &plusmn; 0.09 MeV</td></tr>
        <tr><td>Odds of a crossing in the electron family</td><td>1/2, and so Koide's 2/3</td><td>0.499997 &plusmn; 0.000008</td></tr>
        <tr><td>Charge of a hydrogen atom</td><td>0</td><td>(0.2 &plusmn; 2.6) &times; 10<sup>&minus;21</sup> e</td></tr>
    </tbody>
</table>
</div>

<h2>One picture, many checks</h2>
<div class="result-grid">
    <div class="result-card">
        <div class="result-value">125.1 &plusmn; 0.8 GeV</div>
        <div class="result-label">Higgs mass</div>
        <div class="result-foot">From the three force strengths and the top mass, with a first crossing fair to both hands. Measured 125.2 GeV.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0.0587 eV</div>
        <div class="result-label">Sum of neutrino masses</div>
        <div class="result-foot">Normal order, with masses of almost 0, 8.60(5) and 50.1(3) meV. The lightest neutrino has almost no mass.</div>
    </div>
    <div class="result-card">
        <div class="result-value">2.17</div>
        <div class="result-label">Quarks vs muons made by light</div>
        <div class="result-foot">Three colours with charges in thirds. Measured 2.204 &plusmn; 0.030 below the charm quark.</div>
    </div>
    <div class="result-card">
        <div class="result-value">&minus;0.667</div>
        <div class="result-label">Neutron / proton magnet</div>
        <div class="result-foot">From three quarks and thirds. Measured &minus;0.685.</div>
    </div>
    <div class="result-card">
        <div class="result-value">0.096</div>
        <div class="result-label">Strength of colour at 474 GeV</div>
        <div class="result-foot">One strength at the Z starts the running. Measured 0.094.</div>
    </div>
    <div class="result-card">
        <div class="result-value">1.28 &times; 10<sup>&minus;4</sup></div>
        <div class="result-label">Pion: electron vs muon</div>
        <div class="result-foot">From left-handed weak decay and three masses. Measured 1.230(4) &times; 10<sup>&minus;4</sup>.</div>
    </div>
</div>
<p class="mini-note">Most of these were known before, and other theories give them too. They show how far one picture reaches. The paper says in the last column of its tables which numbers were put in; for the quark levels, three numbers are fitted for four levels, to about 2% at the Z scale.</p>

<h2>How it can fail</h2>
<div class="callout">
    <strong>The paper names its own falsifiers.</strong>
    <ul>
        <li>An inverted order of the neutrino masses, or a mass sum clearly above 0.062 eV.</li>
        <li>The sharpest ratio test: &Delta;m<sup>2</sup><sub>21</sub>/&Delta;m<sup>2</sup><sub>31</sub> = 0.02944, which JUNO is measuring now.</li>
        <li>A proof that neutrinos differ from their antiparticles, or a double beta decay rate needing more than 4 meV.</li>
        <li>A fourth charged lepton of the same kind.</li>
        <li>A dark energy that is proved to change: the framework says w = &minus;1 today and at all past times.</li>
        <li>A force wave that ends the proton, or a light that trembles on the Planck scale.</li>
    </ul>
</div>
<p>If every measurement of the next years hits the ratio, the sum, the tau mass and the Higgs mass, the paper says the rules become about 40 times more likely than numbers left free. That is support and not proof. Each can refute it.</p>

<h2>What is derived, what is fitted, what is open</h2>
<div class="paper-columns">
    <div class="paper-panel">
        <h3>Proved or derived</h3>
        <ul>
            <li>Three members for turning waves, two for plain waves, in any dimension.</li>
            <li>Three equal turning waves are the best set; four waves at rest make a tetrahedral voxel.</li>
            <li>2/3 and 3/4 from the same 45&deg; rung.</li>
            <li>The neutrino mass ratio and splitting ratio from the bare rule.</li>
            <li>The tau mass from the electron and muon.</li>
            <li>&psi; + &chi; = 2 is exactly Schwarzschild around a mass.</li>
            <li>The mass gap of a half-twisted loop, and that only a half-twist can close.</li>
            <li>g = 2 from the two hands; the exclusion principle from the half-twist.</li>
            <li>76 linked sets out of 255; three generations from the dynamic primitives.</li>
        </ul>
    </div>
    <div class="paper-panel">
        <h3>Put in or fitted</h3>
        <ul>
            <li>The sizes of the families, and the scale of each mass.</li>
            <li>The charged-lepton phase &Phi; = 38.20&deg;, or the best volume 0.0557 that holds it.</li>
            <li>Three numbers fitted to the four lower quark levels, to about 2%.</li>
            <li>The force strengths and top mass for the Higgs relation.</li>
            <li>One measured splitting to set the neutrino scale.</li>
            <li>The speed of light, &hbar;, and the square law for quantum odds (assumed).</li>
            <li>The threshold for voxels, the voxel size, and the strength of charge.</li>
            <li>The eighteen postulates, with the readings the paper says are assumptions.</li>
        </ul>
    </div>
    <div class="paper-panel">
        <h3>Open</h3>
        <ul>
            <li>Mixing of quarks and of leptons: the largest gap of the family picture.</li>
            <li>Why the best volume has its value; why colour lets quarks pull on their partners.</li>
            <li>The shape of the wall and why it acts on each wave by itself.</li>
            <li>The size of dark energy, and what dark matter is made of.</li>
            <li>The excess of matter over antimatter.</li>
            <li>The number of waves that make the voxels.</li>
            <li>Why 2/3 holds for physical masses and not for masses at a high scale.</li>
            <li>Why the canvas is filled, and why the filling wave has its size.</li>
        </ul>
    </div>
</div>

<h2>What changed from Emergence I</h2>
<p>The canvas, the pulsing points, the open and closed waves, the threshold, the voxel and spin as a twist all remain. Four points are revised:</p>
<ul>
    <li><strong>One lattice becomes many.</strong> Many space waves and many time waves lay many grids over one another; no special direction is left. The present framework therefore does not predict an energy-dependent speed of light.</li>
    <li><strong>Gravity is a trade between two amplitudes.</strong> This replaces the single lattice spacing and is exact for one mass at rest.</li>
    <li><strong>The cosmological constant.</strong> The uniform background does not gravitate, and the noise of the count fades. What is left is one constant whose size is not predicted; the paper regards the problem as reformulated, not fully resolved.</li>
    <li><strong>Quantum chance.</strong> The threshold gives definite outcomes; the odds of those outcomes are assumed. The noise of many waves does not supply them.</li>
</ul>

<div class="paper-abstract">
    <div class="section-label">Read the paper</div>
    <p><strong>${p.title}: ${p.subtitle}</strong> &middot; ${p.author} &middot; ${p.date} &middot; ${p.series}.</p>
    <p><a class="paper-cta primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Open on Zenodo &nearr;</a></p>
</div>
`;
}

window.generatePaperPage = generatePaperPage;
