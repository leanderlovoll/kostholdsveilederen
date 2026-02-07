// smarte-funksjoner.js - Streak, variasjon-motor, ukesrapport

function beregnUkesoppsummering() {
    const ukensData = hentUkensData();

    const iDag = new Date();
    const dagNr = (iDag.getDay() + 6) % 7 + 1;
    const antallDager = Math.max(1, dagNr);

    const totalt = ukensData.reduce((sum, m) => ({
        kalorier: sum.kalorier + m.kalorier,
        protein: sum.protein + (m.protein || 0),
        karbohydrater: sum.karbohydrater + (m.karbohydrater || 0),
        fett: sum.fett + (m.fett || 0)
    }), { kalorier: 0, protein: 0, karbohydrater: 0, fett: 0 });

    return {
        totalt,
        gjennomsnittPerDag: {
            kalorier: Math.round(totalt.kalorier / antallDager),
            protein: Math.round(totalt.protein / antallDager),
            karbohydrater: Math.round(totalt.karbohydrater / antallDager),
            fett: Math.round(totalt.fett / antallDager)
        },
        antallMaaltider: ukensData.length,
        antallDager: antallDager,
        unikkeMaaltider: new Set(ukensData.map(m => m.rettId)).size
    };
}

function hentVariertAnbefaling(kategori, maaltidsType) {
    const data = hentLagretData();
    const retter = maaltider[maaltidsType][kategori];
    const historikk = data.maaltidsHistorikk.filter(
        m => m.kategori === kategori && m.maaltidsType === maaltidsType
    );

    const frekvens = {};
    retter.forEach(m => frekvens[m.id] = 0);
    historikk.forEach(m => {
        if (frekvens[m.rettId] !== undefined) frekvens[m.rettId]++;
    });

    const sortertEtterFrekvens = retter
        .map(m => ({ rett: m, antall: frekvens[m.id] || 0 }))
        .sort((a, b) => a.antall - b.antall);

    const bunntredel = sortertEtterFrekvens.slice(0, Math.max(5, Math.floor(retter.length * 0.3)));
    const tilfeldig = bunntredel[Math.floor(Math.random() * bunntredel.length)];

    return {
        rett: tilfeldig.rett,
        erNy: tilfeldig.antall === 0,
        antallGanger: tilfeldig.antall
    };
}

function hentVariasjonsInfo(rettId, kategori, maaltidsType) {
    const data = hentLagretData();
    const historikk = data.maaltidsHistorikk.filter(
        m => m.kategori === kategori && m.rettId === rettId && m.maaltidsType === maaltidsType
    );

    if (historikk.length === 0) {
        return { tekst: 'Ny rett! Du har aldri prøvd denne', klasse: 'ny-rett' };
    }

    const sisteDato = historikk[historikk.length - 1].dato;
    const dagerSiden = Math.round((new Date() - new Date(sisteDato)) / 86400000);

    if (dagerSiden > 14) {
        return { tekst: `Lenge siden sist (${dagerSiden} dager)`, klasse: 'lenge-siden' };
    }

    return null;
}
