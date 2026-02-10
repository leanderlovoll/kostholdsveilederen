// progresjon.js - Vektlogg, måltidslogg, tidslinje, adaptiv justering

let gjeldendePeriode = 30;

const MAALTIDSTYPE_REKKEFØLGE = { frokost: 0, lunsj: 1, middag: 2 };

function initProgresjon() {
    document.getElementById('logg-vekt-knapp').addEventListener('click', loggVekt);
    document.getElementById('vekt-logg-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loggVekt();
    });

    document.querySelectorAll('.periode-knapp').forEach(knapp => {
        knapp.addEventListener('click', () => {
            document.querySelectorAll('.periode-knapp').forEach(k => k.classList.remove('aktiv'));
            knapp.classList.add('aktiv');
            gjeldendePeriode = parseInt(knapp.dataset.periode);
            oppdaterVektGraf();
        });
    });

    const godtaKnapp = document.getElementById('godta-justering-knapp');
    if (godtaKnapp) {
        godtaKnapp.addEventListener('click', godtaJustering);
    }
}

function loggVekt() {
    const input = document.getElementById('vekt-logg-input');
    const vekt = parseFloat(input.value);

    if (!vekt || vekt < 40 || vekt > 200) {
        visToast('Skriv inn en gyldig vekt (40-200 kg)');
        return;
    }

    leggTilVektLogg(vekt);
    input.value = '';
    visToast('Vekt logget!');
    oppdaterProgresjonVisning();
}

function loggMaaltid(rettId, kategori, maaltidsType) {
    const type = maaltidsType || 'middag';
    const retter = maaltider[type][kategori];
    const rett = retter.find(m => m.id === rettId);
    if (!rett) return;

    const faktor = beregnPorsjonsfaktor(rett.naeringsinnhold.kalorier, type);

    const maaltidData = {
        dato: hentDagensDato(),
        rettId: rettId,
        kategori: kategori,
        rettNavn: rett.navn,
        maaltidsType: type,
        kalorier: Math.round(rett.naeringsinnhold.kalorier * faktor),
        protein: Math.round(rett.naeringsinnhold.protein * faktor),
        karbohydrater: Math.round(rett.naeringsinnhold.karbohydrater * faktor),
        fett: Math.round(rett.naeringsinnhold.fett * faktor)
    };

    leggTilMaaltid(maaltidData);

    const knapp = document.querySelector('.spist-knapp');
    if (knapp) {
        knapp.textContent = 'Logget!';
        knapp.classList.add('logget');
        knapp.disabled = true;
    }

    oppdaterKaloriBanner();
    visToast('Måltid logget!');
}

function oppdaterProgresjonVisning() {
    const data = hentLagretData();

    // Statistikk
    document.getElementById('streak-verdi').textContent = data.streak.gjeldendeSerie;
    document.getElementById('totalt-maaltider').textContent = data.maaltidsHistorikk.length;

    // Vektendring
    if (data.vektLogg.length >= 2) {
        const forste = data.vektLogg[0].vekt;
        const siste = data.vektLogg[data.vektLogg.length - 1].vekt;
        const endring = siste - forste;
        const prefix = endring > 0 ? '+' : '';
        document.getElementById('vekt-endring').textContent = `${prefix}${endring.toFixed(1)} kg`;
    }

    oppdaterVektGraf();
    oppdaterMakroVisning();
    visMaaltidsTidslinje();
    visUkesoppsummering();
    vurderOgVisJustering();
}

function oppdaterVektGraf() {
    const data = hentLagretData();
    tegnVektGraf('vekt-graf', data.vektLogg, gjeldendePeriode);
}

function oppdaterMakroVisning() {
    const ukensData = hentUkensData();
    const totalt = ukensData.reduce((sum, m) => ({
        protein: sum.protein + (m.protein || 0),
        karbohydrater: sum.karbohydrater + (m.karbohydrater || 0),
        fett: sum.fett + (m.fett || 0)
    }), { protein: 0, karbohydrater: 0, fett: 0 });

    document.getElementById('makro-protein').textContent = totalt.protein + ' g';
    document.getElementById('makro-karbo').textContent = totalt.karbohydrater + ' g';
    document.getElementById('makro-fett').textContent = totalt.fett + ' g';

    tegnMakroGraf('makro-graf', totalt.protein, totalt.karbohydrater, totalt.fett);
}

function hentMaaltidsLabel(maaltidsType) {
    const type = MAALTIDS_TYPER.find(t => t.id === maaltidsType);
    return type ? type.label : 'Middag';
}

function visMaaltidsTidslinje() {
    const data = hentLagretData();
    const historikk = data.maaltidsHistorikk.slice().reverse();
    const container = document.getElementById('maaltids-tidslinje');

    if (historikk.length === 0) {
        container.innerHTML = '<div class="placeholder"><p>Ingen måltider logget ennå</p></div>';
        return;
    }

    const gruppert = {};
    historikk.forEach(m => {
        if (!gruppert[m.dato]) gruppert[m.dato] = [];
        gruppert[m.dato].push(m);
    });

    // Sorter måltider innen hver dag: frokost → lunsj → middag
    Object.values(gruppert).forEach(dagsMaaltider => {
        dagsMaaltider.sort((a, b) => {
            const ordreA = MAALTIDSTYPE_REKKEFØLGE[a.maaltidsType] ?? 2;
            const ordreB = MAALTIDSTYPE_REKKEFØLGE[b.maaltidsType] ?? 2;
            return ordreA - ordreB;
        });
    });

    let html = '';
    Object.entries(gruppert).slice(0, 14).forEach(([dato, dagsMaaltider]) => {
        const datoObj = new Date(dato + 'T12:00:00');
        const dagNavn = datoObj.toLocaleDateString('no-NO', { weekday: 'long', day: 'numeric', month: 'short' });
        const totalKal = dagsMaaltider.reduce((s, m) => s + m.kalorier, 0);

        html += `
            <div class="tidslinje-dag">
                <div class="tidslinje-dato">
                    <span class="dato-tekst">${dagNavn}</span>
                    <span class="dato-total">${totalKal} kcal</span>
                </div>
                <div class="tidslinje-maaltider">
                    ${dagsMaaltider.map(m => `
                        <div class="tidslinje-maaltid">
                            <span class="maaltid-type-label-tidslinje">${hentMaaltidsLabel(m.maaltidsType)}</span>
                            <span class="maaltid-navn">${m.rettNavn}</span>
                            <span class="maaltid-kalorier">${m.kalorier} kcal</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function visUkesoppsummering() {
    const opps = beregnUkesoppsummering();
    const container = document.getElementById('uke-oppsummering-innhold');

    if (opps.antallMaaltider === 0) {
        container.innerHTML = '<div class="placeholder"><p>Logg måltider for å se ukesrapport</p></div>';
        return;
    }

    container.innerHTML = `
        <div class="opps-element">
            <span class="opps-verdi">${opps.gjennomsnittPerDag.kalorier}</span>
            <span class="opps-label">Snitt kcal/dag</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${opps.gjennomsnittPerDag.protein}g</span>
            <span class="opps-label">Snitt protein/dag</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${opps.antallMaaltider}</span>
            <span class="opps-label">Måltider logget</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${opps.unikkeMaaltider}</span>
            <span class="opps-label">Ulike retter</span>
        </div>
    `;
}

// Adaptiv kalori-justering
function vurderKalorijustering() {
    const data = hentLagretData();
    const vektLogg = data.vektLogg;
    const mal = data.profil.mal;

    if (vektLogg.length < 4 || !data.kalorijustering.gjeldendeMal) return null;

    const sisteSyv = vektLogg.slice(-7);
    const forrigeSyv = vektLogg.slice(-14, -7);

    if (forrigeSyv.length < 3) return null;

    const snittSiste = gjennomsnitt(sisteSyv.map(v => v.vekt));
    const snittForrige = gjennomsnitt(forrigeSyv.map(v => v.vekt));
    const endring = snittSiste - snittForrige;

    const gjeldendeMaal = data.kalorijustering.gjeldendeMal;
    let nyttMaal = gjeldendeMaal;
    let grunn = '';

    if (mal === 'gaNedIVekt') {
        if (endring > 0.1) {
            nyttMaal = gjeldendeMaal - 150;
            grunn = `Du har gått opp ${endring.toFixed(1)} kg siste uke. Reduserer kalorimål med 150 kcal.`;
        } else if (endring > -0.3) {
            nyttMaal = gjeldendeMaal - 100;
            grunn = `Vekten står stille. Reduserer kalorimål med 100 kcal for å starte nedgangen.`;
        } else if (endring < -0.8) {
            nyttMaal = gjeldendeMaal + 100;
            grunn = `Du går ned ${Math.abs(endring).toFixed(1)} kg/uke, noe som er for raskt. Øker med 100 kcal for å bevare muskelmasse.`;
        } else {
            grunn = `Du går ned ${Math.abs(endring).toFixed(1)} kg/uke. Perfekt tempo!`;
            return { justering: false, grunn };
        }
    } else {
        if (endring < 0) {
            nyttMaal = gjeldendeMaal + 200;
            grunn = `Du går ned i vekt. Øker kalorimål med 200 kcal for å sikre overskudd.`;
        } else if (endring < 0.15) {
            nyttMaal = gjeldendeMaal + 100;
            grunn = `Liten vektøkning. Øker kalorimål med 100 kcal.`;
        } else if (endring > 0.6) {
            nyttMaal = gjeldendeMaal - 100;
            grunn = `Du legger på deg ${endring.toFixed(1)} kg/uke, noe som er for raskt. Reduserer med 100 kcal.`;
        } else {
            grunn = `Du legger på deg ${endring.toFixed(1)} kg/uke. Perfekt for ren muskelbygging!`;
            return { justering: false, grunn };
        }
    }

    const bmr = beregnBMR(data.profil.vekt, data.profil.hoyde, data.profil.alder, data.profil.kjonn);
    const tdee = data.kalorijustering.basisTDEE;
    nyttMaal = Math.max(bmr, Math.min(nyttMaal, Math.round(tdee * 1.30)));

    return {
        justering: true,
        gammeltMal: gjeldendeMaal,
        nyttMaal: nyttMaal,
        grunn: grunn,
        vektEndring: endring
    };
}

let sisteJusteringsForslag = null;

function vurderOgVisJustering() {
    const resultat = vurderKalorijustering();
    const kort = document.getElementById('justering-kort');

    if (!resultat) {
        kort.style.display = 'none';
        return;
    }

    kort.style.display = 'block';
    document.getElementById('justering-tekst').textContent = resultat.grunn;

    if (resultat.justering) {
        document.getElementById('forrige-maal').textContent = resultat.gammeltMal;
        document.getElementById('nytt-maal').textContent = resultat.nyttMaal;
        document.querySelector('.justering-detaljer').style.display = 'flex';
        document.getElementById('godta-justering-knapp').style.display = 'block';
        sisteJusteringsForslag = resultat;
    } else {
        document.querySelector('.justering-detaljer').style.display = 'none';
        document.getElementById('godta-justering-knapp').style.display = 'none';
    }
}

function godtaJustering() {
    if (!sisteJusteringsForslag) return;

    const data = hentLagretData();
    data.kalorijustering.gjeldendeMal = sisteJusteringsForslag.nyttMaal;
    data.kalorijustering.justeringer.push({
        dato: hentDagensDato(),
        gammeltMal: sisteJusteringsForslag.gammeltMal,
        nyttMal: sisteJusteringsForslag.nyttMaal,
        grunn: sisteJusteringsForslag.grunn
    });
    lagreData(data);

    state.maalKalorier = sisteJusteringsForslag.nyttMaal;
    oppdaterKaloriBanner();
    visToast('Kalorimål oppdatert!');

    document.getElementById('justering-kort').style.display = 'none';
    sisteJusteringsForslag = null;
}

function gjennomsnitt(tall) {
    return tall.reduce((sum, t) => sum + t, 0) / tall.length;
}
