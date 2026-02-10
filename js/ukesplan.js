// ukesplan.js - Generer 7-dagers måltidsplan med frokost, lunsj og middag + handleliste

const UKEDAGER = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

function initUkesplan() {
    document.getElementById('generer-ukesplan-knapp').addEventListener('click', genererUkesplan);

    const data = hentLagretData();
    if (data.ukesplan) {
        visUkesplan(data.ukesplan);
        visHandleliste(data.ukesplan);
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
    visHandleliste(plan);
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
                        <div class="ukesplan-maaltid-info">
                            <span class="ukesplan-maaltid-type">${type.label}</span>
                            <span class="ukesplan-maaltid-navn ingen-rett">Ikke satt</span>
                        </div>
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

            const bildeUrl = rett.bilde
                ? rett.bilde.replace('w=800', 'w=100').replace('h=600', 'h=100')
                : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop';

            maaltidRader += `
                <div class="ukesplan-maaltid-rad">
                    <img src="${bildeUrl}" alt="${rett.navn}" class="ukesplan-maaltid-thumb" loading="lazy"
                         onerror="this.style.display='none'">
                    <div class="ukesplan-maaltid-info">
                        <span class="ukesplan-maaltid-type">${type.label}</span>
                        <span class="ukesplan-maaltid-navn">${rett.navn}</span>
                    </div>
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

// ==========================================
// Handleliste
// ==========================================

function kategoriserIngrediens(navn) {
    const n = navn.toLowerCase();

    if (/kylling|laks|torsk|sei|reker|tunfisk|egg|biff|svin|kjøtt|and|kalkun|tofu|tempeh|scampi|oksekjøtt|lam|bacon|skinke|pølse|makrell|sardiner|kamskjell/.test(n)) return 'Protein';

    if (/melk|ost|yoghurt|rømme|fløte|smør|cottage|kremost|mozzarella|parmesan|fetaost|cheddar|skyr/.test(n)) return 'Meieri';

    if (/ris|pasta|brød|havre|mel|tortilla|couscous|bulgur|quinoa|nudler|spaghetti|penne|knekkebrød|havreflak|müsli|granola|byggrynskorn/.test(n)) return 'Kornvarer';

    if (/løk|tomat|paprika|brokkoli|spinat|salat|gulrot|agurk|squash|aubergine|sopp|mais|erter|bønner|edamame|blomkål|grønnkål|rucola|avokado|selleri|purre|asparges|chili|rødbeter|reddik/.test(n)) return 'Grønnsaker';

    if (/banan|eple|bær|sitron|lime|appelsin|mango|ananas|druer|pære|blåbær|jordbær|bringebær/.test(n)) return 'Frukt';

    if (/salt|pepper|hvitløk|oregano|basilikum|timian|kanel|ingefær|gurkemeie|spisskummen|soyasaus|teriyaki|sriracha|pesto|sennep|ketchup|sitronsaft|eddik|honning|sukker|sambal/.test(n)) return 'Krydder og saus';

    if (/olivenolje|olje|sesamolje|kokosolje|rapsolje/.test(n)) return 'Olje og fett';

    return 'Annet';
}

function parserMengde(mengde) {
    const match = mengde.match(/^([\d.,]+)\s*(.*)$/);
    if (match) {
        return {
            tall: parseFloat(match[1].replace(',', '.')),
            enhet: match[2].trim().toLowerCase()
        };
    }
    return null;
}

function summerMengder(mengdeListe) {
    const grupper = {};
    const uparserbare = [];

    mengdeListe.forEach(m => {
        const parsert = parserMengde(m);
        if (parsert && !isNaN(parsert.tall)) {
            const enhet = parsert.enhet || 'stk';
            if (!grupper[enhet]) grupper[enhet] = 0;
            grupper[enhet] += parsert.tall;
        } else {
            uparserbare.push(m);
        }
    });

    const deler = [];
    Object.entries(grupper).forEach(([enhet, tall]) => {
        const avrundet = Math.round(tall * 10) / 10;
        deler.push(`${avrundet} ${enhet}`);
    });

    deler.push(...uparserbare);
    return deler.join(', ');
}

function genererHandleliste(plan) {
    const kategori = plan.kategori || state.valgtMal;
    const ingrediensMap = {};

    UKEDAGER.forEach(dag => {
        const dagData = plan.dager[dag.toLowerCase()];
        if (!dagData) return;

        MAALTIDS_TYPER.forEach(type => {
            const maaltidData = dagData[type.id];
            if (!maaltidData) return;

            const rett = finnRett(type.id, maaltidData.rettId, maaltidData.kategori || kategori);
            if (!rett || !rett.handleliste) return;

            const faktor = beregnPorsjonsfaktor(rett.naeringsinnhold.kalorier, type.id);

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
    });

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

    return kategorier;
}

function visHandleliste(plan) {
    const seksjon = document.getElementById('handleliste-seksjon');
    const container = document.getElementById('handleliste-innhold');

    const kategorier = genererHandleliste(plan);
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

function hentISOUke() {
    const dato = new Date();
    const dag = dato.getDay() || 7;
    dato.setDate(dato.getDate() + 4 - dag);
    const aarStart = new Date(dato.getFullYear(), 0, 1);
    const ukeNr = Math.ceil((((dato - aarStart) / 86400000) + 1) / 7);
    return `${dato.getFullYear()}-W${String(ukeNr).padStart(2, '0')}`;
}
