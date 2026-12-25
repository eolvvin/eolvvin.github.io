// data-framework.js
// Framework / foundations of the primary paper (Emergence: 1c15)

function generateFrameworkPage() {
    const crt = document.body.classList.contains('crt-mode');
    const sectionStyle = `margin-top: 3rem; margin-bottom: 0.75rem;`;
    const subsectionStyle = `margin-top: 2rem; margin-bottom: 0.5rem;`;
    const paraStyle = `margin-bottom: 1.25rem; line-height: 1.85; font-size: 1rem;`;

    const postulates = [
        ["A", "Order without distance", "Points pulse and send out waves. Before voxels there is order and no distance; distance is a count, and time is a count of voxels."],
        ["B", "Threshold events", "A crossing past the limit makes a voxel or a particle at a place. The odds follow the squared amplitude."],
        ["C", "Gravity is a trade", "Near a mass ψ + χ = 2, with lengths scaling as ψ² and clocks at χ/ψ."],
        ["D", "Fixed density and tension", "Away from energy the density of voxels is fixed, so a ripple only reshapes it. Tension springs back."],
        ["E", "Smallest wavelength", "Past a smallest wavelength the space–time wave breaks into a space wave and a time wave."],
        ["F", "A lattice of many grids", "Many space and time waves make many grids laid over one another; the combined pattern has no special direction."],
        ["G", "Dissolution", "Dissolved matter and space return as canvas wave. Energy is conserved and the wave flows out through the canvas."],
        ["H", "First crossing", "The Big Bang is the first crossing of the space wave and the time wave, everywhere at once."],
        ["I", "Creation", "Voxels are created by waves that cross in a rhythm, each helping to create more. A voxel is a small cloud."],
        ["J", "Mass wave", "Gravity is a third wave crossing the space and time waves; its uniform resting level cannot be seen."],
        ["K", "Polarity field", "Polarity switches the sign of the space, time and mass waves together. A local flip is an antiparticle."],
        ["L", "Charge wave", "Charge is a separate wave of fixed size; crossing polarity gives it a sign."],
        ["M", "Half-twist and spin", "A matter wave turns a half-twist per round. Polarity says which way it turns. A charge wave and a rotation wave sustain light."],
        ["N", "Direction", "The time wave crosses a handed twist. One polarity flip reverses time and handedness together."],
        ["O", "Closed and open waves", "Matter waves are closed loops with a half-twist; force carriers are open waves."],
        ["P", "Curled directions", "Some directions are open and some curled. A curled direction holds no voxels, so a turn along it costs no length and gives whole-number charge."],
        ["Q", "Scale", "Scale is amplitude set against dimension. A wave thins as it spreads over open directions."],
        ["R", "Growth and decay", "Growth and decay are one rule: a particle left to itself has a fixed chance per tick of falling below the threshold."]
    ];

    return `
<div class="paper-hero compact">
    <div class="paper-kicker">${crt ? 'FOUNDATIONS :: EMERGENCE 1C15' : 'Foundations · Emergence: 1c15'}</div>
    <h1>Four Pillars.<br>Eight Primitives.<br>Eighteen Postulates.</h1>
    <div class="paper-subtitle">The foundations of <em>Waves, the Universe and Everything</em>, in the paper's own form.</div>
    <div class="paper-cta-row">
        <a class="paper-cta primary" href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">Read the primary paper &nearr;</a>
        <a class="paper-cta" href="#paper">Paper showcase</a>
        <a class="paper-cta" href="#predictions">Tests &amp; predictions</a>
    </div>
</div>

<div class="archive-note">
    This page is aligned with the current primary paper, <a href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">${PRIMARY_PAPER.title}</a>. Earlier formulations of the wider program are preserved in the Emergence Series archive.
</div>

<h2>The four pillars</h2>
<p style="${paraStyle}">The framework rests on four equations. The first says what can happen, the second what does happen, the third how the results are organised, and the fourth where they settle. Together they form a loop: waves propose, the threshold decides, the levels remember, and the feed equation adjusts what has formed.</p>

<h4 style="${subsectionStyle}">Pillar I · Wave equation with back-reaction</h4>
<div id="framework-equation" class="equation-fullwidth"></div>
<p style="${paraStyle}">Every field on the canvas is a wave. With the right-hand side zero, the equation describes an open wave; it is linear, so open waves add. The right-hand side is the back-reaction: <em>J<sub>i</sub></em> is the source left by closed waves, and two waves together can drive a third.</p>

<h4 style="${subsectionStyle}">Pillar II · Crossing and threshold</h4>
<div id="threshold-equation" class="core-equation"></div>
<p style="${paraStyle}">Structure appears where two waves cross, and a crossing becomes definite when their product passes a limit. Until then the two waves are undecided. For families, the threshold is not a separate rule: it follows from the equation of the whole loop.</p>

<h4 style="${subsectionStyle}">Pillar III · Eigenvalue equation</h4>
<div id="eigenvalue-equation" class="core-equation"></div>
<p style="${paraStyle}">What lasts is set by the levels of a table. For a particle family, the entries are the overlaps between its waves. The levels cannot be negative and sum to the number of waves, N. Their shares give the mass ratios.</p>

<h4 style="${subsectionStyle}">Pillar IV · Feed equation</h4>
<div id="steering-equation" class="core-equation"></div>
<p style="${paraStyle}">What has formed keeps adjusting toward an attractor. For crossing waves the energy is <em>E</em> = &minus;&sum;<sub>i&lt;j</sub> <em>s<sub>ij</sub></em><sup>2</sup>, so the waves move toward whole crossings. For equal waves the attractor is the closed family.</p>

<h2>The eight primitives</h2>
<p style="${paraStyle}">Four dynamic primitives describe change; four property primitives describe what a wave carries. The four dynamic primitives form a ring, each paired with one property primitive.</p>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>#</th><th>Primitive</th><th>What it is</th><th>Type</th></tr></thead>
    <tbody>
        <tr><td>P1</td><td>Order</td><td>What comes before what</td><td>Dynamic</td></tr>
        <tr><td>P2</td><td>Amplitude</td><td>Strength of a wave</td><td>Dynamic</td></tr>
        <tr><td>P3</td><td>Acceleration</td><td>Change of that strength</td><td>Dynamic</td></tr>
        <tr><td>P4</td><td>Polarity</td><td>A two-way sign</td><td>Dynamic</td></tr>
        <tr><td>P5</td><td>Chirality</td><td>Handedness</td><td>Property</td></tr>
        <tr><td>P6</td><td>Dimension</td><td>Independent directions</td><td>Property</td></tr>
        <tr><td>P7</td><td>Angle</td><td>Phase and rotation</td><td>Property</td></tr>
        <tr><td>P8</td><td>Charge</td><td>Coupling to the charge wave</td><td>Property</td></tr>
    </tbody>
</table>
</div>

<h3>The eight linked pairs</h3>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Pair</th><th>Reading</th><th>Pair</th><th>Reading</th></tr></thead>
    <tbody>
        <tr><td>P1P2</td><td>space wave</td><td>P1P5</td><td>direction of time</td></tr>
        <tr><td>P2P3</td><td>mass; first generation</td><td>P2P6</td><td>scale</td></tr>
        <tr><td>P3P4</td><td>growth and decay</td><td>P3P7</td><td>rotation</td></tr>
        <tr><td>P4P1</td><td>time wave</td><td>P4P8</td><td>sign of charge</td></tr>
    </tbody>
</table>
</div>

<h2>255 sets, 76 linked</h2>
<p style="${paraStyle}">Eight primitives form 2<sup>8</sup> &minus; 1 = 255 sets. A set is <strong>linked</strong> if one can walk between any two of its primitives along the eight links without leaving the set. A single primitive counts as linked.</p>

<div class="theorem-card">
    <div class="theorem-label">Proposition · The count of linked sets</div>
    <p>(a) Of the 255 sets, exactly 76 are linked. (b) In a linked set of two or more primitives, no property primitive appears without its dynamic partner.</p>
    <p class="proof-note">A property primitive has only one link, to its partner, so it can be reached only through that partner. The ring contributes 4 pieces of length 1, 4 of length 2, 4 of length 3 and 1 of length 4; each piece of length k has 2<sup>k</sup> choices of partners. This gives 4&middot;2 + 4&middot;4 + 4&middot;8 + 16 = 72 sets, plus the four single property primitives = 76.</p>
</div>

<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>Primitives in the set</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>Total</th></tr></thead>
    <tbody>
        <tr><td>All sets</td><td>8</td><td>28</td><td>56</td><td>70</td><td>56</td><td>28</td><td>8</td><td>1</td><td><strong>255</strong></td></tr>
        <tr><td>Linked sets</td><td>8</td><td>8</td><td>12</td><td>17</td><td>16</td><td>10</td><td>4</td><td>1</td><td><strong>76</strong></td></tr>
    </tbody>
</table>
</div>
<p>The paper keeps the links as a guide, not a law. In a control test, 5 of 17 randomly chosen unlinked sets of four had a known phenomenon that needs all four and does not split, against 9 of 17 linked sets: a gap that arises by chance about one time in six. The count of 76 does not depend on that reading.</p>

<h2>The eighteen postulates</h2>
<div class="paper-table-wrap">
<table class="data-table">
    <thead><tr><th>#</th><th>Postulate</th><th>What it says</th></tr></thead>
    <tbody>
        ${postulates.map(([letter, name, text]) => `<tr><td>${letter}</td><td><strong>${name}</strong></td><td>${text}</td></tr>`).join('')}
    </tbody>
</table>
</div>
<p>The paper's "method of crisscrossing intuitions" lists 83 lines to known facts from the 18 postulates, of which 39 are direct. It records clashes and rejected lines as well. The postulates were reached by intuition first and checked afterwards.</p>

<h2>The whole loop in one function</h2>
<p style="${paraStyle}">The four pillars can be written as one equation, with the strengths <em>A<sub>i</sub></em> (the large) and the properties |i&rang; (the small) driven by one function <em>W</em>:</p>
<div class="equation-card">
$$\\mathcal D\\,X=\\nabla_{\\!X}\\mathcal W(X),\\qquad
W=\\frac g2\\sum_{i<j}A_i^4A_j^4\\left[s_{ij}^2-b(1-s_{ij}^2)\\right]-\\frac12\\sum_i\\omega_i^2A_i^2-S$$
</div>
<p style="${paraStyle}">The first term feeds waves through their crossings; a crossing that is not whole has a cost <em>b</em> &gt; 0. The second is the price of existing, and <em>S</em> is a steep but soft wall. Faint waves lose and strong ones win, so the threshold comes out of the equation rather than being put in. The equation is a frame that joins the parts of the paper; it is not a postulate from which everything else is derived.</p>

<h2>What these foundations do not claim</h2>
<div class="callout">
    <strong>The paper is explicit about the boundary of the argument.</strong>
    <ul>
        <li>Mixing of quarks and leptons is not explained.</li>
        <li>The sizes of the families and the sizes of the forces are put in.</li>
        <li>The square law for quantum odds is assumed; the noise of many waves does not supply it.</li>
        <li>The threshold for voxels, the voxel size and the strength of charge are not derived.</li>
        <li>Dark energy is one constant, but its size is not predicted. Dark matter's identity remains open.</li>
    </ul>
</div>

<div class="paper-cta-row">
    <a class="paper-cta primary" href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
    <a class="paper-cta" href="#predictions">What can test it</a>
    <a class="paper-cta" href="#problems">What remains open</a>
</div>
`;
}

window.generateFrameworkPage = generateFrameworkPage;
