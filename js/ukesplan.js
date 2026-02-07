// ukesplan.js - Generer 7-dagers måltidsplan med frokost, lunsj og middag

const UKEDAGER = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

function initUkesplan() {
    document.getElementById('generer-ukesplan-knapp').addEventListener('click', genererUkesplan);

    const data = hentLagretData();
    if (data.ukesplan) {
        visUkesplan(data.ukesplan);
    }
}

function velgUnikeRetter(retter, antall, historikk, kategori, maaltidsType) {
    const nyligBrukt = new Set(
        historikk
            .filter(m => m.kategori === kategori && m.maaltidsType === maaltidsType)
            .slice(-7)
            .map(m => m.rettId)
    );

    const tilgjengelig = retter.filter(m => !nyligBrukt.has(m.id));
    const pool = tilgjengelig.length >= antall ? tilgjengelig : retter;

    const stokket = [...pool].sort(() => Math.random() - 0.5);
    const valgte = [];
    const brukt = new Set();

    for (let i = 0; valgte.length < antall && i < stokket.length; i++) {
        if (!brukt.has(stokket[i].id)) {
            valgte.push(stokket[i]);
            brukt.add(stokket[i].id);
        }
    }

    while (valgte.length < antall) {
        const tilfeldig = retter[Math.floor(Math.random() * retter.length)];
        valgte.push(tilfeldig);
    }

    return valgte;
}

function genererUkesplan() {
    const data = hentLagretData();
    const kategori = data.profil.profilSatt ? data.profil.mal : state.valgtMal;
    const historikk = data.maaltidsHistorikk;

    const frokoster = velgUnikeRetter(maaltider.frokost[kategori], 7, historikk, kategori, 'frokost');
    const lunsjer = velgUnikeRetter(maaltider.lunsj[kategori], 7, historikk, kategori, 'lunsj');
    const middager = velgUnikeRetter(maaltider.middag[kategori], 7, historikk, kategori, 'middag');

    const plan = { uke: hentISOUke(), kategori: kategori, dager: {} };
    UKEDAGER.forEach((dag, i) => {
        plan.dager[dag.toLowerCase()] = {
            frokost: { rettId: frokoster[i].id, kategori: kategori },
            lunsj: { rettId: lunsjer[i].id, kategori: kategori },
            middag: { rettId: middager[i].id, kategori: kategori }
        };
    });

    data.ukesplan = plan;
    lagreData(data);

    visUkesplan(plan);
    visToast('Ny ukesplan generert!');
}

function finnRett(maaltidsType, rettId, kategori) {
    const retter = maaltider[maaltidsType][kategori];
    return retter ? retter.find(m => m.id === rettId) : null;
}

function visUkesplan(plan) {
    const container = document.getElementById('ukesplan-innhold');
    const kategori = plan.kategori || state.valgtMal;

    let totalKal = 0;
    let totalProt = 0;

    let html = '';
    UKEDAGER.forEach(dag => {
        const dagData = plan.dager[dag.toLowerCase()];
        if (!dagData) return;

        let dagKal = 0;
        let dagProt = 0;
        let maaltidRader = '';

        MAALTIDS_TYPER.forEach(type => {
            const maaltidData = dagData[type.id];
            if (!maaltidData) {
                maaltidRader += `
                    <div class="ukesplan-maaltid-rad">
                        <span class="ukesplan-maaltid-ikon">${type.ikon}</span>
                        <span class="ukesplan-maaltid-navn ingen-rett">Ikke satt</span>
                        <span class="ukesplan-maaltid-kal">--</span>
                    </div>
                `;
                return;
            }

            const rett = finnRett(type.id, maaltidData.rettId, maaltidData.kategori || kategori);
            if (!rett) return;

            const faktor = beregnPorsjonsfaktor(rett.naeringsinnhold.kalorier, type.id);
            const kal = Math.round(rett.naeringsinnhold.kalorier * faktor);
            const prot = Math.round(rett.naeringsinnhold.protein * faktor);

            dagKal += kal;
            dagProt += prot;

            maaltidRader += `
                <div class="ukesplan-maaltid-rad">
                    <span class="ukesplan-maaltid-ikon">${type.ikon}</span>
                    <span class="ukesplan-maaltid-navn">${rett.navn}</span>
                    <span class="ukesplan-maaltid-kal">${kal} kcal</span>
                </div>
            `;
        });

        totalKal += dagKal;
        totalProt += dagProt;

        html += `
            <div class="ukesplan-dag-kort">
                <div class="ukesplan-dag-header">
                    <span class="ukesplan-dag-navn">${dag}</span>
                    <span class="ukesplan-dag-total">${dagKal} kcal</span>
                </div>
                <div class="ukesplan-dag-maaltider">
                    ${maaltidRader}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;

    const oppsummering = document.getElementById('ukesplan-oppsummering');
    oppsummering.style.display = 'block';
    document.getElementById('ukesplan-stats').innerHTML = `
        <div class="opps-element">
            <span class="opps-verdi">${Math.round(totalKal / 7)}</span>
            <span class="opps-label">Snitt kcal/dag</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${Math.round(totalProt / 7)}g</span>
            <span class="opps-label">Snitt protein/dag</span>
        </div>
        <div class="opps-element">
            <span class="opps-verdi">${totalKal}</span>
            <span class="opps-label">Totalt kcal/uke</span>
        </div>
    `;
}

function hentISOUke() {
    const dato = new Date();
    const dag = dato.getDay() || 7;
    dato.setDate(dato.getDate() + 4 - dag);
    const aarStart = new Date(dato.getFullYear(), 0, 1);
    const ukeNr = Math.ceil((((dato - aarStart) / 86400000) + 1) / 7);
    return `${dato.getFullYear()}-W${String(ukeNr).padStart(2, '0')}`;
}
