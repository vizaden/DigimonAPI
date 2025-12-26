const API_BASE = 'https://digimon-api.vercel.app/api/digimon';

document.addEventListener('DOMContentLoaded', loadLevels);
document.getElementById('searchBtn').addEventListener('click', searchDigimon);

async function loadLevels() {
    try {
        const response = await fetch(API_BASE);
        const digimons = await response.json();
        const levels = [...new Set(digimons.map(d => d.level))].sort();
        const levelsP = document.querySelector('.levels-info p');
        levelsP.textContent = levels.join(', ');
    } catch (error) {
        console.error('Error loading levels:', error);
    }
}

async function searchDigimon() {
    const name = document.getElementById('nameInput').value.trim();
    const level = document.getElementById('levelInput').value.trim();
    const resultsDiv = document.getElementById('results');

    resultsDiv.innerHTML = '<p>Loading...</p>';

    let url;
    if (name) {
        url = `${API_BASE}/name/${encodeURIComponent(name)}`;
    } else if (level) {
        url = `${API_BASE}/level/${encodeURIComponent(level)}`;
    } else {
        resultsDiv.innerHTML = '<p>Please enter a name or level to search.</p>';
        return;
    }

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const digimons = await response.json();
        displayResults(digimons);
    } catch (error) {
        resultsDiv.innerHTML = '<p>Error fetching data. Please try again.</p>';
        console.error('Error:', error);
    }
}

function displayResults(digimons) {
    const resultsDiv = document.getElementById('results');

    if (!digimons || digimons.length === 0) {
        resultsDiv.innerHTML = '<p>No Digimon found.</p>';
        return;
    }

    resultsDiv.innerHTML = '';

    digimons.forEach(digimon => {
        const card = document.createElement('div');
        card.className = 'digimon-card';

        card.innerHTML = `
            <img src="${digimon.img}" alt="${digimon.name}" onerror="this.src='https://via.placeholder.com/150?text=No+Image'">
            <h3>${digimon.name}</h3>
            <p>Level: ${digimon.level}</p>
        `;

        resultsDiv.appendChild(card);
    });
}
