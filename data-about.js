// data-about.js
// About page content

// Global book navigation function
// Global book navigation function
window.navigateBook = function(direction) {
    const state = window.bookState;
    if (!state) return;
    
    state.currentPage += direction;
    if (state.currentPage < 0) state.currentPage = state.totalPages - 1;
    if (state.currentPage >= state.totalPages) state.currentPage = 0;
    
    const spread = document.getElementById('bookSpread');
    const indicator = document.getElementById('bookIndicator');
    if (!spread || !indicator) return;
    
    // Save current scroll position
    const scrollY = window.scrollY;
    
    const crt = document.body.classList.contains('crt-mode');
    const pageNum = String(state.currentPage).padStart(2, '0');
    
    // Pre-load the image to get its dimensions
    const img = new Image();
    img.onload = function() {
        if (state.currentPage === 0) {
            spread.innerHTML = '<img src="book/00.png" alt="Front Cover" class="book-page" style="width:100%;height:auto;display:block;object-fit:contain;background:#000;">';
            indicator.textContent = crt ? 'FRONT COVER' : 'Front Cover';
        } else if (state.currentPage === 38) {
            spread.innerHTML = '<img src="book/38.png" alt="Back Cover" class="book-page" style="width:100%;height:auto;display:block;object-fit:contain;background:#000;">';
            indicator.textContent = crt ? 'BACK COVER' : 'Back Cover';
        } else {
            spread.innerHTML = '<img src="book/' + pageNum + '.png" alt="Page ' + state.currentPage + '" class="book-page" style="width:100%;height:auto;display:block;object-fit:contain;background:#000;">';
            indicator.textContent = crt ? 'PAGE ' + pageNum : 'Page ' + state.currentPage;
        }
        
        // Restore scroll position
        window.scrollTo({ top: scrollY, behavior: 'instant' });
    };
    
    // Set the image source to start loading
    if (state.currentPage === 0) {
        img.src = 'book/00.png';
    } else if (state.currentPage === 38) {
        img.src = 'book/38.png';
    } else {
        img.src = 'book/' + pageNum + '.png';
    }
};

// Handle click on book spread
window.handleBookClick = function(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const spread = document.getElementById('bookSpread');
    if (!spread) return;
    
    const rect = spread.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const spreadWidth = rect.width;
    
    // Left half = go back, right half = go forward
    if (clickX < spreadWidth / 2) {
        window.navigateBook(-1);
    } else {
        window.navigateBook(1);
    }
    
    return false;
};

function generateAboutPage() {
    const crt = document.body.classList.contains('crt-mode');
    
    // Initialize book state
    window.bookState = { currentPage: 0, totalPages: 39 };
    
    const bookHTML = `
    <h2>${crt ? 'PEDAGOGY: THE MAGIC UNIVERSE' : 'Pedagogy: The Magic Universe'}</h2>
    <p>${crt ? 'CANVAS MODEL CHILDREN\'S BOOK' : 'Canvas Model Children\'s Book'}</p>
    
    <div class="book-container">
        <div class="book-spread" id="bookSpread" style="cursor: pointer;">
            <img src="book/00.png" alt="Front Cover" class="book-page" style="width:100%;height:auto;display:block;object-fit:contain;background:#000;">
        </div>
        <div class="book-controls">
            <span class="book-page-indicator" id="bookIndicator">${crt ? 'FRONT COVER' : 'Front Cover'}</span>
            <span class="book-hint">${crt ? ' [ CLICK LEFT/RIGHT TO NAVIGATE ]' : ' — Click left/right to navigate'}</span>
        </div>
    </div>
    
    <style>
        .book-container {
            margin: 2rem 0;
            padding: 0;
            background: ${crt ? '#030803' : 'rgba(8, 8, 22, 0.65)'};
            border: 1px solid ${crt ? '#00cc33' : 'rgba(130, 110, 240, 0.2)'};
            border-radius: ${crt ? '0' : '18px'};
            overflow: hidden;
        }
        .book-spread {
            width: 100%;
            background: #000;
            position: relative;
            user-select: none;
            -webkit-user-select: none;
        }
        .book-spread::after {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            width: 1px;
            background: rgba(255,255,255,0.08);
            pointer-events: none;
        }
        .book-controls {
            text-align: center;
            padding: 1rem;
        }
        .book-page-indicator {
            font-family: ${crt ? "'Share Tech Mono', monospace" : 'inherit'};
            font-size: 0.85rem;
            color: ${crt ? '#00ff41' : 'var(--text-light)'};
            text-shadow: ${crt ? '0 0 6px rgba(0,255,65,0.5)' : 'none'};
            letter-spacing: ${crt ? '0.1em' : 'normal'};
            text-transform: ${crt ? 'uppercase' : 'none'};
        }
        .book-hint {
            font-family: ${crt ? "'Share Tech Mono', monospace" : 'inherit'};
            font-size: 0.7rem;
            color: ${crt ? '#00cc33' : 'var(--text-dim)'};
            letter-spacing: ${crt ? '0.08em' : 'normal'};
            text-transform: ${crt ? 'uppercase' : 'none'};
        }
    </style>`;
    
    const infoHTML = crt ? `
        <h2>ABOUT :: CANVAS MODEL</h2>
        <p>THE CURRENT PRIMARY PAPER IS <em>WAVES, THE UNIVERSE AND EVERYTHING</em> (EMERGENCE SERIES: 1C15, 25 DECEMBER 2026): <a href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">${PRIMARY_PAPER.doi}</a>. Space, time, matter and definite outcomes emerge from two waves crossing on a pre-geometric canvas and passing a threshold.</p>
        <p>IT PROVES THAT TURNING WAVES CLOSE AT THREE, PLAIN WAVES AT TWO, AND WAVES AT REST TOGETHER AT FOUR; IT GIVES KOIDE'S 2/3 AND ALIKHANOV'S 3/4 FROM ONE RULE; IT WRITES GRAVITY AS THE TRADE ψ + χ = 2, EXACTLY SCHWARZSCHILD; AND IT MAKES TIME A COUNT OF VOXELS. THE RESULT IS ONE PICTURE THAT RUNS FROM CROSSING WAVES TO ATOMS.</p>
        <p>THE EMERGENCE SERIES ALSO CONTAINS EARLIER FORMULATIONS, COMPANION PAPERS AND THE WIDER CTM ARCHIVE. THEY ARE PRESERVED SEPARATELY IN THE <a href="#series">SERIES</a>.</p>
        <div class="about-card">
            <strong>// PRIMARY PAPER & CONTACT</strong>
            <p style="margin:0;font-size:0.82rem;line-height:2;">
                > PRIMARY PAPER: <a href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">${PRIMARY_PAPER.title} (EMERGENCE SERIES: 1C15)</a><br>
                > X/TWITTER: <a href="https://x.com/eolvvin" target="_blank">@EOLVVIN</a><br>
                > ZENODO: <a href="https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Ong%2C%20Edwin%22&l=list&p=1&s=20&sort=newest" target="_blank">EOLVVIN</a><br>
                > ALL PREPRINTS OPEN ACCESS ON ZENODO UNDER <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. WEBSITE CONTENT: © 2026 EDWIN ONG, ALL RIGHTS RESERVED.
            </p>
        </div>`
        : `
        <h2>About the Canvas Model</h2>
        <p>The current primary paper is <a href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer"><strong>Waves, the Universe and Everything</strong></a> (Emergence Series: 1c15, 25 December 2026). Space, time, matter and definite outcomes emerge from two waves crossing on a pre-geometric canvas and passing a threshold.</p>
        <p><strong>What it claims:</strong> turning waves close at three, plain waves at two, and waves at rest together at four; Koide's 2/3 and Alikhanov's 3/4 come from one rule; gravity is the trade &psi; + &chi; = 2, exactly Schwarzschild; time is a count of voxels. One picture runs from particle families to gravity, time and atoms.</p>
        <p>The Emergence series also contains earlier formulations, companion papers and the wider CTM archive, preserved separately on the <a href="#series">Series</a> page.</p>
        <div class="stat-card" style="margin:2rem 0;"><strong>Primary paper:</strong> <a href="${PRIMARY_PAPER.url}" target="_blank" rel="noopener noreferrer">${PRIMARY_PAPER.title} (${PRIMARY_PAPER.series})</a><br><strong>Contact:</strong> <a href="https://x.com/eolvvin" target="_blank">@eolvvin</a><br>Zenodo: <a href="https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Ong%2C%20Edwin%22&l=list&p=1&s=20&sort=newest" target="_blank">eolvvin</a><br>All preprints are open access on Zenodo under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Website content © 2026 Edwin Ong, all rights reserved.</div>`;
    
    // return infoHTML;
	return infoHTML + bookHTML
}

window.generateAboutPage = generateAboutPage;