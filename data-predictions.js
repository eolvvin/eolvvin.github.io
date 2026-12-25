// data-predictions.js
// Predictions and tests of the primary paper (Emergence: 1c15)

const exactNumbers = [
    { name: "m<sub>2</sub>/m<sub>3</sub> for neutrinos", exact: "3 &minus; 2&radic;2 = 0.171572875254&hellip;", measured: "0.1716 &plusmn; 0.0013 (JUNO)", rests: "P5; II, III, IV" },
    { name: "&Delta;m<sup>2</sup><sub>21</sub>/&Delta;m<sup>2</sup><sub>31</sub>", exact: "17 &minus; 12&radic;2 = 0.029437251523&hellip;", measured: "0.0295 &plusmn; 0.0004", rests: "P5; II, III, IV" },
    { name: "&Delta;m<sup>2</sup><sub>31</sub>/&Delta;m<sup>2</sup><sub>21</sub>", exact: "17 + 12&radic;2 = 33.970562748&hellip;", measured: "33.9 &plusmn; 0.5", rests: "P5; II, III, IV" },
    { name: "&Sigma;m<sub>&nu;</sub> / &radic;(&Delta;m<sup>2</sup><sub>21</sub>)", exact: "4 + 2&radic;2 = 6.828427125&hellip;", measured: "not measured", rests: "P5; II, III, IV" },
    { name: "Mass of the tau, from e and &mu;", exact: "1776.96903 &plusmn; 0.00004 MeV", measured: "1776.93 &plusmn; 0.09 MeV", rests: "P5; II, III, IV" },
    { name: "Odds of a crossing in the electron family", exact: "1/2, and so Koide's 2/3", measured: "0.499997 &plusmn; 0.000008", rests: "P5; II, III, IV" },
    { name: "Charge of a hydrogen atom", exact: "0", measured: "(0.2 &plusmn; 2.6) &times; 10<sup>&minus;21</sup> e", rests: "P6, P7; III" }
];

const reproducedNumbers = [
    { name: "Generations of charged matter", computed: "3", measured: "3", putIn: "turning waves" },
    { name: "Kinds of light neutrinos", computed: "3", measured: "2.996 &plusmn; 0.007", putIn: "the same table" },
    { name: "Mass of the Higgs", computed: "125.1 &plusmn; 0.8 GeV", measured: "125.2 GeV", putIn: "three forces, the top" },
    { name: "Four lower quark levels", computed: "0.0076, 0.172, 0.078, 0.346", measured: "0.0076, 0.171, 0.079, 0.352", putIn: "three fitted numbers" },
    { name: "Orbit of Mercury, in a century", computed: "42.98&Prime;", measured: "42.98&Prime;", putIn: "the trade, the Sun" },
    { name: "Light bent at the edge of the Sun", computed: "1.7512&Prime;", measured: "1.7510 &plusmn; 0.0003&Prime;", putIn: "the trade, the Sun" },
    { name: "A clock at 0.6c, against relativity", computed: "0.998 &plusmn; 0.007", measured: "1 (relativity)", putIn: "one speed" },
    { name: "The electron as a magnet", computed: "2, with light around it 2.0023", measured: "2.002319", putIn: "strength of light" },
    { name: "The W as a magnet", computed: "2", measured: "1.97 &plusmn; 0.05", putIn: "coloured waves" },
    { name: "Magnet of the neutron over that of the proton", computed: "&minus;0.667", measured: "&minus;0.685", putIn: "three quarks" },
    { name: "Quarks made by light, against muons", computed: "2.17", measured: "2.204 &plusmn; 0.030", putIn: "three colours, thirds" },
    { name: "Life of the tau", computed: "2.910 &times; 10<sup>&minus;13</sup> s", measured: "2.903(5) &times; 10<sup>&minus;13</sup> s", putIn: "life of the muon, one share" },
    { name: "Pion: electron against muon", computed: "1.28 &times; 10<sup>&minus;4</sup>", measured: "1.230(4) &times; 10<sup>&minus;4</sup>", putIn: "three masses" },
    { name: "Kaon: electron against muon", computed: "2.57 &times; 10<sup>&minus;5</sup>", measured: "2.488(10) &times; 10<sup>&minus;5</sup>", putIn: "three masses" },
    { name: "Strength of colour at 474 GeV", computed: "0.096", measured: "0.094", putIn: "its strength at the Z" },
    { name: "Rows of the elements", computed: "2, 8, 8, 18", measured: "2, 8, 8, 18", putIn: "pull of light" },
    { name: "Length of the hydrogen molecule", computed: "0.748 &Aring;", measured: "0.741 &Aring;", putIn: "pull of light" },
    { name: "Angle of water", computed: "104.0&deg;", measured: "104.5&deg;", putIn: "pull of light" }
];

const openPredictions = [
    { statement: "Neutrino masses 0, 8.60(5) and 50.1(3) meV; sum 58.7(3) meV", now: "sum below 52&ndash;64 meV in some fits", test: "cosmology", rests: "P5; II, III" },
    { statement: "Normal mass order", now: "favoured, 3.8&sigma; (nominal)", test: "JUNO, DUNE", rests: "P5; II, III" },
    { statement: "Ratio of the splittings (exact table)", now: "agrees within 1.4%", test: "JUNO", rests: "P5; II, III, IV" },
    { statement: "Neutrinos are their own antiparticles", now: "not known", test: "double beta decay", rests: "P5; II" },
    { statement: "Effective mass 1.4&ndash;3.7 meV in double beta decay (3.7 for shared axes)", now: "below 28&ndash;122 meV", test: "future searches", rests: "P6, P7; III" },
    { statement: "CP phase 256&deg;&ndash;283&deg; or mirror range, only for shared axes", now: "207&deg;, 194&deg; (fits)", test: "DUNE, Hyper-K", rests: "P6, P7; III" },
    { statement: "Tau mass (exact table)", now: "agrees within 0.09 MeV", test: "BESIII, Belle II", rests: "P5; II, III, IV" },
    { statement: "No fourth charged lepton of the same kind", now: "three seen", test: "colliders", rests: "P5; II, III" },
    { statement: "Dark energy is one constant, w = &minus;1", now: "data lean toward a changing one by 2.7&ndash;4.2&sigma;", test: "DESI, Euclid", rests: "postulates D, I" },
    { statement: "No extra light species (first door)", now: "below about 0.08 with helium and deuterium", test: "microwave background", rests: "postulate H, two hands" },
    { statement: "Gravity links two small masses: 0.054 of a full link", now: "no experiment yet", test: "proposed tests", rests: "I; postulate J" },
    { statement: "Length and time do not tremble on the Planck scale", now: "no trembling seen", test: "QUEST, GQuEST", rests: "postulates A, I" },
    { statement: "No force wave ends the proton", now: "none seen", test: "Hyper-K", rests: "postulate K" },
    { statement: "Matter does not glow by itself; no size is too large for being in two places", now: "no glow 1&ndash;140 keV; fringes of clusters of 170,000 au", test: "larger clusters, xenon detectors", rests: "postulate R; odds" },
    { statement: "The neutron has one life, however it is measured", now: "stored 878.4(5) s; beams 888.0(2.0) and 877.2<sup>+4.4</sup><sub>&minus;4.0</sub> s", test: "new beam tests", rests: "postulate R; ladder" },
    { statement: "Lasting elementary matter has spin one half only", now: "all known", test: "dark matter searches", rests: "postulate O, only-half proposition" }
];

const outOfReach = [
    { statement: "Neutrino weight 8.8(1) meV in tritium decay", putIn: "small splitting, mixing", why: "far below planned limits", rests: "P5; II, III" },
    { statement: "Old neutrinos of the Big Bang are caught 1.18 times as often as if they were not their own antiparticles", putIn: "small splitting, mixing; known method", why: "no detector yet", rests: "P5; II, III" },
    { statement: "Right-handed W at 4 &times; 10<sup>10</sup> GeV", putIn: "the three force strengths", why: "energy too high", rests: "postulate H, two hands" },
    { statement: "Right-handed neutrinos at about 3 &times; 10<sup>6</sup> and 1.7 &times; 10<sup>7</sup> GeV; a third at most about 240 GeV", putIn: "the two Higgs sizes", why: "energy too high", rests: "postulate H, two hands" },
    { statement: "A black hole ends at 0.2&ndash;0.4 Planck masses", putIn: "a voxel of 1.7 Planck lengths", why: "no hole seen to end", rests: "postulate D" }
];

const openProblems = [
    { item: "The phase", status: "A best volume holds it at 38.20&deg;. Why does the volume have this best size? A reason must treat the three members differently, or be of high order.", where: "&sect; hold" },
    { item: "Mixing", status: "For which state of rest do quarks mix little and leptons much? With scale dependence this is one of the two deepest open points.", where: "&sect; plane" },
    { item: "Pull between quarks", status: "Why do only families with colour pull on their partners? Why are the up family's own crossings about four times weaker? Why leave out mixed triples?", where: "&sect; quark" },
    { item: "The wall", status: "Why does the limit on strengths grow so steeply, and why does part of it act on each wave by itself?", where: "&sect; keep" },
    { item: "The mass scale", status: "The rule gives mass ratios. The size of each family is put in, and both lepton families sit at 45&deg; with sizes differing by ~10<sup>10</sup>.", where: "&sect; open" },
    { item: "One function", status: "Can the form of W and the strength at which the canvas is filled be derived? Is there one reason for both walls?", where: "&sect; whole" },
    { item: "No state of rest", status: "The voxel as a cloud removes the danger at the price of a rhythm without chance. What keeps the rhythm so exact?", where: "&sect; four counts" },
    { item: "The numbers of the rope", status: "The reason for the rope is given; its thickness, the depth of the filling and the heat at which it melts are not right yet.", where: "&sect; rope" },
    { item: "Dark energy", status: "One constant is left. What sets its size, and why is it near the density of matter today?", where: "&sect; dark" },
    { item: "Dark matter", status: "The gravity is Einstein's at every distance, so the evidence stands. What dark matter is made of remains open.", where: "&sect; open" },
    { item: "Lightest neutrino", status: "The two-wave family gives two masses, so the third has none from the rule. Gravity may give it a mass below 10<sup>&minus;6</sup> eV.", where: "&sect; once" },
    { item: "Once and twice", status: "Why must each hand cross its family? The paper leans on this for 2/3 versus 3/4.", where: "&sect; once" },
    { item: "Scale dependence", status: "2/3 holds for physical masses and not for masses at one high energy. The paper calls this the most serious condition.", where: "&sect; conditions" },
    { item: "One outcome only", status: "Why is a wave caught at one place only? The square law is assumed.", where: "&sect; odds" },
    { item: "Free numbers", status: "The threshold for voxels, the voxel size and the strength of charge are not derived. The Higgs filling and its size remain open.", where: "&sect; open" },
    { item: "The excess of matter", status: "The right-handed neutrinos are too light for the known leptogenesis road. What made the excess?", where: "&sect; bary" }
];

function predRow(cells, crt) {
    return `<tr>${cells.map((cell, i) => `<td${i === 0 ? ` style="${crt ? 'color:#00cc33;font-size:0.78rem;' : ''}"` : ''}>${cell}</td>`).join('')}</tr>`;
}

function generatePredictionsPage() {
    const crt = document.body.classList.contains('crt-mode');

    const exactRows = exactNumbers.map((item, i) => predRow([
        crt ? String(i + 1).padStart(3, '0') : i + 1,
        item.name,
        `<span class="prediction-highlight">${item.exact}</span>`,
        item.measured,
        `<span class="mini-note">${item.rests}</span>`
    ], crt)).join('');

    const reproducedRows = reproducedNumbers.map((item, i) => predRow([
        crt ? String(i + 1).padStart(3, '0') : i + 1,
        item.name,
        `<span class="prediction-highlight">${item.computed}</span>`,
        item.measured,
        `<span class="mini-note">${item.putIn}</span>`
    ], crt)).join('');

    const openRows = openPredictions.map((item, i) => predRow([
        crt ? String(i + 1).padStart(3, '0') : i + 1,
        item.statement,
        item.now,
        `<span class="prediction-highlight">${item.test}</span>`,
        `<span class="mini-note">${item.rests}</span>`
    ], crt)).join('');

    const outRows = outOfReach.map((item, i) => predRow([
        crt ? String(i + 1).padStart(3, '0') : i + 1,
        item.statement,
        item.putIn,
        item.why,
        `<span class="mini-note">${item.rests}</span>`
    ], crt)).join('');

    return `
<h2>${crt ? 'PREDICTIONS :: CANVAS MODEL' : 'Predictions and Tests'}</h2>
<p>From <a href="#paper"><em>Waves, the Universe and Everything</em></a> (Emergence: 1c15). The paper sorts what follows by what experiments can do with it: numbers with many digits, statements not yet decided, consequences out of reach, and agreement with what is already known. It names what each rests on and how each could fail.</p>

<div class="callout">
    <strong>The sharpest test.</strong> The neutrino splitting ratio is <span class="math-inline">&Delta;m<sup>2</sup><sub>21</sub>/&Delta;m<sup>2</sup><sub>31</sub> = 17 &minus; 12&radic;2 = 0.029437251523&hellip;</span>, with nothing to adjust. JUNO now gives 0.0295 &plusmn; 0.0004. After six years it expects about 0.0001 for this ratio; a value outside 0.0291&ndash;0.0298 would refute the rule by three standard deviations.
</div>

<h3>Numbers with many digits</h3>
<p>These follow from &ldquo;half alike&rdquo; and have no fitted error of their own. The digits are those of the bare rule. Small corrections from outside, such as gravity, could move the neutrino ratios in the fourth or fifth digit and the tau mass in the second decimal.</p>
<div class="comparison-scroll">
<table class="data-table predictions-table">
    <thead><tr><th>#</th><th>Number</th><th>Exact value</th><th>Measured</th><th>Rests on</th></tr></thead>
    <tbody>${exactRows}</tbody>
</table>
</div>

<h3>Calculated and measured</h3>
<p>Most of these were known before, and other theories give them too. They show how far one picture reaches. The last column names what was put in.</p>
<div class="comparison-scroll">
<table class="data-table predictions-table">
    <thead><tr><th>#</th><th>Number</th><th>Here</th><th>Measured</th><th>Put in</th></tr></thead>
    <tbody>${reproducedRows}</tbody>
</table>
</div>

<h3>Not yet decided</h3>
<p>None of these is proved by a measurement so far, and each can fail. The neutrino masses, their order, the ratio, the effective mass, the tritium weight and the count of old neutrinos all hang on one rule: two plain waves that are half alike.</p>
<div class="comparison-scroll">
<table class="data-table predictions-table">
    <thead><tr><th>#</th><th>Statement</th><th>Measured now</th><th>Tested by</th><th>Rests on</th></tr></thead>
    <tbody>${openRows}</tbody>
</table>
</div>

<h3>What would refute it</h3>
<div class="callout">
    <ul>
        <li>An inverted neutrino mass order, or a mass sum clearly above 0.062 eV.</li>
        <li>A splitting ratio away from 0.02944; JUNO alone gives 0.0295 &plusmn; 0.0004 now.</li>
        <li>A double beta decay rate needing more than 4 meV, or a proof that neutrinos differ from their antiparticles.</li>
        <li>A fourth charged lepton of the same kind.</li>
        <li>A dark energy proved to change: the framework says w = &minus;1 today and at all past times.</li>
        <li>A force wave that ends the proton.</li>
    </ul>
</div>
<p>If every measurement of the next years hits the ratio, the sum, the tau mass and the Higgs mass, the paper says the rules become about 40 times more likely than numbers left free. That is support and not proof.</p>

<h3>Out of reach</h3>
<p>A statement can be true although nobody can test it. It then cannot count as support either, so the paper lists these apart.</p>
<div class="comparison-scroll">
<table class="data-table predictions-table">
    <thead><tr><th>#</th><th>Statement</th><th>Put in</th><th>Why out of reach</th><th>Rests on</th></tr></thead>
    <tbody>${outRows}</tbody>
</table>
</div>

<h3>Open problems</h3>
<p>The paper's own list of what remains open. These are not hidden in a footnote; they are part of the status of the framework.</p>
<div class="comparison-scroll">
<table class="data-table">
    <thead><tr><th>#</th><th>Open question</th><th>What the paper says</th><th>Where</th></tr></thead>
    <tbody>
        ${openProblems.map((item, i) => `<tr>
            <td${crt ? ' style="color:#00cc33;font-size:0.78rem;"' : ''}>${crt ? String(i + 1).padStart(2, '0') : i + 1}</td>
            <td><strong>${item.item}</strong></td>
            <td>${item.status}</td>
            <td><span class="mini-note">${item.where}</span></td>
        </tr>`).join('')}
    </tbody>
</table>
</div>

<div class="archive-note">
    Primary source: <a href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">${PRIMARY_PAPER.title}</a>, ${PRIMARY_PAPER.author}, ${PRIMARY_PAPER.date}, ${PRIMARY_PAPER.series}, doi:${PRIMARY_PAPER.doi}. Measurements quoted in the paper are those available at the time of writing, December 2026.
</div>
`;
}

window.generatePredictionsPage = generatePredictionsPage;
