// graf.js - Canvas-baserte grafer for vekt og makro

function erDarkMode() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
}

function tegnVektGraf(canvasId, vektData, antallDager) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dark = erDarkMode();

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const bredde = rect.width - 32;
    const hoyde = 250;

    canvas.style.width = bredde + 'px';
    canvas.style.height = hoyde + 'px';
    canvas.width = bredde * dpr;
    canvas.height = hoyde * dpr;
    ctx.scale(dpr, dpr);

    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const grafBredde = bredde - padding.left - padding.right;
    const grafHoyde = hoyde - padding.top - padding.bottom;

    const filtrertData = antallDager > 0
        ? vektData.slice(-antallDager)
        : vektData;

    ctx.clearRect(0, 0, bredde, hoyde);

    if (filtrertData.length < 2) {
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Logg vekt i minst 2 dager for å se grafen', bredde / 2, hoyde / 2);
        return;
    }

    const vekter = filtrertData.map(d => d.vekt);
    const minVekt = Math.floor(Math.min(...vekter) - 1);
    const maxVekt = Math.ceil(Math.max(...vekter) + 1);
    const range = maxVekt - minVekt || 1;

    // Rutenett
    ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (i / 5) * grafHoyde;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + grafBredde, y);
        ctx.stroke();
    }

    // Linje
    const linjeFarge = dark ? '#14B8A6' : '#0F766E';
    ctx.beginPath();
    ctx.strokeStyle = linjeFarge;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const punkter = filtrertData.map((punkt, i) => ({
        x: padding.left + (i / (filtrertData.length - 1)) * grafBredde,
        y: padding.top + grafHoyde - ((punkt.vekt - minVekt) / range) * grafHoyde
    }));

    punkter.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Gradient under linjen
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + grafHoyde);
    if (dark) {
        gradient.addColorStop(0, 'rgba(20, 184, 166, 0.2)');
        gradient.addColorStop(1, 'rgba(20, 184, 166, 0.0)');
    } else {
        gradient.addColorStop(0, 'rgba(15, 118, 110, 0.15)');
        gradient.addColorStop(1, 'rgba(15, 118, 110, 0.0)');
    }

    ctx.lineTo(punkter[punkter.length - 1].x, padding.top + grafHoyde);
    ctx.lineTo(punkter[0].x, padding.top + grafHoyde);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Datapunkter
    const punktStroke = dark ? '#1F2937' : '#FFFFFF';
    punkter.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = linjeFarge;
        ctx.fill();
        ctx.strokeStyle = punktStroke;
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    // X-akse datoer
    const tekstFarge = dark ? '#D1D5DB' : '#6B7280';
    ctx.fillStyle = tekstFarge;
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    const steg = Math.max(1, Math.floor(filtrertData.length / 6));
    filtrertData.forEach((punkt, i) => {
        if (i % steg === 0 || i === filtrertData.length - 1) {
            const x = padding.left + (i / (filtrertData.length - 1)) * grafBredde;
            const dato = new Date(punkt.dato);
            ctx.fillText(`${dato.getDate()}/${dato.getMonth() + 1}`, x, padding.top + grafHoyde + 25);
        }
    });

    // Y-akse vekt
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const vekt = maxVekt - (i / 5) * range;
        const y = padding.top + (i / 5) * grafHoyde + 4;
        ctx.fillText(`${vekt.toFixed(1)}`, padding.left - 8, y);
    }
}

function tegnMakroGraf(canvasId, protein, karbohydrater, fett) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dark = erDarkMode();

    const dpr = window.devicePixelRatio || 1;
    const size = 200;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const sentrum = { x: size / 2, y: size / 2 };
    const radius = size / 2 - 15;
    const total = protein + karbohydrater + fett;

    ctx.clearRect(0, 0, size, size);

    if (total === 0) {
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Ingen data', sentrum.x, sentrum.y);
        return;
    }

    const segmenter = [
        { verdi: protein * 4, farge: dark ? '#34D399' : '#059669' },
        { verdi: karbohydrater * 4, farge: dark ? '#60A5FA' : '#2563EB' },
        { verdi: fett * 9, farge: dark ? '#FBBF24' : '#D97706' }
    ];

    const totalKcal = segmenter.reduce((s, seg) => s + seg.verdi, 0);
    let startVinkel = -Math.PI / 2;

    const segmentStroke = dark ? '#1F2937' : '#FFFFFF';

    segmenter.forEach(seg => {
        const sluttVinkel = startVinkel + (seg.verdi / totalKcal) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(sentrum.x, sentrum.y);
        ctx.arc(sentrum.x, sentrum.y, radius, startVinkel, sluttVinkel);
        ctx.closePath();
        ctx.fillStyle = seg.farge;
        ctx.fill();
        ctx.strokeStyle = segmentStroke;
        ctx.lineWidth = 2;
        ctx.stroke();
        startVinkel = sluttVinkel;
    });

    // Donut hull
    ctx.beginPath();
    ctx.arc(sentrum.x, sentrum.y, radius * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = dark ? '#1F2937' : '#FFFFFF';
    ctx.fill();

    // Senter tekst
    ctx.fillStyle = dark ? '#F9FAFB' : '#111827';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${Math.round(totalKcal)}`, sentrum.x, sentrum.y - 8);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = dark ? '#D1D5DB' : '#6B7280';
    ctx.fillText('kcal', sentrum.x, sentrum.y + 12);
}
