// data-derivations.js
// Results and proofs of the primary paper (Emergence: 1c15)

const paperTheorems = [
    { n: "Theorem", name: "Exact trade", status: "Theorem", note: "The metric with ψ = 1 + a/r and χ = 1 − b/r solves Einstein's vacuum equations iff a = b, i.e. ψ + χ = 2; with a = m/2 it is Schwarzschild." },
    { n: "Lemma 1", name: "The made wave", status: "Lemma", note: "Two waves with odds o make a third with odds 1/2 to each. Strength s = 2√(o(1−o)), whole only when o = 1/2." },
    { n: "Theorem", name: "Three members", status: "Theorem", note: "A closed family of turning waves has exactly three members in any dimension d ≥ 2, with perpendicular directions in their two-dimensional span." },
    { n: "Theorem", name: "Three and two from one function", status: "Theorem", note: "For the pair term with any b > 0, three equal turning waves are best; two equal plain waves are best when all waves are plain." },
    { n: "Theorem", name: "Three is best", status: "Theorem", note: "With the wall S, for a share s between 0.05 and 0.77 and every b ≥ 0, three equal turning waves are best. Last step is a fine-grid computation." },
    { n: "Theorem", name: "Four at rest together", status: "Theorem", note: "In D directions, D+1 equal waves with n_i·n_j = −1/D maximise the pair term at rest. In three directions: a regular tetrahedron." },
    { n: "Theorem", name: "Mass gap of a half-twisted loop", status: "Theorem", note: "A closed loop of length L with a sign flip after one round has E_n = (n+1/2)hc/L; the lowest level is not zero." },
    { n: "Theorem", name: "No mixing at rest", status: "Theorem", note: "Tables joined only by positive pulls Tr F_a F_b have all axes in line; mixing vanishes." },
    { n: "Proposition", name: "Any two waves will do", status: "Proposition", note: "Any two distinct waves lead by two crossings to the closed family at right angles. No special start is needed." },
    { n: "Proposition", name: "Plain waves stop at two", status: "Proposition", note: "The made wave always turns, so it cannot belong to a plain family. A particle that is its own antiparticle has a two-wave family." },
    { n: "Proposition", name: "The handed drive gives full handedness", status: "Proposition", note: "The energy −2h Im⟨12⟩⟨23⟩⟨31⟩ is lowest when the three waves are as handed as possible." },
    { n: "Proposition", name: "The lone-pair threshold", status: "Proposition", note: "Below T0 = (ω²/(2g s²))^(1/3) weak crossings fade; above it they commit. The threshold comes from the equation." },
    { n: "Proposition", name: "The resting place", status: "Proposition", note: "At fixed ΣA⁴ the pair term is largest for equal strengths in the closed family; for plain waves, equal strengths crossing whole." },
    { n: "Proposition", name: "Any score will do", status: "Proposition", note: "The count three or two is robust for any pair score with whole crossings best and non-crossing pairs a loss." },
    { n: "Proposition", name: "Light and the four waves", status: "Proposition", note: "Light rides on one of the four and its three crossings cancel: two polarisations, no mass. Riding on all four leaves three ways." },
    { n: "Proposition", name: "What comes loose is light", status: "Proposition", note: "A jolt changes a tether; the old minus the new has zero charge sum and is light along the same ride." },
    { n: "Proposition", name: "Everything falls alike", status: "Proposition", note: "If loose parts cancel in every event, all pull strengths are equal. A ripple has two ways only in three directions." },
    { n: "Proposition", name: "A hole is known by its tethers", status: "Proposition", note: "Only charge, energy-momentum and angular momentum survive as conserved sums. What a loose wave cannot carry off stays visible." },
    { n: "Proposition", name: "Faint newcomers die", status: "Proposition", note: "A settled family does not feed a faint fourth wave; with friction it dies out." },
    { n: "Proposition", name: "The scar costs nothing under W alone", status: "Proposition", note: "When all pairs are half alike and strengths equal, W does not depend on the phase. The paper adds a best volume to hold it." },
    { n: "Proposition", name: "Only a half-twist can close", status: "Proposition", note: "If two hands can turn into one another at rest, then 2s+1 = 2, so s = 1/2." },
    { n: "Proposition", name: "A best volume leaves 2/3 exact", status: "Proposition", note: "A function of the determinant squared whose maximum is at a best volume holds the family's angle without moving the odds." },
    { n: "Proposition", name: "No newcomer is fed", status: "Proposition", note: "With the volume term, a faint newcomer dies for every strength v." },
    { n: "Proposition", name: "Who can mark a hand", status: "Proposition", note: "One family cannot tell left from right; two can. The Jarlskog-like imaginary trace changes sign under the mirror." },
    { n: "Proposition", name: "Two hands make a magnet of strength two", status: "Proposition", note: "On the grid, cos E = cos m cos E0; the electron keeps E = m in a field, so g = 2 at leading order." },
    { n: "Proposition", name: "Three fates of a tether", status: "Proposition", note: "A tether spreads, is swallowed, or is squeezed into a rope, according to one number. Three phases of 't Hooft." },
    { n: "Proposition", name: "Turning back never gains", status: "Proposition", note: "n(a,b) + n(b,c) ≤ n(a,c) for the longest path. The traveller who returns is never the older one." }
];

const paperNumbers = [
    { name: "Generations of charged matter", value: "3", status: "Derived", note: "Closed turning family has three members; no fourth charged lepton of the same kind." },
    { name: "Koide's number / Alikhanov's number", value: "Q₃ = 2/3, Q₂ = 3/4", status: "Derived", note: "One 45° rung; Q_N = (N+1)/2N." },
    { name: "Neutrino mass ratio m₂/m₃", value: "3 − 2√2 = 0.171572875…", status: "Exact", note: "Plain waves close at two; the lightest neutrino is massless in the bare rule." },
    { name: "Neutrino splitting ratio", value: "17 − 12√2 = 0.029437252…", status: "Exact", note: "Sharpest test; JUNO now gives 0.0295 ± 0.0004." },
    { name: "Neutrino mass sum", value: "0.0587 eV", status: "Exact (normal order)", note: "From the measured small splitting; the bare rule gives 0, 8.60(5), 50.1(3) meV." },
    { name: "Tau mass", value: "1776.96903 ± 0.00004 MeV", status: "Exact", note: "From e and μ via Koide's relation; measured 1776.93 ± 0.09 MeV." },
    { name: "Higgs mass", value: "125.1 ± 0.8 GeV", status: "Derived", note: "From three force strengths and the top mass, with a first crossing fair to both hands; measured 125.2 GeV." },
    { name: "Quark lower levels", value: "0.0076, 0.172, 0.078, 0.346", status: "Fitted", note: "Three numbers fitted for four levels; agrees to ~2% at the Z scale (measured levels 0.0076, 0.171, 0.079, 0.352)." },
    { name: "Linked primitive sets", value: "76 of 255", status: "Proved", note: "Proposition; count is independent of how the readings are interpreted." },
    { name: "Electron magnet", value: "g = 2; with light 2.0023", status: "Derived", note: "Two hands; measured 2.002319." },
    { name: "W magnet", value: "2", status: "Derived", note: "Coloured waves; measured 1.97 ± 0.05." },
    { name: "Neutron/proton magnet", value: "−2/3 = −0.667", status: "Derived", note: "Three quarks with thirds; measured −0.685." },
    { name: "Pion electron/muon ratio", value: "1.28 × 10⁻⁴", status: "Derived", note: "Left-handed weak decay; measured 1.230(4) × 10⁻⁴." },
    { name: "Kaon electron/muon ratio", value: "2.57 × 10⁻⁵", status: "Derived", note: "Same rule; measured 2.488(10) × 10⁻⁵." },
    { name: "Life of the tau", value: "2.910 × 10⁻¹³ s", status: "Derived", note: "From the muon life and one branching share; measured 2.903(5) × 10⁻¹³ s." },
    { name: "Colour strength at 474 GeV", value: "0.096", status: "Derived", note: "Starts from one strength at the Z; measured 0.094." },
    { name: "Rows of the elements", value: "2, 8, 8, 18", status: "Computed", note: "Pull of light plus refusal of two electrons; known inputs only." },
    { name: "Hydrogen molecule length", value: "0.748 Å", status: "Computed", note: "Measured 0.741 Å." },
    { name: "Angle of water", value: "104.0°", status: "Computed", note: "Measured 104.5°." }
];

const paperChecks = [
    { name: "Mercury's orbit", result: "42.98″ per century", target: "42.98″", kind: "Gravity trade + longest path" },
    { name: "Light bending at the Sun", result: "1.7512″", target: "1.7510 ± 0.0003″", kind: "Both waves share the work equally" },
    { name: "Radar delay to Mars", result: "247 μs", target: "agrees to 2 × 10⁻⁵", kind: "Both waves" },
    { name: "Moving clock at 0.6c", result: "0.998 ± 0.007", target: "1 (relativity)", kind: "Count on many wave sets" },
    { name: "Ball on real crossings", result: "all 24 points within 1.4σ", target: "general relativity", kind: "No force; no law of motion" },
    { name: "Falling feather and hammer", result: "same path", target: "same path", kind: "Count does not know what falls" },
    { name: "Twin effect", result: "traveller never older", target: "relativity", kind: "Longest-path inequality" },
    { name: "No state of rest singled out", result: "rest and motion alike to 1%", target: "Lorentz invariance", kind: "Many grids; cloud voxel" },
    { name: "Antimatter falls", result: "falls", target: "ALPHA-g", kind: "Polarity flips all three waves" },
    { name: "No energy-dependent light speed", result: "none predicted", target: "none seen", kind: "Many grids, postulate F" },
    { name: "Electron mass does not drift", result: "held by best volume", target: "below a few 10⁻¹⁷ per year", kind: "Atomic clocks; phase held" }
];

function statusClass(status) {
    if (status === 'Theorem' || status === 'Lemma' || status === 'Proved' || status === 'Proposition') return 'status-solved';
    if (status === 'Exact' || status === 'Derived') return 'status-solved';
    if (status === 'Fitted') return 'prediction-highlight';
    return '';
}

function generateDerivationsPage() {
    const crt = document.body.classList.contains('crt-mode');

    return `
<h2>${crt ? 'RESULTS AND PROOFS' : 'Results and Proofs'}</h2>
<p>From the primary paper, <a href="#paper"><em>Waves, the Universe and Everything</em></a> (Emergence: 1c15). The paper contains <strong>7 theorems, 21 propositions and 1 lemma</strong>, with 31 figures and 19 tables. What follows is a map of its strongest results, and an honest label on what is proved, computed, fitted or assumed.</p>

<div class="result-grid">
    <div class="result-card"><div class="result-value">7</div><div class="result-label">Theorems</div></div>
    <div class="result-card"><div class="result-value">21</div><div class="result-label">Propositions</div></div>
    <div class="result-card"><div class="result-value">76 / 255</div><div class="result-label">Linked sets of primitives</div></div>
    <div class="result-card"><div class="result-value">17</div><div class="result-label">Known particles in one table</div></div>
</div>

<h2>What the paper proves</h2>
<div class="comparison-scroll">
<table class="data-table results-table">
    <thead><tr><th>#</th><th>Result</th><th>Status</th><th>What it says</th></tr></thead>
    <tbody>
        ${paperTheorems.map((item, i) => `<tr>
            <td${crt ? ' style="color:#00cc33;font-size:0.78rem;"' : ''}>${crt ? String(i + 1).padStart(2, '0') : i + 1}</td>
            <td><strong>${item.name}</strong></td>
            <td class="${statusClass(item.status)}">${item.status}</td>
            <td>${item.note}</td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<h2>Numbers that follow</h2>
<p>These are the paper's headline quantitative results. The status column distinguishes what follows with nothing to fit from the few quantities that are fitted or put in.</p>
<div class="comparison-scroll">
<table class="data-table results-table">
    <thead><tr><th>#</th><th>Number</th><th>Value</th><th>Status</th><th>Note</th></tr></thead>
    <tbody>
        ${paperNumbers.map((item, i) => `<tr>
            <td${crt ? ' style="color:#00cc33;font-size:0.78rem;"' : ''}>${crt ? String(i + 1).padStart(2, '0') : i + 1}</td>
            <td>${item.name}</td>
            <td class="prediction-highlight">${item.value}</td>
            <td class="${statusClass(item.status)}">${item.status}</td>
            <td>${item.note}</td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<h2>Tested against nature</h2>
<div class="comparison-scroll">
<table class="data-table results-table">
    <thead><tr><th>#</th><th>Test</th><th>Result here</th><th>Measured / relativity</th><th>How</th></tr></thead>
    <tbody>
        ${paperChecks.map((item, i) => `<tr>
            <td${crt ? ' style="color:#00cc33;font-size:0.78rem;"' : ''}>${crt ? String(i + 1).padStart(2, '0') : i + 1}</td>
            <td>${item.name}</td>
            <td class="prediction-highlight">${item.result}</td>
            <td>${item.target}</td>
            <td>${item.kind}</td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<h2>Reasons, not proofs</h2>
<div class="paper-columns">
    <div class="paper-panel">
        <h3>Where the paper offers a reason</h3>
        <ul>
            <li><strong>Why no quark is alone:</strong> coloured light must cross itself; the canvas fills with colour and squeezes tethers into a rope. The paper calls this a reason, not a proof, and says the rope's numerical details are not right yet.</li>
            <li><strong>Why gravity looks weak:</strong> a proton is light because colour becomes strong only after many powers of ten. The size of the exponent is safe; the exact value is partly luck.</li>
            <li><strong>Why atoms bind:</strong> the pull of light plus the refusal of two electrons; the rows and bonds are known physics, and the paper says so.</li>
            <li><strong>Why more matter than antimatter:</strong> the two neutrino waves open a known leptogenesis road; the paper applies it and does not claim it. Right-handed neutrinos are too light for the road, and the excess is left open.</li>
        </ul>
    </div>
    <div class="paper-panel">
        <h3>Where the paper says it is put in</h3>
        <ul>
            <li>Family sizes, the charged-lepton phase 38.20°, and the best volume 0.0557.</li>
            <li>Three fitted numbers for the four lower quark levels.</li>
            <li>Force strengths and the top mass in the Higgs relation.</li>
            <li>The speed of light, ℏ, and the square law for quantum odds.</li>
            <li>The threshold for voxels, the voxel size and the strength of charge.</li>
            <li>The quarks' pull on their partners and the wall's steepness.</li>
        </ul>
    </div>
</div>

<div class="callout">
    <strong>The paper's own summary of its status.</strong> It does not give the mixing of quarks and leptons, the sizes of the masses, the strengths of the forces, the size of dark energy, the excess of matter over antimatter, or the identity of dark matter. It has also not yet given a number that was unknown when written down and was then measured.
</div>

<div class="paper-cta-row">
    <a class="paper-cta primary" href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">Read the full proofs in the paper &nearr;</a>
    <a class="paper-cta" href="#predictions">Predictions &amp; tests</a>
    <a class="paper-cta" href="#problems">Open problems</a>
</div>
`;
}

window.generateDerivationsPage = generateDerivationsPage;
