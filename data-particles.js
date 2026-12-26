// data-particles.js
// Table of Particles showcase page for the primary paper (Emergence Series: 1c15)

function tpSpiralPath() {
    let d = "";
    for (let t = 0; t <= 6 * Math.PI + 0.001; t += 0.04) {
        const r = 16 + 6.2 * t;
        const x = 180 + r * Math.cos(t);
        const y = 160 + r * Math.sin(t);
        d += (d ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
}

function generateParticleTablePage() {
    const crt = document.body.classList.contains('crt-mode');
    const p = PRIMARY_PAPER;

    const matterFamilies = [
        {
            name: "Neutrinos",
            note: "neutral leptons · Majorana predicted",
            color: "var(--tp-teal)",
            cells: [
                ["ν<sub>e</sub>", "electron neutrino", "0", "1"],
                ["ν<sub>μ</sub>", "muon neutrino", "0", "1"],
                ["ν<sub>τ</sub>", "tau neutrino", "0", "1"]
            ],
            pred: ["ν<sub>R</sub>", "three", "predicted"]
        },
        {
            name: "Charged leptons",
            note: "the Koide family",
            color: "var(--tp-cyan)",
            cells: [
                ["e", "electron", "−1", "1"],
                ["μ", "muon", "−1", "1"],
                ["τ", "tau", "−1", "1"]
            ],
            pred: ["—", "no fourth", ""]
        },
        {
            name: "Up-type quarks",
            note: "charge +2/3 · three colours",
            color: "var(--tp-amber)",
            cells: [
                ["u", "up", "+2/3", "3"],
                ["c", "charm", "+2/3", "3"],
                ["t", "top", "+2/3", "3"]
            ],
            pred: ["—", "no fourth", ""]
        },
        {
            name: "Down-type quarks",
            note: "charge −1/3 · three colours",
            color: "var(--tp-violet)",
            cells: [
                ["d", "down", "−1/3", "3"],
                ["s", "strange", "−1/3", "3"],
                ["b", "bottom", "−1/3", "3"]
            ],
            pred: ["—", "no fourth", ""]
        }
    ];

    const matterRows = matterFamilies.map(fam => `
        <tr>
            <th class="tp-family" style="--tp-accent:${fam.color}">
                <span class="tp-family-name"><i class="tp-dot"></i>${fam.name}</span>
                <span class="tp-family-sub">${fam.note}</span>
            </th>
            ${fam.cells.map(c => `
                <td>
                    <div class="tp-particle" style="--tp-accent:${fam.color}">
                        <span class="tp-sym">${c[0]}</span>
                        <span class="tp-name">${c[1]}</span>
                        <span class="tp-badges">
                            <span class="tp-badge tp-badge-q">q ${c[2]}</span>
                            <span class="tp-badge tp-badge-c">colour ${c[3]}</span>
                        </span>
                    </div>
                </td>`).join("")}
            <td>
                <div class="tp-particle tp-pred" style="--tp-accent:${fam.color}">
                    <span class="tp-sym">${fam.pred[0]}</span>
                    <span class="tp-name">${fam.pred[1]}</span>
                    ${fam.pred[2] ? `<span class="tp-badges"><span class="tp-badge tp-badge-pred">${fam.pred[2]}</span></span>` : ""}
                </div>
            </td>
        </tr>
    `).join("");

    const forceCards = [
        { sym: "γ", name: "Photon", role: "electromagnetic force wave · spin 1", status: "observed", cls: "obs" },
        { sym: "g", name: "Gluons", role: "colour force waves · eight · spin 1", status: "observed", cls: "obs" },
        { sym: "W<sup>±</sup>", name: "Charged weak bosons", role: "charge-changing weak force wave · spin 1", status: "observed", cls: "obs" },
        { sym: "Z", name: "Neutral weak boson", role: "neutral weak force wave · spin 1", status: "observed", cls: "obs" },
        { sym: "h", name: "Higgs", role: "scalar / mass-generation wave · spin 0", status: "observed", cls: "obs" },
        { sym: "ν<sub>R</sub>", name: "Three right-handed neutrinos", role: "right-handed partners · one per generation", status: "predicted", cls: "pred" },
        { sym: "W<sub>R</sub>", name: "Right-handed W", role: "right-handed weak wave", status: "predicted", cls: "pred" },
        { sym: "H<sub>R</sub>", name: "Second Higgs wave", role: "scalar partner", status: "predicted", cls: "pred" },
        { sym: "3", name: "No fourth generation", role: "family closes at three · primitives used up", status: "boundary", cls: "bound" }
    ];

    const forceGrid = forceCards.map(f => `
        <div class="tp-force tp-force-${f.cls}">
            <div class="tp-force-top">
                <span class="tp-force-sym">${f.sym}</span>
                <span class="tp-status tp-status-${f.cls}">${f.status}</span>
            </div>
            <div class="tp-force-name">${f.name}</div>
            <div class="tp-force-role">${f.role}</div>
        </div>
    `).join("");

    return `
<div class="paper-hero compact">
    <div class="paper-kicker">${crt ? p.series.toUpperCase() : p.series}</div>
    <h1>The Periodic Table<br>of Particles</h1>
    <div class="paper-subtitle">Rows are families. Columns are generations. The twelve matter multiplets, the primitive cube, and the open waves that carry the forces.</div>
    <div class="paper-meta">${p.author} &middot; ${p.date} &middot; <a href="${p.url}" target="_blank" rel="noopener noreferrer">doi.org/${p.doi}</a></div>
    <div class="paper-cta-row">
        <a class="paper-cta primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
        <a class="paper-cta" href="#derivations">Results &amp; proofs</a>
        <a class="paper-cta" href="#predictions">Predictions &amp; tests</a>
    </div>
</div>

<div class="tp-page">

<section class="tp-section">
    <div class="tp-section-head">
        <div class="tp-kicker">01</div>
        <div>
            <h2>The matter table</h2>
            <p>Rows are families; columns are generations. Each tile carries charge and colour multiplicity. The right-hand column shows the predicted right-handed partners and the closing of the table at three generations.</p>
        </div>
    </div>
    <div class="tp-table-scroll">
        <table class="tp-matter-table">
            <thead>
                <tr>
                    <th>Family</th>
                    <th>Generation I</th>
                    <th>Generation II</th>
                    <th>Generation III</th>
                    <th>Predicted right hand</th>
                </tr>
            </thead>
            <tbody>${matterRows}</tbody>
        </table>
    </div>
    <div class="tp-counts">
        <div class="tp-count"><strong>16</strong><span>primitive states per generation</span></div>
        <div class="tp-count"><strong>12</strong><span>matter multiplets</span></div>
        <div class="tp-count"><strong>17</strong><span>known particles incl. forces + Higgs</span></div>
        <div class="tp-count"><strong>+3</strong><span>predicted extras (ν<sub>R</sub>, W<sub>R</sub>, H<sub>R</sub>)</span></div>
    </div>
    <div class="tp-callout">
        <strong>How the counts fit.</strong> The 16 primitive states count colour copies and antiparticles; the 12 matter multiplets count each colour multiplet once; the 17 known particles add the four force carriers and the Higgs. The predicted right-handed partners stand beyond the observed core.
    </div>
</section>

<section class="tp-section">
    <div class="tp-section-head">
        <div class="tp-kicker">02</div>
        <div>
            <h2>The primitive cube</h2>
            <p>Three alike pairs of primitives give a cube; matter is one tetrahedron, antimatter the opposite one. The fourth pair is the charge sign. The charge rule is then fixed: q = m/3 − f.</p>
        </div>
    </div>
    <div class="tp-cube-layout">
        <div class="tp-panel">
            <h3>Three alike pairs · 8 corners</h3>
            <svg class="tp-cube" viewBox="0 0 380 330" role="img" aria-label="Cube of the three alike primitive pairs, with matter tetrahedron in teal and antimatter tetrahedron in amber">
                <g>
                    <line class="tp-cube-edge" x1="100" y1="75" x2="240" y2="75"/>
                    <line class="tp-cube-edge" x1="240" y1="75" x2="240" y2="195"/>
                    <line class="tp-cube-edge" x1="240" y1="195" x2="100" y2="195"/>
                    <line class="tp-cube-edge" x1="100" y1="195" x2="100" y2="75"/>
                    <line class="tp-cube-edge" x1="150" y1="130" x2="290" y2="130"/>
                    <line class="tp-cube-edge" x1="290" y1="130" x2="290" y2="250"/>
                    <line class="tp-cube-edge" x1="290" y1="250" x2="150" y2="250"/>
                    <line class="tp-cube-edge" x1="150" y1="250" x2="150" y2="130"/>
                    <line class="tp-cube-edge" x1="100" y1="75" x2="150" y2="130"/>
                    <line class="tp-cube-edge" x1="240" y1="75" x2="290" y2="130"/>
                    <line class="tp-cube-edge" x1="240" y1="195" x2="290" y2="250"/>
                    <line class="tp-cube-edge" x1="100" y1="195" x2="150" y2="250"/>
                </g>
                <g>
                    <line class="tp-tetra-anti" x1="240" y1="75" x2="100" y2="195"/>
                    <line class="tp-tetra-anti" x1="100" y1="195" x2="150" y2="130"/>
                    <line class="tp-tetra-anti" x1="150" y1="130" x2="290" y2="250"/>
                    <line class="tp-tetra-anti" x1="290" y1="250" x2="240" y2="75"/>
                    <line class="tp-tetra-anti" x1="240" y1="75" x2="150" y2="130"/>
                    <line class="tp-tetra-anti" x1="100" y1="195" x2="290" y2="250"/>
                </g>
                <g>
                    <line class="tp-tetra-matter" x1="100" y1="75" x2="240" y2="195"/>
                    <line class="tp-tetra-matter" x1="240" y1="195" x2="290" y2="130"/>
                    <line class="tp-tetra-matter" x1="290" y1="130" x2="150" y2="250"/>
                    <line class="tp-tetra-matter" x1="150" y1="250" x2="100" y2="75"/>
                    <line class="tp-tetra-matter" x1="100" y1="75" x2="290" y2="130"/>
                    <line class="tp-tetra-matter" x1="240" y1="195" x2="150" y2="250"/>
                </g>
                <g>
                    <circle class="tp-vertex tp-vertex-matter" cx="100" cy="75" r="6"/>
                    <circle class="tp-vertex tp-vertex-matter" cx="240" cy="195" r="6"/>
                    <circle class="tp-vertex tp-vertex-matter" cx="290" cy="130" r="6"/>
                    <circle class="tp-vertex tp-vertex-matter" cx="150" cy="250" r="6"/>
                    <circle class="tp-vertex tp-vertex-anti" cx="240" cy="75" r="6"/>
                    <circle class="tp-vertex tp-vertex-anti" cx="100" cy="195" r="6"/>
                    <circle class="tp-vertex tp-vertex-anti" cx="150" cy="130" r="6"/>
                    <circle class="tp-vertex tp-vertex-anti" cx="290" cy="250" r="6"/>
                    <text class="tp-vlabel" x="74" y="60">000</text>
                    <text class="tp-vlabel" x="252" y="60">100</text>
                    <text class="tp-vlabel" x="252" y="214">110</text>
                    <text class="tp-vlabel" x="70" y="216">010</text>
                    <text class="tp-vlabel" x="118" y="118">001</text>
                    <text class="tp-vlabel" x="298" y="118">101</text>
                    <text class="tp-vlabel" x="298" y="270">111</text>
                    <text class="tp-vlabel" x="118" y="270">011</text>
                </g>
            </svg>
            <div class="tp-cube-legend">
                <span><i class="tp-swatch"></i>matter tetrahedron (even m)</span>
                <span><i class="tp-swatch tp-swatch-dash"></i>antimatter tetrahedron (odd m)</span>
                <span><i class="tp-swatch tp-swatch-grey"></i>three alike pairs</span>
            </div>
            <p class="tp-note">The fourth pair, not drawn, is the charge sign. It gives the f = 0/1 entries below; the colour multiplicity is C(3,m).</p>
        </div>
        <div class="tp-panel">
            <h3>One generation · primitive table</h3>
            <div class="tp-table-scroll">
                <table class="tp-entry-table">
                    <thead><tr><th>m</th><th>f = 0</th><th>f = 1</th><th>colour</th></tr></thead>
                    <tbody>
                        <tr>
                            <th>m = 0<br><span class="tp-rowtag">matter</span></th>
                            <td><div class="tp-entry"><span class="tp-esym">ν</span><span class="tp-ename">neutrino</span><span class="tp-eq">q = 0</span></div></td>
                            <td><div class="tp-entry"><span class="tp-esym">e</span><span class="tp-ename">electron</span><span class="tp-eq">q = −1</span></div></td>
                            <td>1</td>
                        </tr>
                        <tr>
                            <th>m = 1<br><span class="tp-rowtag">antimatter</span></th>
                            <td><div class="tp-entry"><span class="tp-esym">d̄</span><span class="tp-ename">anti-down</span><span class="tp-eq">q = +1/3</span></div></td>
                            <td><div class="tp-entry"><span class="tp-esym">ū</span><span class="tp-ename">anti-up</span><span class="tp-eq">q = −2/3</span></div></td>
                            <td>3</td>
                        </tr>
                        <tr>
                            <th>m = 2<br><span class="tp-rowtag">matter</span></th>
                            <td><div class="tp-entry"><span class="tp-esym">u</span><span class="tp-ename">up</span><span class="tp-eq">q = +2/3</span></div></td>
                            <td><div class="tp-entry"><span class="tp-esym">d</span><span class="tp-ename">down</span><span class="tp-eq">q = −1/3</span></div></td>
                            <td>3</td>
                        </tr>
                        <tr>
                            <th>m = 3<br><span class="tp-rowtag">antimatter</span></th>
                            <td><div class="tp-entry"><span class="tp-esym">e⁺</span><span class="tp-ename">positron</span><span class="tp-eq">q = +1</span></div></td>
                            <td><div class="tp-entry"><span class="tp-esym">ν̄</span><span class="tp-ename">anti-neutrino</span><span class="tp-eq">q = 0</span></div></td>
                            <td>1</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="tp-callout">
                <strong>Conditional uniqueness.</strong> The parity axiom alone allows one or three alike pairs; one gives integer charges and colour copies 1,1. The observed thirds and three colours select three alike pairs, giving q = m/3 − f and C(3,m) = 1,3,3,1.
            </div>
        </div>
    </div>
</section>

<section class="tp-section">
    <div class="tp-section-head">
        <div class="tp-kicker">03</div>
        <div>
            <h2>Three turns, then closure</h2>
            <p>The period of the particle table is the family closure at three. The three generations are the same primitive cube turned three times, not three unrelated tables.</p>
        </div>
    </div>
    <div class="tp-spiral-layout">
        <div class="tp-panel">
            <h3>The generation spiral</h3>
            <svg class="tp-spiral" viewBox="0 0 360 330" role="img" aria-label="A three-turn spiral with a central badge reading 3">
                <circle class="tp-spiral-boundary" cx="180" cy="160" r="150"/>
                <path class="tp-spiral-path" d="${tpSpiralPath()}"/>
                <circle class="tp-spiral-center" cx="180" cy="160" r="36"/>
                <text class="tp-spiral-center-text" x="158" y="164">3</text>
                <text class="tp-spiral-center-sub" x="149" y="181">turns</text>
            </svg>
            <div class="tp-generation-chips">
                <div class="tp-gen-chip"><strong>Turn I</strong>primitive cube</div>
                <div class="tp-gen-chip"><strong>Turn II</strong>same cube, heavier</div>
                <div class="tp-gen-chip"><strong>Turn III</strong>same cube, heavier</div>
            </div>
            <p class="tp-note">Mass and mixing make the repetitions different; the angle ladder in the paper measures how far each family has moved from the rung at 45°.</p>
        </div>
        <div class="tp-panel">
            <h3>Why three?</h3>
            <ul class="tp-list">
                <li><strong>Family closure.</strong> The turning-wave family closes at three members; a fourth turn would require a new primitive.</li>
                <li><strong>Primitives used up.</strong> The four pairs are all assigned: three alike pairs and one charge-sign pair.</li>
                <li><strong>Three-dimensional.</strong> A three-dimensional table has no more than three levels.</li>
                <li><strong>Empirical support.</strong> The Z width counts three light neutrinos, and a fourth generation would change the Higgs decay count.</li>
            </ul>
            <div class="tp-callout">
                <strong>Period = 3.</strong> This is the particle-table analogue of a chemical period: the same primitive structure repeats, but the repetitions differ because masses and mixing differ.
            </div>
        </div>
    </div>
</section>

<section class="tp-section">
    <div class="tp-section-head">
        <div class="tp-kicker">04</div>
        <div>
            <h2>Force and Higgs sector</h2>
            <p>Force carriers and the Higgs are different wave classes; they stand below the line, not as extra cells in the matter cube. Observed entries and predicted extensions are marked separately.</p>
        </div>
    </div>
    <div class="tp-force-grid">
        ${forceGrid}
    </div>
    <div class="tp-callout">
        <strong>Observed vs predicted.</strong> The five observed force/Higgs entries and the twelve matter multiplets make the known 17. The three right-handed neutrinos, right-handed W and second Higgs wave are predictions beyond the observed core table.
    </div>
</section>

<div class="paper-cta-row">
    <a class="paper-cta primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Read the paper on Zenodo &nearr;</a>
    <a class="paper-cta" href="#paper">The paper showcase</a>
    <a class="paper-cta" href="#framework">Foundations</a>
</div>

</div>
`;
}

window.generateParticleTablePage = generateParticleTablePage;
