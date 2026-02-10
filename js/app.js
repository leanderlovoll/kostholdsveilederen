// app.js - Hovedorkestrator for Middagsgenerator

const state = {
    valgtMal: 'byggeMuskler',
    valgtMaaltidsType: 'middag',
    sistGenerertId: null,
    brukerVekt: 75,
    maalKalorier: null,
    profilSatt: false
};

const BASE_VEKT = 75;

function init() {
    initTema();

    const data = hentLagretData();

    if (data.profil.profilSatt) {
        state.brukerVekt = data.profil.vekt;
        state.valgtMal = data.profil.mal;
        state.maalKalorier = data.kalorijustering.gjeldendeMal;
        state.profilSatt = true;
    }

    initNavigasjon();
    initProfil();
    initProgresjon();
    initUkesplan();
    initMealprep();
    initHjemVisning();

    if (!data.profil.profilSatt) {
        byttTab('profil');
    }

    oppdaterKaloriBanner();
}

// Tema (lys/mørk)
function initTema() {
    const lagret = localStorage.getItem('middagsgenerator_tema');
    if (lagret === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    document.getElementById('tema-toggle').addEventListener('click', byttTema);
}

function byttTema() {
    const erMork = document.documentElement.getAttribute('data-theme') === 'dark';
    if (erMork) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('middagsgenerator_tema', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('middagsgenerator_tema', 'dark');
    }
    // Oppdater canvas-grafer med nye farger
    if (document.getElementById('visning-progresjon').classList.contains('aktiv')) {
        oppdaterProgresjonVisning();
    }
}

// Tab-navigasjon
function initNavigasjon() {
    document.querySelectorAll('.tab-knapp').forEach(knapp => {
        knapp.addEventListener('click', () => byttTab(knapp.dataset.tab));
    });
}

function byttTab(tabNavn) {
    document.querySelectorAll('.visning').forEach(v => v.classList.remove('aktiv'));
    document.querySelectorAll('.tab-knapp').forEach(k => k.classList.remove('aktiv'));

    const visning = document.getElementById(`visning-${tabNavn}`);
    if (visning) visning.classList.add('aktiv');

    const tabKnapp = document.querySelector(`[data-tab="${tabNavn}"]`);
    if (tabKnapp) tabKnapp.classList.add('aktiv');

    if (tabNavn === 'progresjon') oppdaterProgresjonVisning();
}

// Hjem-visning
function initHjemVisning() {
    // Mål-knapper (bygge muskler / gå ned i vekt)
    const malKnapper = document.querySelectorAll('.mal-velger .mal-knapp');
    malKnapper.forEach(knapp => {
        knapp.addEventListener('click', () => velgMal(knapp.dataset.mal));
    });

    // Måltidstype-knapper (frokost / lunsj / middag)
    document.querySelectorAll('.maaltidstype-knapp').forEach(knapp => {
        knapp.addEventListener('click', () => velgMaaltidsType(knapp.dataset.type));
    });

    document.getElementById('generer-knapp').addEventListener('click', genererMaaltid);
    oppdaterMalVisning();
    oppdaterMaaltidsTypeVisning();
}

function velgMal(mal) {
    state.valgtMal = mal;
    state.sistGenerertId = null;
    oppdaterMalVisning();
}

function oppdaterMalVisning() {
    document.querySelectorAll('.mal-velger .mal-knapp').forEach(knapp => {
        knapp.classList.toggle('aktiv', knapp.dataset.mal === state.valgtMal);
    });
}

function velgMaaltidsType(type) {
    state.valgtMaaltidsType = type;
    state.sistGenerertId = null;
    oppdaterMaaltidsTypeVisning();
}

function oppdaterMaaltidsTypeVisning() {
    document.querySelectorAll('.maaltidstype-knapp').forEach(knapp => {
        knapp.classList.toggle('aktiv', knapp.dataset.type === state.valgtMaaltidsType);
    });
}

// Porsjonsfaktor
function beregnPorsjonsfaktor(baseKalorier, maaltidsType) {
    const type = maaltidsType || state.valgtMaaltidsType;
    if (state.maalKalorier && state.profilSatt) {
        const maaltidMaal = beregnMaaltidsMaal(state.maalKalorier, type);
        return maaltidMaal / (baseKalorier || 500);
    }
    const vekt = state.brukerVekt || 75;
    if (state.valgtMal === 'byggeMuskler') {
        return vekt / BASE_VEKT * 1.1;
    } else {
        return vekt / BASE_VEKT * 0.9;
    }
}

// Måltid-generering
function genererMaaltid() {
    const type = state.valgtMaaltidsType;
    const retter = maaltider[type][state.valgtMal];
    let valgt;

    if (state.profilSatt) {
        const anbefaling = hentVariertAnbefaling(state.valgtMal, type);
        valgt = anbefaling.rett;
    } else {
        let tilgjengelig = retter;
        if (retter.length > 1 && state.sistGenerertId !== null) {
            tilgjengelig = retter.filter(m => m.id !== state.sistGenerertId);
        }
        const idx = Math.floor(Math.random() * tilgjengelig.length);
        valgt = tilgjengelig[idx];
    }

    state.sistGenerertId = valgt.id;
    visMaaltid(valgt);

    setTimeout(() => {
        document.getElementById('middag-resultat').scrollIntoView({
            behavior: 'smooth', block: 'start'
        });
    }, 100);
}

function visMaaltid(rett) {
    const container = document.getElementById('middag-resultat');
    const type = state.valgtMaaltidsType;
    const faktor = beregnPorsjonsfaktor(rett.naeringsinnhold.kalorier, type);
    const typeInfo = MAALTIDS_TYPER.find(t => t.id === type);

    const variasjonsInfo = state.profilSatt ? hentVariasjonsInfo(rett.id, state.valgtMal, type) : null;
    const variasjonsHTML = variasjonsInfo
        ? `<span class="variasjons-badge ${variasjonsInfo.klasse}">${variasjonsInfo.tekst}</span>`
        : '';

    const bildeUrl = rett.bilde || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop';

    container.innerHTML = `
        <div class="middag-kort vis-animasjon">
            <div class="middag-toppseksjon">
                <img src="${bildeUrl}" alt="${rett.navn}" class="middag-bilde-kompakt" loading="lazy"
                     onerror="this.style.display='none'">
                <div class="middag-toppseksjon-info">
                    ${variasjonsHTML}
                    <span class="maaltid-type-label">${typeInfo.label}</span>
                    <h2 class="middag-navn">${rett.navn}</h2>
                    <p class="middag-beskrivelse">${rett.beskrivelse}</p>
                    <span class="tilberedningstid">${rett.tilberedningstid}</span>
                </div>
            </div>
            <div class="middag-innhold">
                ${lagNaeringsinnholdHTML(rett.naeringsinnhold, faktor)}

                <div class="seksjon-header">
                    <h3>Handleliste</h3>
                </div>
                ${lagHandlelisteHTML(rett.handleliste, faktor)}

                <div class="seksjon-header">
                    <h3>Fremgangsmåte</h3>
                </div>
                ${lagFremgangsmaateHTML(rett.fremgangsmate)}

                <button class="spist-knapp" onclick="loggMaaltid(${rett.id}, '${state.valgtMal}', '${type}')">
                    Spist denne
                </button>
            </div>
        </div>
    `;
}

function lagNaeringsinnholdHTML(naering, faktor) {
    const kal = Math.round(naering.kalorier * faktor);
    const prot = Math.round(naering.protein * faktor);
    const karb = Math.round(naering.karbohydrater * faktor);
    const fett = Math.round(naering.fett * faktor);

    return `
        <div class="naering-grid">
            <div class="naering-item kalorier">
                <span class="naering-verdi">${kal}</span>
                <span class="naering-label">Kalorier</span>
            </div>
            <div class="naering-item protein">
                <span class="naering-verdi">${prot}g</span>
                <span class="naering-label">Protein</span>
            </div>
            <div class="naering-item karbo">
                <span class="naering-verdi">${karb}g</span>
                <span class="naering-label">Karbs</span>
            </div>
            <div class="naering-item fett-item">
                <span class="naering-verdi">${fett}g</span>
                <span class="naering-label">Fett</span>
            </div>
        </div>
    `;
}

function lagHandlelisteHTML(handleliste, faktor) {
    const items = handleliste.map(item => {
        const mengde = justerMengde(item.mengde, faktor);
        return `
            <label class="ingrediens-item">
                <input type="checkbox">
                <span class="ingrediens-tekst">${item.ingrediens} - ${mengde}</span>
            </label>
        `;
    }).join('');
    return `<div class="ingrediens-liste">${items}</div>`;
}

function justerMengde(mengde, faktor) {
    const match = mengde.match(/^([\d.,]+)\s*(.*)$/);
    if (match) {
        const tall = parseFloat(match[1].replace(',', '.'));
        const enhet = match[2];
        return `${Math.round(tall * faktor)}${enhet ? ' ' + enhet : ''}`;
    }
    return mengde;
}

function lagFremgangsmaateHTML(fremgangsmate) {
    const steg = fremgangsmate.map((s, i) => `
        <div class="steg-item">
            <span class="steg-nummer">${i + 1}</span>
            <span class="steg-tekst">${s}</span>
        </div>
    `).join('');
    return `<div class="steg-liste">${steg}</div>`;
}

// Kalori-banner
function oppdaterKaloriBanner() {
    const banner = document.getElementById('kalori-banner');
    if (!state.profilSatt || !state.maalKalorier) {
        banner.style.display = 'none';
        return;
    }

    banner.style.display = 'flex';

    const data = hentLagretData();
    const dagensData = data.maaltidsHistorikk.filter(m => m.dato === hentDagensDato());
    const spist = dagensData.reduce((sum, m) => sum + m.kalorier, 0);
    const gjenstar = state.maalKalorier - spist;

    document.getElementById('banner-mal').textContent = state.maalKalorier + ' kcal';
    document.getElementById('banner-spist').textContent = spist + ' kcal';
    document.getElementById('banner-gjenstar').textContent = (gjenstar > 0 ? gjenstar : 0) + ' kcal';
}

// Toast-meldinger
function visToast(melding) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-melding';
    toast.textContent = melding;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('vis'));

    setTimeout(() => {
        toast.classList.remove('vis');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

document.addEventListener('DOMContentLoaded', init);
