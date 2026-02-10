// lagring.js - localStorage abstraksjon for Middagsgenerator

const LAGRING_NOKKEL = 'middagsgenerator_data';
const LAGRING_VERSJON = 3;

const standardData = {
    versjon: LAGRING_VERSJON,
    profil: {
        kjonn: null,
        alder: null,
        hoyde: null,
        vekt: null,
        mal: 'byggeMuskler',
        aktivitetsniva: 1.55,
        profilSatt: false
    },
    vektLogg: [],
    maaltidsHistorikk: [],
    ukesplan: null,
    streak: {
        gjeldendeSerie: 0,
        lengsteSerie: 0,
        sistLoggetDato: null
    },
    kalorijustering: {
        basisTDEE: null,
        gjeldendeMal: null,
        justeringer: []
    },
    mealprep: {
        retter: []
    }
};

function hentLagretData() {
    try {
        const raw = localStorage.getItem(LAGRING_NOKKEL);
        if (!raw) return JSON.parse(JSON.stringify(standardData));
        const data = JSON.parse(raw);
        if (!data.versjon || data.versjon < LAGRING_VERSJON) {
            return migrerData(data);
        }
        return data;
    } catch (e) {
        console.error('Feil ved lesing av lagret data:', e);
        return JSON.parse(JSON.stringify(standardData));
    }
}

function lagreData(data) {
    try {
        localStorage.setItem(LAGRING_NOKKEL, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Feil ved lagring:', e);
        return false;
    }
}

function migrerData(gammelData) {
    const ny = JSON.parse(JSON.stringify(standardData));
    if (gammelData.profil) Object.assign(ny.profil, gammelData.profil);
    if (gammelData.vektLogg) ny.vektLogg = gammelData.vektLogg;
    if (gammelData.streak) Object.assign(ny.streak, gammelData.streak);
    if (gammelData.kalorijustering) Object.assign(ny.kalorijustering, gammelData.kalorijustering);

    // Migrer v1 → v2: maaltidsHistorikk
    if (gammelData.maaltidsHistorikk) {
        ny.maaltidsHistorikk = gammelData.maaltidsHistorikk.map(m => {
            if (m.rettId !== undefined) return m; // allerede v2
            return {
                dato: m.dato,
                rettId: m.middagId,
                kategori: m.kategori,
                rettNavn: m.middagNavn,
                maaltidsType: 'middag',
                kalorier: m.kalorier,
                protein: m.protein || 0,
                karbohydrater: m.karbohydrater || 0,
                fett: m.fett || 0
            };
        });
    }

    // Migrer v1 → v2: ukesplan
    if (gammelData.ukesplan) {
        const gammelPlan = gammelData.ukesplan;
        // Sjekk om allerede v2-format (har frokost/lunsj/middag per dag)
        const forsteDag = Object.values(gammelPlan.dager || {})[0];
        if (forsteDag && forsteDag.middagId !== undefined) {
            // v1 format: wrap i ny struktur
            ny.ukesplan = {
                uke: gammelPlan.uke,
                kategori: gammelPlan.kategori,
                dager: {}
            };
            Object.entries(gammelPlan.dager).forEach(([dag, dagData]) => {
                ny.ukesplan.dager[dag] = {
                    frokost: null,
                    lunsj: null,
                    middag: { rettId: dagData.middagId, kategori: dagData.kategori }
                };
            });
        } else {
            ny.ukesplan = gammelPlan;
        }
    }

    if (gammelData.mealprep) ny.mealprep = gammelData.mealprep;

    ny.versjon = LAGRING_VERSJON;
    lagreData(ny);
    return ny;
}

function oppdaterProfil(profilData) {
    const data = hentLagretData();
    Object.assign(data.profil, profilData);
    lagreData(data);
    return data;
}

function leggTilVektLogg(vekt) {
    const data = hentLagretData();
    const dato = hentDagensDato();
    const eksisterende = data.vektLogg.findIndex(v => v.dato === dato);
    if (eksisterende >= 0) {
        data.vektLogg[eksisterende].vekt = vekt;
    } else {
        data.vektLogg.push({ dato, vekt });
    }
    data.vektLogg.sort((a, b) => a.dato.localeCompare(b.dato));
    oppdaterStreak(dato, data);
    lagreData(data);
    return data;
}

function leggTilMaaltid(maaltidData) {
    const data = hentLagretData();
    data.maaltidsHistorikk.push(maaltidData);
    oppdaterStreak(maaltidData.dato, data);
    lagreData(data);
    return data;
}

function oppdaterStreak(dato, data) {
    const sistDato = data.streak.sistLoggetDato;
    if (sistDato === dato) return;

    if (sistDato) {
        const sist = new Date(sistDato);
        const iDag = new Date(dato);
        const diffDager = Math.round((iDag - sist) / 86400000);
        if (diffDager === 1) {
            data.streak.gjeldendeSerie++;
        } else if (diffDager > 1) {
            data.streak.gjeldendeSerie = 1;
        }
    } else {
        data.streak.gjeldendeSerie = 1;
    }

    data.streak.sistLoggetDato = dato;
    data.streak.lengsteSerie = Math.max(data.streak.lengsteSerie, data.streak.gjeldendeSerie);
}

function hentUkensData() {
    const data = hentLagretData();
    const iDag = new Date();
    const ukeStart = new Date(iDag);
    ukeStart.setDate(iDag.getDate() - ((iDag.getDay() + 6) % 7));
    ukeStart.setHours(0, 0, 0, 0);
    const startStr = ukeStart.toISOString().split('T')[0];

    return data.maaltidsHistorikk.filter(m => m.dato >= startStr);
}

function hentDagensMaaltider(maaltidsType) {
    const data = hentLagretData();
    const iDag = hentDagensDato();
    return data.maaltidsHistorikk.filter(m => m.dato === iDag && m.maaltidsType === maaltidsType);
}

function hentDagensDato() {
    return new Date().toISOString().split('T')[0];
}

function eksporterData() {
    return JSON.stringify(hentLagretData(), null, 2);
}
