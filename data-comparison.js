// data-comparison.js
// Comparison to other work, following the primary paper (Emergence: 1c15)

const comparisonRows = [
    { area: "Koide, Foot, Brannen", before: "Koide found the relation; Foot read it as an angle of 45°; Brannen tied three generations to three perpendicular spin directions and obtained the levels.", adds: "The rule that selects perpendicular directions, and the proof that the count is three." },
    { area: "Alikhanov, Strumia", before: "The number 3/4 and the common form (N+1)/2N are theirs. Saad catalogued mass textures that satisfy both relations.", adds: "A reason why N is two in one case and three in the other." },
    { area: "Yu and Ma", before: "Associates three generations with three quaternion units, one the product of the other two.", adds: "The closure rule for waves and its proof in any dimension." },
    { area: "Quantum information", before: "Commutators and triple products of spin states are known measures of handedness.", adds: "The reading of a crossing as the order-dependent commutator, and its use for the number and masses of families." },
    { area: "Causal sets", before: "Spacetime is a count of events with no special direction; the count in the past varies by its square root.", adds: "An event is the crossing of two waves, nothing is strewn by chance, and the noise fades within a few beats." },
    { area: "Collapse models", before: "Discrete events may create space; a universe can come out of colliding waves in an already existing space.", adds: "The crossing of a space wave and a time wave, with a fixed total, as the event that makes the places." },
    { area: "Wave lattices with a threshold", before: "Several works let spacetime form from waves that pass a threshold; the general idea is not new.", adds: "A specific count: three waves make matter, four make a voxel, and one rule gives both." },
    { area: "String theory", before: "Matter is described by closed one-dimensional objects; curled directions are allowed.", adds: "A loop is made when waves cross and pass a threshold; it is not fundamental." },
    { area: "Loop quantum gravity", before: "Space is made of discrete pieces with no background; area and volume have fixed spectra.", adds: "The pieces are events made by crossings, and their size is not yet fixed." },
    { area: "Quantum theory", before: "The formalism is ordinary quantum states, and the framework keeps its predictions.", adds: "A physical picture of the moment an outcome becomes definite. The square law for the odds is assumed." },
    { area: "Inflation", before: "Rapid early expansion explains why distant regions agree.", adds: "The first crossing takes place everywhere at once. The paper has not derived a duration or the pattern of early unevenness." },
    { area: "General relativity", before: "Gravity is exactly Einstein's, with the tested solutions.", adds: "The same equations written as a trade between a space wave and a time wave. A difference is expected only at the smallest wavelength." },
    { area: "Two-handed theories", before: "A right-handed weak force is that of Pati and Salam; the two Higgs waves with the vanishing push-back are those of Hall and Harigaya.", adds: "Reasons for the setting, and the link to the counts once and twice." },
    { area: "CPT-symmetric universe", before: "Boyle, Finn and Turok place an antimatter image on the other side of the Big Bang.", adds: "Postulates H and K allow the same picture." }
];

function generateComparisonPage() {
    const crt = document.body.classList.contains('crt-mode');

    return `
<h2>${crt ? 'COMPARISON TO OTHER WORK' : 'Comparison to Other Work'}</h2>
<p>From the primary paper, <a href="#paper"><em>Waves, the Universe and Everything</em></a> (Emergence: 1c15). The paper's comparison is deliberately narrow: it names what was known before, then says what this paper adds. The paper notes that its comparison is based on a limited search of the literature.</p>

<div class="archive-note">
    This page replaces the older scoreboard comparison. The current paper does not claim zero free parameters, does not claim to solve the Millennium Prize problems, and does not claim a new number predicted before it was measured. Its case is the one rule and the exact numbers listed here and on the <a href="#derivations">Results</a> page.
</div>

<h2>Known before, and what this paper adds</h2>
<div class="comparison-scroll">
<table class="data-table comparison-paper-table">
    <thead><tr><th>Area</th><th>Known before</th><th>What this paper adds</th></tr></thead>
    <tbody>
        ${comparisonRows.map(row => `<tr>
            <td><strong>${row.area}</strong></td>
            <td>${row.before}</td>
            <td>${row.adds}</td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<h2>The three contributions the paper puts first</h2>
<div class="feature-grid">
    <div class="feature-card">
        <div class="feature-index">01</div>
        <h3>One rule for two, three and four</h3>
        <p>A crossing makes a third wave with odds one half to both parents. Turning waves close into a family of three; plain waves stop at two; waves at rest together settle as four. Three makes matter, four makes a voxel, and both come from the same pair term.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">02</div>
        <h3>One rule for 2/3 and 3/4</h3>
        <p>Koide's 2/3 for charged leptons and Alikhanov's 3/4 for neutrinos are the same 45° rung, Q_N = (N+1)/2N. The count N is three for turning waves and two for plain waves. The paper gives the reason for the count.</p>
    </div>
    <div class="feature-card">
        <div class="feature-index">03</div>
        <h3>One trade for gravity and time</h3>
        <p>ψ + χ = 2 is exactly Schwarzschild around a mass. The same longest-path rule gives Mercury's shift, moving clocks, the twin effect, and the fall of a ball on crossings of waves. Time is a count of voxels.</p>
    </div>
</div>

<h2>What the paper says it does not do</h2>
<div class="callout">
    <strong>It is not a finished theory of everything.</strong>
    <ul>
        <li>It does not derive the mixing of quarks and leptons.</li>
        <li>It does not derive the sizes of the families or the strengths of the forces.</li>
        <li>It does not derive the size of dark energy, the identity of dark matter, or the excess of matter over antimatter.</li>
        <li>It assumes the square law for quantum odds.</li>
        <li>It has not yet given a number that was unknown when written down and was then measured.</li>
    </ul>
</div>
<p>What it does offer is a different kind of claim: that one event and one rule can carry a remarkably long way, and that the places where they stop are named. The exact numbers are finished; the fitted numbers are labelled; the falsifiers are explicit.</p>

<h2>Related work in the wider series</h2>
<p>The Emergence Series archive contains earlier formulations and companion papers. The current paper revises four points from <em>Emergence I</em>: one lattice becomes many grids; gravity becomes a trade between two amplitudes; the cosmological constant is reformulated as one unfitted constant; and quantum chance is assumed rather than derived from the noise of many waves. The <a href="#series">Series</a> page preserves the archive.</p>

<div class="paper-cta-row">
    <a class="paper-cta primary" href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
    <a class="paper-cta" href="#predictions">Predictions &amp; tests</a>
    <a class="paper-cta" href="#problems">Open problems</a>
</div>
`;
}

window.generateComparisonPage = generateComparisonPage;
