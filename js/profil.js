// profil.js - Brukerprofil, BMR/TDEE-beregning

function beregnBMR(vekt, hoyde, alder, kjonn) {
    const basis = (10 * vekt) + (6.25 * hoyde) - (5 * alder);
    return Math.round(kjonn === 'mann' ? basis + 5 : basis - 161);
}

function beregnTDEE(bmr, aktivitetsniva) {
    return Math.round(bmr * aktivitetsniva);
}

function beregnMaalKalorier(tdee, mal) {
    if (mal === 'byggeMuskler') {
        return Math.round(tdee * 1.12);
    } else {
        return Math.round(tdee * 0.80);
    }
}

function beregnMaaltidsMaal(maalKalorier, maaltidsType) {
    const andel = MAALTIDS_FORDELING[maaltidsType] || 0.40;
    return Math.round(maalKalorier * andel);
}

function beregnMakrofordeling(maalKalorier, mal) {
    if (mal === 'byggeMuskler') {
        return {
            protein: Math.round(maalKalorier * 0.30 / 4),
            karbohydrater: Math.round(maalKalorier * 0.45 / 4),
            fett: Math.round(maalKalorier * 0.25 / 9)
        };
    } else {
        return {
            protein: Math.round(maalKalorier * 0.35 / 4),
            karbohydrater: Math.round(maalKalorier * 0.35 / 4),
            fett: Math.round(maalKalorier * 0.30 / 9)
        };
    }
}

function initProfil() {
    const data = hentLagretData();

    if (data.profil.profilSatt) {
        fyllProfilSkjema(data.profil);
        oppdaterBeregninger();
    }

    document.getElementById('lagre-profil-knapp').addEventListener('click', lagreProfil);

    ['profil-vekt-input', 'hoyde-input', 'alder-input'].forEach(id => {
        document.getElementById(id).addEventListener('input', oppdaterBeregninger);
    });

    document.getElementById('aktivitet-velger').addEventListener('change', oppdaterBeregninger);

    document.querySelectorAll('.kjonn-knapp').forEach(knapp => {
        knapp.addEventListener('click', () => {
            document.querySelectorAll('.kjonn-knapp').forEach(k => k.classList.remove('aktiv'));
            knapp.classList.add('aktiv');
            oppdaterBeregninger();
        });
    });

    document.querySelectorAll('.profil-mal-knapp').forEach(knapp => {
        knapp.addEventListener('click', () => {
            document.querySelectorAll('.profil-mal-knapp').forEach(k => k.classList.remove('aktiv'));
            knapp.classList.add('aktiv');
            oppdaterBeregninger();
        });
    });
}

function fyllProfilSkjema(profil) {
    if (profil.kjonn) {
        document.querySelectorAll('.kjonn-knapp').forEach(k => k.classList.remove('aktiv'));
        const knapp = document.querySelector(`.kjonn-knapp[data-kjonn="${profil.kjonn}"]`);
        if (knapp) knapp.classList.add('aktiv');
    }
    if (profil.alder) document.getElementById('alder-input').value = profil.alder;
    if (profil.hoyde) document.getElementById('hoyde-input').value = profil.hoyde;
    if (profil.vekt) document.getElementById('profil-vekt-input').value = profil.vekt;
    if (profil.aktivitetsniva) document.getElementById('aktivitet-velger').value = profil.aktivitetsniva;
    if (profil.mal) {
        document.querySelectorAll('.profil-mal-knapp').forEach(k => k.classList.remove('aktiv'));
        const malKnapp = document.querySelector(`.profil-mal-knapp[data-mal="${profil.mal}"]`);
        if (malKnapp) malKnapp.classList.add('aktiv');
    }
}

function hentProfilVerdier() {
    return {
        kjonn: document.querySelector('.kjonn-knapp.aktiv')?.dataset.kjonn || 'mann',
        alder: parseInt(document.getElementById('alder-input').value) || 0,
        hoyde: parseInt(document.getElementById('hoyde-input').value) || 0,
        vekt: parseFloat(document.getElementById('profil-vekt-input').value) || 0,
        aktivitetsniva: parseFloat(document.getElementById('aktivitet-velger').value),
        mal: document.querySelector('.profil-mal-knapp.aktiv')?.dataset.mal || 'byggeMuskler'
    };
}

function oppdaterBeregninger() {
    const v = hentProfilVerdier();

    if (v.alder > 0 && v.hoyde > 0 && v.vekt > 0) {
        const bmr = beregnBMR(v.vekt, v.hoyde, v.alder, v.kjonn);
        const tdee = beregnTDEE(bmr, v.aktivitetsniva);
        const maalKal = beregnMaalKalorier(tdee, v.mal);
        const makro = beregnMakrofordeling(maalKal, v.mal);

        document.getElementById('bmr-verdi').textContent = bmr;
        document.getElementById('tdee-verdi').textContent = tdee;
        document.getElementById('maal-kalorier-verdi').textContent = maalKal;

        document.getElementById('maal-protein').textContent = makro.protein;
        document.getElementById('maal-karbo').textContent = makro.karbohydrater;
        document.getElementById('maal-fett').textContent = makro.fett;
        document.getElementById('makro-maal').style.display = 'block';

        // Per-måltid fordeling
        const fordelingContainer = document.getElementById('maaltids-fordeling');
        if (fordelingContainer) {
            fordelingContainer.style.display = 'block';
            MAALTIDS_TYPER.forEach(type => {
                const el = document.getElementById(`fordeling-${type.id}`);
                if (el) el.textContent = beregnMaaltidsMaal(maalKal, type.id);
            });
        }
    }
}

function lagreProfil() {
    const v = hentProfilVerdier();

    if (!v.alder || !v.hoyde || !v.vekt) {
        visToast('Fyll inn alle feltene');
        return;
    }

    const profilData = {
        kjonn: v.kjonn,
        alder: v.alder,
        hoyde: v.hoyde,
        vekt: v.vekt,
        mal: v.mal,
        aktivitetsniva: v.aktivitetsniva,
        profilSatt: true
    };

    oppdaterProfil(profilData);
    leggTilVektLogg(v.vekt);

    const bmr = beregnBMR(v.vekt, v.hoyde, v.alder, v.kjonn);
    const tdee = beregnTDEE(bmr, v.aktivitetsniva);
    const maalKal = beregnMaalKalorier(tdee, v.mal);

    const data = hentLagretData();
    data.kalorijustering.basisTDEE = tdee;
    data.kalorijustering.gjeldendeMal = maalKal;
    lagreData(data);

    state.brukerVekt = v.vekt;
    state.maalKalorier = maalKal;
    state.valgtMal = v.mal;
    state.profilSatt = true;

    oppdaterMalVisning();
    oppdaterKaloriBanner();
    visToast('Profil lagret!');
}
