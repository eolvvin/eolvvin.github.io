// data-problems.js
// Open problems and scope of the primary paper (Emergence Series: 1c15)

const answeredQuestions = [
    { q: "Why are there three generations of charged matter?", a: "A closed family of turning (complex) waves has exactly three members in any dimension. The threefold table of generations also follows from the 15 sets of four dynamic primitives: mass needs Amplitude and Acceleration, and only three sets are left.", w: "Particle Families; Table of Particles" },
    { q: "Why Koide's 2/3 and Alikhanov's 3/4?", a: "They are the same 45° rung of the angle ladder: Q_N = (N+1)/2N, with N = 3 for turning waves and N = 2 for plain waves. The paper gives the reason for the count.", w: "Particle Families" },
    { q: "Why four waves for one place in space and time?", a: "The same crossing rule gives D+1 equal waves at rest together, with mutual cosines −1/D. In three directions they are the four corners of a regular tetrahedron. Emergence I postulated it; here it is a theorem.", w: "The whole loop; Four at rest together" },
    { q: "Why no fourth charged lepton of the same kind?", a: "A table in three internal directions has at most three levels, the primitive sets are used up, and a turning family closes at three.", w: "Three members; Table of Particles" },
    { q: "Why does light have two polarisations and no mass?", a: "Light rides on one of the four waves of a place. Its three crossings with the others cancel, leaving two ways. No flip of its own wave passes it, so a clock built from counts gives zero.", w: "Light and the four waves" },
    { q: "Why are quark charges in thirds?", a: "Three of the four primitive pairs are alike. With m alike pairs on and f = 0 or 1 for the fourth, q = m/3 − f. The thirds are the cosine between two directions of a tetrahedron; B − L is −1 for the lepton and +1/3 for each quark.", w: "Four pairs, sixteen kinds" },
    { q: "Why is gravity exact Schwarzschild around a mass?", a: "The space wave gains exactly what the time wave gives up. The metric with lengths ψ² and clocks χ/ψ solves Einstein's vacuum equations iff a = b, i.e. ψ + χ = 2; then it is Schwarzschild with a = m/2.", w: "Gravity as a Trade; Exact trade" },
    { q: "Why Mercury's orbit and the bending of starlight?", a: "The trade plus the longest path gives 42.98″ per century and 1.7512″ at the Sun's edge. A clocks-only rule gives only 14.33″ and 0.8756″.", w: "Gravity; Time as a count" },
    { q: "Why do moving clocks slow, and why is the traveller never older?", a: "Time is the number of voxels on a path. The longest-path inequality n(a,b)+n(b,c) ≤ n(a,c) proves the twin effect for every pattern of voxels. On many crossing wave sets a clock at 0.6c gives 0.998 ± 0.007 of relativity.", w: "Time as a Count" },
    { q: "Why does matter have mass?", a: "A closed wave with a half-twist is the lightest state that is not empty: E_n = (n+1/2)hc/L, so the lowest energy is hc/2L. Closing the two hands is mass; the loop is a way, not a size, so the electron can look like a point.", w: "Matter, Charge and Spin; Mass gap of a half-twisted loop" },
    { q: "Why spin one half?", a: "A wave with a half-twist returns to itself after two full turns. Only a half-twist can close when the two hands are turned into one another; light and a gravity ripple cannot.", w: "Spin; Only a half-twist can close" },
    { q: "Why is the electron's magnetic strength 2?", a: "The two hands turn into one another on every voxel. On the grid, cos E = cos m cos E0, and the electron keeps E = m in a field, so g = 2. The field of light adds the measured 2.0023.", w: "The electron as a magnet" },
    { q: "Why do two electrons refuse one place?", a: "A swap of two equal matter waves is one full turn. The half-twist gives the sign −1, so the exchanged picture is the old one with a minus sign; only zero equals its own negative.", w: "Why two electrons refuse one place" },
    { q: "Why rows of 2, 8, 8, 18 and why do atoms bind?", a: "The pull of the nucleus and the refusal of two electrons to share a place. With the strength of light, the electron mass and Z put in, the rows close at the noble gases. Hydrogen binds at 0.748 Å (measured 0.741 Å) and water bends to 104.0° (measured 104.5°).", w: "From Particles to Atoms" },
    { q: "Why is no quark ever alone?", a: "Coloured light must cross itself, and the canvas fills itself with colour. A tether then becomes a rope of fixed thickness. The paper is explicit: this is a reason, not a proof, and the rope's quantitative details are still off.", w: "Crossing Light" },
    { q: "Why is the proton safe from force waves?", a: "A force wave that destroys a proton would switch only some of the four primitive pairs, turning matter into antimatter without a full polarity flip. Postulate K excludes that; the forces share a strength at the start and need not form one group.", w: "Four pairs, sixteen kinds" }
];

const openQuestions = [
    { item: "Mixing of quarks and leptons", status: "Not explained. The paper calls this the largest gap of the family picture. A shared-axes picture for neutrinos is in tension with measured angles and CP phase; the masses themselves are untouched if that picture fails.", where: "Mixing is not explained" },
    { item: "The phase of the charged leptons", status: "A best volume holds it at 38.20°. Why the volume has that value is open. The phase, or the volume 0.0557, is put in.", where: "What holds the scar" },
    { item: "The pull between quarks", status: "Why only families with colour pull on their partners, why the up family's own crossings are about four times weaker, and why mixed triples are left out.", where: "Quarks" },
    { item: "The wall of the strengths", status: "Why the limit grows so steeply, and why part of it acts on each wave by itself. The counts allow a wide range, but not a gentle wall.", where: "The threshold keeps a family" },
    { item: "Mass scales", status: "The rule gives mass ratios, not sizes. Both lepton families sit at 45° with sizes differing by about 10^10; the neutrino scale is set by a heavy scale that is not explained.", where: "Open Problems" },
    { item: "One function", status: "The equation joins its parts by hand. Open and closed waves share the pair term but not the wall. Is there one reason for both walls?", where: "Body or field; Open Problems" },
    { item: "No preferred state of rest", status: "The cloud voxel avoids a preferred frame, at the price of a rhythm without chance. What keeps the rhythm exact is open.", where: "Waves on the crossings" },
    { item: "Dark energy", status: "One constant is left; its size is not predicted. The paper regards the cosmological constant as reformulated, not fully resolved, and says w = −1 today and at all past times.", where: "Cosmology" },
    { item: "Dark matter", status: "Gravity is Einstein's at every distance, so the evidence stands as in the standard picture. What dark matter is made of remains open.", where: "How Far the Picture Reaches" },
    { item: "Matter over antimatter", status: "The two neutrino waves open a known leptogenesis road, applied but not claimed. The heavy partners are too light and not nearly equal, so the excess is left open.", where: "Why there is more matter than antimatter" },
    { item: "Scale dependence of 2/3", status: "2/3 holds for the physical masses, not for masses at one high energy. The paper calls this the most serious condition of the family picture.", where: "Conditions on a filled canvas" },
    { item: "Why the canvas is filled", status: "Why matter waves turn hand to hand at all, and why the filling wave has its size. A small left Higgs wave needs the known fine tuning.", where: "Open Problems" },
    { item: "The number of waves", status: "Not known. The longest-path clock asks for very many; the matter wave asks for few. One rhythm of crossing waves gives both right clocks and quiet matter.", where: "Time as a Count" },
    { item: "The rope's numbers", status: "The reason for colour confinement is given; its thickness, the depth of the filling and the heat at which it melts are not right yet.", where: "The rope in the data" },
    { item: "Why one outcome only", status: "The threshold gives definite outcomes, but why a closed wave is caught at one place only is open. The square law for quantum odds is assumed.", where: "The odds of one outcome" }
];

const notReached = [
    "the mixing of quarks and of leptons",
    "the sizes of the masses",
    "the strengths of the forces",
    "the size of dark energy",
    "the excess of matter over antimatter",
    "why the strong force treats left and right alike",
    "what dark matter is made of",
    "a number that was unknown when written down and was then measured"
];

function generatePhysicsPage() {
    const crt = document.body.classList.contains('crt-mode');

    return `
<h2>${crt ? 'OPEN PROBLEMS AND SCOPE' : 'Open Problems and Scope'}</h2>
<p>From the primary paper, <a href="#paper"><em>Waves, the Universe and Everything</em></a> (Emergence Series: 1c15). This page lists what the paper takes on, what it leaves open, and what it says it has not reached. It is the paper's own accounting, not a victory list.</p>

<div class="result-grid">
    <div class="result-card"><div class="result-value">3</div><div class="result-label">Generations, proved</div></div>
    <div class="result-card"><div class="result-value">4</div><div class="result-label">Waves per voxel, proved</div></div>
    <div class="result-card"><div class="result-value">17</div><div class="result-label">Particles in one table</div></div>
    <div class="result-card"><div class="result-value">24</div><div class="result-label">Open problems named in the paper</div></div>
</div>

<h2>What the paper answers</h2>
<div class="comparison-scroll">
<table class="data-table results-table">
    <thead><tr><th>#</th><th>Question</th><th>What the paper says</th><th>Where</th></tr></thead>
    <tbody>
        ${answeredQuestions.map((item, i) => `<tr>
            <td${crt ? ' style="color:#00cc33;font-size:0.78rem;"' : ''}>${crt ? String(i + 1).padStart(2, '0') : i + 1}</td>
            <td><strong>${item.q}</strong></td>
            <td>${item.a}</td>
            <td><span class="mini-note">${item.w}</span></td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<h2>What remains open</h2>
<p>These are the open points the paper itself names. They are not small print; they are the boundary of the result.</p>
<div class="comparison-scroll">
<table class="data-table results-table">
    <thead><tr><th>#</th><th>Open problem</th><th>What the paper says</th><th>Where</th></tr></thead>
    <tbody>
        ${openQuestions.map((item, i) => `<tr>
            <td${crt ? ' style="color:#00cc33;font-size:0.78rem;"' : ''}>${crt ? String(i + 1).padStart(2, '0') : i + 1}</td>
            <td><strong>${item.item}</strong></td>
            <td>${item.status}</td>
            <td><span class="mini-note">${item.where}</span></td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<h2>What the picture does not reach</h2>
<div class="callout">
    <strong>The paper's own list.</strong> It does not give:
    <ul>
        ${notReached.map(x => `<li>${x}</li>`).join('')}
    </ul>
</div>
<p>What it does claim is a reach: one picture running from crossing waves to a bent water molecule, with the known physics at each step and the reasons given by the picture. The paper says the result in most rows was known before, often for a long time, and other theories give it more exactly. A row therefore says that the picture agrees with nature at that place; it does not prove the picture.</p>

<h2>How the paper thinks it can fail</h2>
<div class="callout">
    <ul>
        <li>An inverted neutrino mass order; a mass sum clearly above 0.062 eV.</li>
        <li>A splitting ratio away from 0.02944; JUNO is measuring it now.</li>
        <li>A double beta decay rate needing more than 4 meV; a proof that neutrinos differ from their antiparticles.</li>
        <li>A fourth charged lepton of the same kind.</li>
        <li>A dark energy proved to change; the framework says w = −1 today and at all past times.</li>
        <li>A force wave that ends the proton.</li>
    </ul>
</div>

<div class="paper-cta-row">
    <a class="paper-cta primary" href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
    <a class="paper-cta" href="#predictions">Predictions &amp; tests</a>
    <a class="paper-cta" href="#derivations">Results &amp; proofs</a>
</div>
`;
}

window.generatePhysicsPage = generatePhysicsPage;
