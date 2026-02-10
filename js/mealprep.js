// mealprep.js - Mealprep-seksjon for å lage retter i store porsjoner

function initMealprep() {
    document.getElementById('mealprep-legg-til-knapp').addEventListener('click', leggTilMealprep);
    document.getElementById('mealprep-type-velger').addEventListener('change', oppdaterRettVelger);

    oppdaterRettVelger();

    const data = hentLagretData();
    if (data.mealprep && data.mealprep.retter.length > 0) {
        oppdaterMealprepVisning();
    }
}

function hentMealprepKategori() {
    const data = hentLagretData();
    return data.profil.profilSatt ? data.profil.mal : state.valgtMal;
}

function oppdaterRettVelger() {
    const typeVelger = document.getElementById('mealprep-type-velger');
    const rettVelger = document.getElementById('mealprep-rett-velger');
    const type = typeVelger.value;
    const kategori = hentMealprepKategori();

    const retter = maaltider[type][kategori];
    if (!retter) return;

    rettVelger.innerHTML = '<option value="">Velg en rett...</option>';
    retter
        .slice()
        .sort((a, b) => a.navn.localeCompare(b.navn, 'no'))
        .forEach(rett => {
            const option = document.createElement('option');
            option.value = rett.id;
            option.textContent = rett.navn;
            rettVelger.appendChild(option);
        });
}

function leggTilMealprep() {
    const typeVelger = document.getElementById('mealprep-type-velger');
    const rettVelger = document.getElementById('mealprep-rett-velger');
    const porsjonerInput = document.getElementById('mealprep-porsjoner');

    const type = typeVelger.value;
    const rettId = parseInt(rettVelger.value);
    const porsjoner = parseInt(porsjonerInput.value);

    if (!rettId) {
        visToast('Velg en rett først');
        return;
    }

    if (!porsjoner || porsjoner < 2 || porsjoner > 7) {
        visToast('Velg mellom 2 og 7 porsjoner');
        return;
    }

    const kategori = hentMealprepKategori();
    const data = hentLagretData();

    // Sjekk at retten ikke allerede er lagt til
    const finnes = data.mealprep.retter.some(
        r => r.rettId === rettId && r.maaltidsType === type && r.kategori === kategori
    );
    if (finnes) {
        visToast('Denne retten er allerede lagt til');
        return;
    }

    data.mealprep.retter.push({
        maaltidsType: type,
        rettId: rettId,
        kategori: kategori,
        porsjoner: porsjoner
    });

    lagreData(data);
    rettVelger.value = '';
    porsjonerInput.value = 5;

    oppdaterMealprepVisning();
    visToast('Rett lagt til i mealprep!');
}

function fjernMealprep(index) {
    const data = hentLagretData();
    data.mealprep.retter.splice(index, 1);
    lagreData(data);
    oppdaterMealprepVisning();
    visToast('Rett fjernet');
}

function oppdaterMealprepVisning() {
    visMealprepListe();
    visMealprepOppsummering();
    visMealprepHandleliste();
}

function hentRettForMealprep(entry) {
    const retter = maaltider[entry.maaltidsType][entry.kategori];
    return retter ? retter.find(r => r.id === entry.rettId) : null;
}

function visMealprepListe() {
    const data = hentLagretData();
    const container = document.getElementById('mealprep-liste');
    const retter = data.mealprep.retter;

    if (retter.length === 0) {
        container.innerHTML = '<div class="placeholder"><p>Legg til retter for å starte mealpreppen</p></div>';
        return;
    }

    let html = '';
    retter.forEach((entry, index) => {
        const rett = hentRettForMealprep(entry);
        if (!rett) return;

        const faktor = entry.porsjoner;
        const typeLabel = MAALTIDS_TYPER.find(t => t.id === entry.maaltidsType)?.label || 'Middag';

        const bildeUrl = rett.bilde
            ? rett.bilde.replace('w=800', 'w=120').replace('h=600', 'h=120')
            : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=120&h=120&fit=crop';

        const ingredienserHTML = rett.handleliste.map(item => {
            const mengde = justerMengde(item.mengde, faktor);
            return `<div class="mealprep-ingrediens">${item.ingrediens} <span class="mealprep-ingrediens-mengde">${mengde}</span></div>`;
        }).join('');

        html += `
            <div class="mealprep-kort">
                <div class="mealprep-kort-header">
                    <img src="${bildeUrl}" alt="${rett.navn}" class="mealprep-kort-bilde" loading="lazy"
                         onerror="this.style.display='none'">
                    <div class="mealprep-kort-info">
                        <div class="mealprep-kort-navn">${rett.navn}</div>
                        <div class="mealprep-kort-meta">${typeLabel} &middot; ${rett.tilberedningstid}</div>
                    </div>
                    <div class="mealprep-kort-porsjoner">${entry.porsjoner}x</div>
                    <button class="mealprep-fjern-knapp" onclick="fjernMealprep(${index})">Fjern</button>
                </div>
                <div class="mealprep-kort-innhold">
                    <div class="mealprep-naering-rad">
                        <div class="mealprep-naering-item">
                            <span class="naering-verdi">${Math.round(rett.naeringsinnhold.kalorier * faktor)}</span>
                            <span class="naering-label">Total kcal</span>
                        </div>
                        <div class="mealprep-naering-item">
                            <span class="naering-verdi">${rett.naeringsinnhold.kalorier}</span>
                            <span class="naering-label">Per porsjon</span>
                        </div>
                        <div class="mealprep-naering-item">
                            <span class="naering-verdi">${Math.round(rett.naeringsinnhold.protein * faktor)}g</span>
                            <span class="naering-label">Total protein</span>
                        </div>
                    </div>
                    <div class="mealprep-ingredienser-header">Ingredienser (${entry.porsjoner} porsjoner)</div>
                    <div class="mealprep-ingredienser-liste">
                        ${ingredienserHTML}
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function visMealprepOppsummering() {
    const data = hentLagretData();
    const retter = data.mealprep.retter;
    const oppsummering = document.getElementById('mealprep-oppsummering');
    const stats = document.getElementById('mealprep-stats');

    if (retter.length === 0) {
        oppsummering.style.display = 'none';
        return;
    }

    let totalKal = 0;
    let totalProt = 0;
    let totalPorsjoner = 0;

    retter.forEach(entry => {
        const rett = hentRettForMealprep(entry);
        if (!rett) return;
        totalKal += rett.naeringsinnhold.kalorier * entry.porsjoner;
        totalProt += rett.naeringsinnhold.protein * entry.porsjoner;
        totalPorsjoner += entry.porsjoner;
    });

    oppsummering.style.display = 'block';
    stats.innerHTML = `
        <div class="opps-element">
            <span class="opps-verdi">${retter.length}</span>
            <span class="opps-label">Retter</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${totalPorsjoner}</span>
            <span class="opps-label">Porsjoner totalt</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${Math.round(totalKal)}</span>
            <span class="opps-label">Total kcal</span>
        </div>
    `;
}

function visMealprepHandleliste() {
    const data = hentLagretData();
    const retter = data.mealprep.retter;
    const seksjon = document.getElementById('mealprep-handleliste');
    const container = document.getElementById('mealprep-handleliste-innhold');

    if (retter.length === 0) {
        seksjon.style.display = 'none';
        return;
    }

    // Samle alle ingredienser fra alle mealprep-retter
    const ingrediensMap = {};

    retter.forEach(entry => {
        const rett = hentRettForMealprep(entry);
        if (!rett || !rett.handleliste) return;

        const faktor = entry.porsjoner;

        rett.handleliste.forEach(item => {
            const justert = justerMengde(item.mengde, faktor);
            const nokkel = item.ingrediens.toLowerCase();

            if (!ingrediensMap[nokkel]) {
                ingrediensMap[nokkel] = {
                    navn: item.ingrediens,
                    mengder: []
                };
            }
            ingrediensMap[nokkel].mengder.push(justert);
        });
    });

    // Kategoriser og grupper (gjenbruk funksjoner fra ukesplan.js)
    const kategorier = {};
    Object.values(ingrediensMap).forEach(item => {
        const kat = kategoriserIngrediens(item.navn);
        if (!kategorier[kat]) kategorier[kat] = [];
        kategorier[kat].push({
            navn: item.navn,
            mengde: summerMengder(item.mengder)
        });
    });

    Object.values(kategorier).forEach(liste => {
        liste.sort((a, b) => a.navn.localeCompare(b.navn, 'no'));
    });

    const kategoriRekkefolge = ['Protein', 'Grønnsaker', 'Frukt', 'Meieri', 'Kornvarer', 'Olje og fett', 'Krydder og saus', 'Annet'];

    let html = '';
    kategoriRekkefolge.forEach(kat => {
        if (!kategorier[kat] || kategorier[kat].length === 0) return;

        html += `
            <div class="handleliste-kategori">
                <h4 class="handleliste-kategori-header">${kat}</h4>
                <div class="handleliste-items">
                    ${kategorier[kat].map(item => `
                        <label class="handleliste-item">
                            <input type="checkbox">
                            <span class="handleliste-item-navn">${item.navn}</span>
                            <span class="handleliste-item-mengde">${item.mengde}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    });

    if (html) {
        container.innerHTML = html;
        seksjon.style.display = 'block';
    } else {
        seksjon.style.display = 'none';
    }
}
