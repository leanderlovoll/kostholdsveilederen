const dinners = {
    byggeMuskler: [
        {
            id: 1,
            navn: "Kyllingfilet med søtpotet og brokkoli",
            bilde: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk proteinrik middag for muskelbygging",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 650, protein: 55, karbohydrater: 45, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingfilet", mengde: "300g" },
                { ingrediens: "Søtpotet", mengde: "200g" },
                { ingrediens: "Brokkoli", mengde: "150g" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Forvarm ovnen til 200°C.",
                "Skrell og skjær søtpoteten i terninger på ca. 2 cm.",
                "Legg søtpotetterningene på et stekebrett med olivenolje og salt.",
                "Stek søtpotetene i ovnen i 15 minutter.",
                "Krydre kyllingfileten med salt, pepper og hvitløk.",
                "Stek kyllingen i 6-7 minutter på hver side.",
                "Kok brokkolien i 3-4 minutter.",
                "Server alt sammen."
            ]
        },
        {
            id: 2,
            navn: "Laks med quinoa og asparges",
            bilde: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop",
            beskrivelse: "Omega-3 rik middag med fullverdig protein",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 720, protein: 48, karbohydrater: 42, fett: 35 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "250g" },
                { ingrediens: "Quinoa", mengde: "100g" },
                { ingrediens: "Asparges", mengde: "150g" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Smør", mengde: "20g" },
                { ingrediens: "Dill", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Skyll quinoaen og kok i 15 minutter.",
                "Krydre laksen med salt og pepper.",
                "Stek laksen i smør, 4 min på hver side.",
                "Stek aspargesen i 3-4 minutter.",
                "Press sitronsaft over laksen.",
                "Server med dill på toppen."
            ]
        },
        {
            id: 3,
            navn: "Biffgryte med rotgrønnsaker",
            bilde: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig gryte med masse protein",
            tilberedningstid: "90 min",
            naeringsinnhold: { kalorier: 680, protein: 52, karbohydrater: 38, fett: 28 },
            handleliste: [
                { ingrediens: "Grytekjøtt", mengde: "300g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Pastinakk", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Oksekraft", mengde: "3 dl" },
                { ingrediens: "Timian", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Skjær kjøttet i terninger og brun i olje.",
                "Fres løken til den er gyllen.",
                "Tilsett grønnsaker og kraft.",
                "La småkoke i 60-75 minutter.",
                "Smak til med salt og pepper."
            ]
        },
        {
            id: 4,
            navn: "Eggerøre med røkelaks",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Proteinbombe perfekt etter trening",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 580, protein: 42, karbohydrater: 12, fett: 40 },
            handleliste: [
                { ingrediens: "Egg", mengde: "5 stk" },
                { ingrediens: "Røkelaks", mengde: "100g" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Smør", mengde: "20g" },
                { ingrediens: "Gressløk", mengde: "2 ss" },
                { ingrediens: "Grovt brød", mengde: "2 skiver" }
            ],
            fremgangsmate: [
                "Visp eggene lett sammen.",
                "Smelt smør i en panne på lav varme.",
                "Rør forsiktig mens eggene stivner.",
                "Rist brødet.",
                "Server med laks og avokado."
            ]
        },
        {
            id: 5,
            navn: "Karbonadedeig wok med ris",
            bilde: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop",
            beskrivelse: "Rask og proteinrik hverdagsmiddag",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 700, protein: 45, karbohydrater: 55, fett: 30 },
            handleliste: [
                { ingrediens: "Karbonadedeig", mengde: "300g" },
                { ingrediens: "Jasminris", mengde: "100g" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Squash", mengde: "1/2 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Sesamolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok risen etter anvisning.",
                "Brun kjøttdeigen i woken.",
                "Tilsett grønnsaker og stek i 3-4 min.",
                "Smak til med soyasaus.",
                "Server over risen."
            ]
        },
        {
            id: 6,
            navn: "Kyllingburger med søtpotetfries",
            bilde: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
            beskrivelse: "Sunn variant av klassisk burger",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 720, protein: 52, karbohydrater: 58, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingkjøttdeig", mengde: "300g" },
                { ingrediens: "Søtpotet", mengde: "250g" },
                { ingrediens: "Burgerbrød", mengde: "2 stk" },
                { ingrediens: "Salat", mengde: "2 blader" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Forvarm ovnen til 220°C.",
                "Skjær søtpotet i staver og stek i 25 min.",
                "Form kjøttdeigen til burgere.",
                "Stek burgerne i 5-6 min på hver side.",
                "Bygg burgerne og server."
            ]
        },
        {
            id: 7,
            navn: "Oksestek med potetmos",
            bilde: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk søndagsmiddag",
            tilberedningstid: "60 min",
            naeringsinnhold: { kalorier: 750, protein: 58, karbohydrater: 42, fett: 35 },
            handleliste: [
                { ingrediens: "Oksefilet", mengde: "300g" },
                { ingrediens: "Poteter", mengde: "400g" },
                { ingrediens: "Smør", mengde: "50g" },
                { ingrediens: "Melk", mengde: "1 dl" },
                { ingrediens: "Rødvin", mengde: "1 dl" },
                { ingrediens: "Oksekraft", mengde: "2 dl" }
            ],
            fremgangsmate: [
                "Ta kjøttet ut 30 min før steking.",
                "Kok potetene til de er møre.",
                "Stek kjøttet 3-4 min på hver side.",
                "La kjøttet hvile i 5 minutter.",
                "Mos potetene med smør og melk.",
                "Lag saus av rødvin og kraft."
            ]
        },
        {
            id: 8,
            navn: "Pulled pork med coleslaw",
            bilde: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=600&fit=crop",
            beskrivelse: "Langtidsstekt svinekjøtt",
            tilberedningstid: "180 min",
            naeringsinnhold: { kalorier: 680, protein: 48, karbohydrater: 35, fett: 38 },
            handleliste: [
                { ingrediens: "Svineknoke", mengde: "500g" },
                { ingrediens: "Kål", mengde: "200g" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Majones", mengde: "3 ss" },
                { ingrediens: "BBQ-saus", mengde: "3 ss" },
                { ingrediens: "Burgerbrød", mengde: "2 stk" }
            ],
            fremgangsmate: [
                "Stek kjøttet på 130°C i 3 timer.",
                "Riv kål og gulrot til coleslaw.",
                "Bland med majones.",
                "Dra kjøttet fra hverandre.",
                "Bland med BBQ-saus og server."
            ]
        },
        {
            id: 9,
            navn: "Kremet pasta med kylling",
            bilde: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&h=600&fit=crop",
            beskrivelse: "Fyldig pastarett",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 780, protein: 52, karbohydrater: 65, fett: 32 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "300g" },
                { ingrediens: "Fullkornspasta", mengde: "150g" },
                { ingrediens: "Fløte", mengde: "2 dl" },
                { ingrediens: "Parmesan", mengde: "50g" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Spinat", mengde: "100g" }
            ],
            fremgangsmate: [
                "Kok pastaen etter anvisning.",
                "Stek kyllingen i strimler.",
                "Fres hvitløk og tilsett fløte.",
                "Rør inn parmesan.",
                "Bland alt sammen med spinat."
            ]
        },
        {
            id: 10,
            navn: "Fiskegrateng med egg",
            bilde: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&h=600&fit=crop",
            beskrivelse: "Tradisjonell norsk rett",
            tilberedningstid: "50 min",
            naeringsinnhold: { kalorier: 620, protein: 48, karbohydrater: 32, fett: 34 },
            handleliste: [
                { ingrediens: "Torsk", mengde: "300g" },
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Smør", mengde: "30g" },
                { ingrediens: "Hvetemel", mengde: "3 ss" },
                { ingrediens: "Revet ost", mengde: "100g" }
            ],
            fremgangsmate: [
                "Kok fisken i 8-10 minutter.",
                "Hardkok eggene.",
                "Lag hvit saus av smør, mel og melk.",
                "Legg fisk og egg i form.",
                "Hell over saus og ost.",
                "Gratiner i 20-25 minutter."
            ]
        },
        {
            id: 11,
            navn: "Kjøttboller i tomatsaus",
            bilde: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk klassiker",
            tilberedningstid: "45 min",
            naeringsinnhold: { kalorier: 690, protein: 50, karbohydrater: 45, fett: 32 },
            handleliste: [
                { ingrediens: "Kjøttdeig", mengde: "400g" },
                { ingrediens: "Hermetiske tomater", mengde: "1 boks" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "3 fedd" },
                { ingrediens: "Egg", mengde: "1 stk" },
                { ingrediens: "Pasta", mengde: "100g" }
            ],
            fremgangsmate: [
                "Bland kjøttdeig med egg og krydder.",
                "Form til kjøttboller.",
                "Brun kjøttbollene.",
                "Lag tomatsaus med løk og hvitløk.",
                "Kok kjøttbollene i sausen.",
                "Server med pasta."
            ]
        },
        {
            id: 12,
            navn: "Wok med biff og nudler",
            bilde: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
            beskrivelse: "Asiatisk-inspirert rett",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 710, protein: 48, karbohydrater: 52, fett: 30 },
            handleliste: [
                { ingrediens: "Biffkjøtt", mengde: "250g" },
                { ingrediens: "Eggnudler", mengde: "150g" },
                { ingrediens: "Brokkoli", mengde: "150g" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Soyasaus", mengde: "3 ss" },
                { ingrediens: "Ingefær", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok nudlene.",
                "Skjær biffen i strimler.",
                "Wok biffen raskt.",
                "Tilsett grønnsaker.",
                "Bland inn nudler og soyasaus."
            ]
        },
        {
            id: 13,
            navn: "Taco med kjøttdeig",
            bilde: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk favoritt",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 750, protein: 45, karbohydrater: 55, fett: 38 },
            handleliste: [
                { ingrediens: "Kjøttdeig", mengde: "400g" },
                { ingrediens: "Tacoskjell", mengde: "8 stk" },
                { ingrediens: "Mais", mengde: "1 boks" },
                { ingrediens: "Rømme", mengde: "2 dl" },
                { ingrediens: "Revet ost", mengde: "100g" },
                { ingrediens: "Tacokrydder", mengde: "1 pose" }
            ],
            fremgangsmate: [
                "Brun kjøttdeigen.",
                "Tilsett tacokrydder og vann.",
                "Varm tacoskjellene.",
                "Fyll med kjøtt og tilbehør.",
                "Server med rømme og ost."
            ]
        },
        {
            id: 14,
            navn: "Kylling tikka masala",
            bilde: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop",
            beskrivelse: "Indisk-inspirert rett",
            tilberedningstid: "45 min",
            naeringsinnhold: { kalorier: 730, protein: 50, karbohydrater: 58, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllinglår", mengde: "400g" },
                { ingrediens: "Basmatiris", mengde: "150g" },
                { ingrediens: "Tikka masala paste", mengde: "3 ss" },
                { ingrediens: "Kokosmelk", mengde: "2 dl" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Koriander", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Stek kyllingen i biter.",
                "Fres løk og tilsett paste.",
                "Tilsett kokosmelk.",
                "Småkok i 25 minutter.",
                "Server med ris og koriander."
            ]
        },
        {
            id: 15,
            navn: "Svinekoteletter med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=800&h=600&fit=crop",
            beskrivelse: "Enkel hverdagsmiddag",
            tilberedningstid: "45 min",
            naeringsinnhold: { kalorier: 650, protein: 48, karbohydrater: 35, fett: 35 },
            handleliste: [
                { ingrediens: "Svinekoteletter", mengde: "300g" },
                { ingrediens: "Poteter", mengde: "300g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "2 ss" },
                { ingrediens: "Rosmarin", mengde: "1 kvist" }
            ],
            fremgangsmate: [
                "Forvarm ovnen til 200°C.",
                "Stek grønnsakene i 20 minutter.",
                "Krydre kotelettene.",
                "Stek i 4-5 min på hver side.",
                "Server sammen."
            ]
        },
        {
            id: 16,
            navn: "Lammeskank med rotmos",
            bilde: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=800&h=600&fit=crop",
            beskrivelse: "Mørt lammekjøtt med kremet mos",
            tilberedningstid: "150 min",
            naeringsinnhold: { kalorier: 720, protein: 52, karbohydrater: 40, fett: 38 },
            handleliste: [
                { ingrediens: "Lammeskank", mengde: "400g" },
                { ingrediens: "Kålrot", mengde: "200g" },
                { ingrediens: "Poteter", mengde: "200g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Lammekraft", mengde: "3 dl" },
                { ingrediens: "Rosmarin", mengde: "2 kvister" }
            ],
            fremgangsmate: [
                "Brun lammeskanken godt.",
                "Tilsett kraft og rosmarin.",
                "Bras i ovnen på 150°C i 2.5 timer.",
                "Kok rotgrønnsaker og poteter.",
                "Mos sammen med smør.",
                "Server skanken med mos og saus."
            ]
        },
        {
            id: 17,
            navn: "Tunfiskbiff med sesamfrø",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Asiatisk-inspirert tunfisk",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 580, protein: 55, karbohydrater: 25, fett: 28 },
            handleliste: [
                { ingrediens: "Tunfiskbiff", mengde: "250g" },
                { ingrediens: "Sesamfrø", mengde: "3 ss" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Ingefær", mengde: "1 ss" },
                { ingrediens: "Pak choi", mengde: "200g" },
                { ingrediens: "Sesamolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Dekk tunfisken med sesamfrø.",
                "Stek raskt i het panne, 1-2 min per side.",
                "Wok pak choi med ingefær.",
                "Bland soyasaus og sesamolje.",
                "Server tunfisken rosa inni."
            ]
        },
        {
            id: 18,
            navn: "Kyllinglår i ovn med sitron",
            bilde: "https://images.unsplash.com/photo-1598103442097-8b74df4b68aa?w=800&h=600&fit=crop",
            beskrivelse: "Saftige kyllinglår med sitronsmak",
            tilberedningstid: "55 min",
            naeringsinnhold: { kalorier: 640, protein: 48, karbohydrater: 30, fett: 35 },
            handleliste: [
                { ingrediens: "Kyllinglår", mengde: "400g" },
                { ingrediens: "Sitron", mengde: "2 stk" },
                { ingrediens: "Hvitløk", mengde: "6 fedd" },
                { ingrediens: "Olivenolje", mengde: "3 ss" },
                { ingrediens: "Timian", mengde: "4 kvister" },
                { ingrediens: "Poteter", mengde: "300g" }
            ],
            fremgangsmate: [
                "Forvarm ovnen til 200°C.",
                "Legg kyllinglår i ildfast form.",
                "Tilsett sitronskiver og hvitløk.",
                "Dryss over olje og timian.",
                "Stek i 45 minutter.",
                "Server med ovnsbakte poteter."
            ]
        },
        {
            id: 19,
            navn: "Biffsnadder med løk",
            bilde: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk norsk favoritt",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 680, protein: 50, karbohydrater: 35, fett: 38 },
            handleliste: [
                { ingrediens: "Biffkjøtt", mengde: "300g" },
                { ingrediens: "Løk", mengde: "2 stk" },
                { ingrediens: "Fløte", mengde: "2 dl" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Smør", mengde: "30g" }
            ],
            fremgangsmate: [
                "Skjær biffen i strimler.",
                "Stek kjøttet raskt på høy varme.",
                "Stek løken til den er gyllen.",
                "Tilsett fløte og soyasaus.",
                "Kok risen.",
                "Server biffsnaddene over risen."
            ]
        },
        {
            id: 20,
            navn: "Grillet kyllingbryst med pesto",
            bilde: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og smakfull kylling",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 590, protein: 52, karbohydrater: 20, fett: 32 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "300g" },
                { ingrediens: "Pesto", mengde: "3 ss" },
                { ingrediens: "Mozzarella", mengde: "100g" },
                { ingrediens: "Cherrytomater", mengde: "150g" },
                { ingrediens: "Ruccola", mengde: "50g" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bank ut kyllingbrystene.",
                "Grill i 6-7 minutter på hver side.",
                "Smør pesto på kyllingen.",
                "Topp med mozzarella og gratiner.",
                "Server med tomater og ruccola."
            ]
        },
        {
            id: 21,
            navn: "Svinenakke med BBQ-glaze",
            bilde: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop",
            beskrivelse: "Saftig svinenakke med søt glaze",
            tilberedningstid: "120 min",
            naeringsinnhold: { kalorier: 750, protein: 55, karbohydrater: 35, fett: 42 },
            handleliste: [
                { ingrediens: "Svinenakke", mengde: "500g" },
                { ingrediens: "BBQ-saus", mengde: "1 dl" },
                { ingrediens: "Honning", mengde: "2 ss" },
                { ingrediens: "Hvitløk", mengde: "4 fedd" },
                { ingrediens: "Coleslaw", mengde: "200g" },
                { ingrediens: "Burgerbrød", mengde: "2 stk" }
            ],
            fremgangsmate: [
                "Gni inn svinenakken med krydder.",
                "Stek på 150°C i 1.5 time.",
                "Bland BBQ-saus og honning.",
                "Pensle kjøttet og stek 30 min til.",
                "Skjær i skiver.",
                "Server med coleslaw."
            ]
        },
        {
            id: 22,
            navn: "Ørret med mandler",
            bilde: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop",
            beskrivelse: "Delikat fisk med nøtter",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 620, protein: 48, karbohydrater: 18, fett: 40 },
            handleliste: [
                { ingrediens: "Ørretfilet", mengde: "300g" },
                { ingrediens: "Mandelflak", mengde: "50g" },
                { ingrediens: "Smør", mengde: "40g" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Persille", mengde: "2 ss" },
                { ingrediens: "Haricots verts", mengde: "150g" }
            ],
            fremgangsmate: [
                "Stek ørreten i smør i 4 min per side.",
                "Ta ut fisken.",
                "Rist mandler i samme panne.",
                "Tilsett mer smør og sitronsaft.",
                "Kok haricots verts.",
                "Server fisken med mandler og bønner."
            ]
        },
        {
            id: 23,
            navn: "Storfegryte med øl",
            bilde: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop",
            beskrivelse: "Belgisk-inspirert gryte",
            tilberedningstid: "150 min",
            naeringsinnhold: { kalorier: 700, protein: 54, karbohydrater: 38, fett: 32 },
            handleliste: [
                { ingrediens: "Grytekjøtt", mengde: "400g" },
                { ingrediens: "Mørkt øl", mengde: "3 dl" },
                { ingrediens: "Løk", mengde: "2 stk" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Sennep", mengde: "2 ss" },
                { ingrediens: "Brød", mengde: "2 skiver" }
            ],
            fremgangsmate: [
                "Brun kjøttet i omganger.",
                "Stek løken til karamellisert.",
                "Hell over øl og kraft.",
                "La småkoke i 2 timer.",
                "Smør brød med sennep og legg i gryten.",
                "Server med poteter."
            ]
        },
        {
            id: 24,
            navn: "Kylling teriyaki",
            bilde: "https://images.unsplash.com/photo-1609183480237-ccecccbfefb1?w=800&h=600&fit=crop",
            beskrivelse: "Japansk-inspirert kylling",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 660, protein: 48, karbohydrater: 52, fett: 24 },
            handleliste: [
                { ingrediens: "Kyllinglår", mengde: "350g" },
                { ingrediens: "Teriyakisaus", mengde: "1 dl" },
                { ingrediens: "Ris", mengde: "150g" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" },
                { ingrediens: "Vårløk", mengde: "2 stk" },
                { ingrediens: "Ingefær", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kyllingen til gyllen.",
                "Hell over teriyakisaus.",
                "La det koke inn til glasert.",
                "Kok risen.",
                "Server med sesamfrø og vårløk."
            ]
        },
        {
            id: 25,
            navn: "Entrecôte med bearnaise",
            bilde: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk biff med saus",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 850, protein: 55, karbohydrater: 25, fett: 58 },
            handleliste: [
                { ingrediens: "Entrecôte", mengde: "300g" },
                { ingrediens: "Bearnaisesaus", mengde: "1 dl" },
                { ingrediens: "Pommes frites", mengde: "200g" },
                { ingrediens: "Salat", mengde: "50g" },
                { ingrediens: "Smør", mengde: "30g" },
                { ingrediens: "Sort pepper", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Ta kjøttet til romtemperatur.",
                "Krydre med salt og pepper.",
                "Stek i het panne med smør.",
                "3-4 min per side for medium.",
                "La hvile i 5 minutter.",
                "Server med bearnaise og frites."
            ]
        },
        {
            id: 26,
            navn: "Kyllingfajitas",
            bilde: "https://images.unsplash.com/photo-1611250188496-e966043a0629?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk festmat",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 680, protein: 48, karbohydrater: 48, fett: 32 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "300g" },
                { ingrediens: "Paprika", mengde: "2 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Tortilla", mengde: "4 stk" },
                { ingrediens: "Rømme", mengde: "1 dl" },
                { ingrediens: "Guacamole", mengde: "1 dl" }
            ],
            fremgangsmate: [
                "Skjær kyllingen i strimler.",
                "Stek med paprika og løk.",
                "Krydre med fajitakrydder.",
                "Varm tortillaene.",
                "Server med rømme og guacamole."
            ]
        },
        {
            id: 27,
            navn: "Svinefilet med eple",
            bilde: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800&h=600&fit=crop",
            beskrivelse: "Svinefilet med fruktig smak",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 620, protein: 50, karbohydrater: 32, fett: 30 },
            handleliste: [
                { ingrediens: "Svinefilet", mengde: "350g" },
                { ingrediens: "Epler", mengde: "2 stk" },
                { ingrediens: "Fløte", mengde: "2 dl" },
                { ingrediens: "Calvados", mengde: "2 ss" },
                { ingrediens: "Timian", mengde: "2 kvister" },
                { ingrediens: "Poteter", mengde: "300g" }
            ],
            fremgangsmate: [
                "Stek svinefileten hel.",
                "Skjær epler i båter og stek.",
                "Tilsett fløte og calvados.",
                "La sausen koke inn.",
                "Skjær fileten i skiver.",
                "Server med eplene og saus."
            ]
        },
        {
            id: 28,
            navn: "Makrell med agurksalat",
            bilde: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=800&h=600&fit=crop",
            beskrivelse: "Fet fisk med frisk salat",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 580, protein: 42, karbohydrater: 15, fett: 38 },
            handleliste: [
                { ingrediens: "Makrellfilet", mengde: "300g" },
                { ingrediens: "Agurk", mengde: "1 stk" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Eddik", mengde: "2 ss" },
                { ingrediens: "Sukker", mengde: "1 ss" },
                { ingrediens: "Dill", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Lag agurksalat med eddik og sukker.",
                "La trekke i 15 minutter.",
                "Krydre makrellen.",
                "Grill eller stek i 3-4 min per side.",
                "Server med agurksalaten."
            ]
        },
        {
            id: 29,
            navn: "Helstekt kylling",
            bilde: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk søndagsmiddag",
            tilberedningstid: "75 min",
            naeringsinnhold: { kalorier: 720, protein: 58, karbohydrater: 25, fett: 42 },
            handleliste: [
                { ingrediens: "Hel kylling", mengde: "1.2 kg" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "1 hel" },
                { ingrediens: "Smør", mengde: "50g" },
                { ingrediens: "Timian", mengde: "4 kvister" },
                { ingrediens: "Poteter", mengde: "400g" }
            ],
            fremgangsmate: [
                "Forvarm ovnen til 200°C.",
                "Gni kyllingen med smør.",
                "Fyll med sitron og hvitløk.",
                "Stek i 60-70 minutter.",
                "Stek poteter rundt kyllingen.",
                "La hvile før servering."
            ]
        },
        {
            id: 30,
            navn: "Biff Stroganoff",
            bilde: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop",
            beskrivelse: "Russisk klassiker",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 690, protein: 48, karbohydrater: 45, fett: 36 },
            handleliste: [
                { ingrediens: "Biffkjøtt", mengde: "300g" },
                { ingrediens: "Sopp", mengde: "200g" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Rømme", mengde: "2 dl" },
                { ingrediens: "Sennep", mengde: "1 ss" },
                { ingrediens: "Ris", mengde: "100g" }
            ],
            fremgangsmate: [
                "Skjær biffen i strimler.",
                "Stek raskt på høy varme.",
                "Stek sopp og løk.",
                "Tilsett rømme og sennep.",
                "La det hele varmes gjennom.",
                "Server med ris."
            ]
        },
        {
            id: 31,
            navn: "Kylling satay",
            bilde: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=800&h=600&fit=crop",
            beskrivelse: "Thailandsk gatekjøkken",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 650, protein: 52, karbohydrater: 28, fett: 38 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "350g" },
                { ingrediens: "Peanøttsmør", mengde: "3 ss" },
                { ingrediens: "Kokosmelk", mengde: "1 dl" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Skjær kylling i biter og tre på spyd.",
                "Grill eller stek spydene.",
                "Bland peanøttsmør og kokosmelk.",
                "Tilsett soyasaus og lime.",
                "Varm sausen.",
                "Server med agurk og saus."
            ]
        },
        {
            id: 32,
            navn: "Lammekotteletter med mynte",
            bilde: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop",
            beskrivelse: "Gresk-inspirerte kotteletter",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 680, protein: 48, karbohydrater: 20, fett: 45 },
            handleliste: [
                { ingrediens: "Lammekotteletter", mengde: "4 stk" },
                { ingrediens: "Mynte", mengde: "3 ss" },
                { ingrediens: "Yoghurt", mengde: "1 dl" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Olivenolje", mengde: "2 ss" },
                { ingrediens: "Couscous", mengde: "100g" }
            ],
            fremgangsmate: [
                "Krydre kotelettene med salt og pepper.",
                "Grill i 3-4 minutter på hver side.",
                "Bland yoghurt, mynte og hvitløk.",
                "Kok couscous.",
                "Server med myntesaus."
            ]
        },
        {
            id: 33,
            navn: "Karbonader med brun saus",
            bilde: "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?w=800&h=600&fit=crop",
            beskrivelse: "Tradisjonell norsk middag",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 720, protein: 45, karbohydrater: 48, fett: 40 },
            handleliste: [
                { ingrediens: "Kjøttdeig", mengde: "400g" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Melk", mengde: "1 dl" },
                { ingrediens: "Potetmel", mengde: "2 ss" },
                { ingrediens: "Oksekraft", mengde: "3 dl" },
                { ingrediens: "Poteter", mengde: "400g" }
            ],
            fremgangsmate: [
                "Bland kjøttdeig med løk og melk.",
                "Form til karbonader.",
                "Stek i panne til gjennomstekt.",
                "Lag brun saus av stekefett og kraft.",
                "Kok poteter.",
                "Server med saus og poteter."
            ]
        },
        {
            id: 34,
            navn: "Sei med bacon",
            bilde: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=800&h=600&fit=crop",
            beskrivelse: "Norsk fiskeklassiker",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 550, protein: 48, karbohydrater: 28, fett: 26 },
            handleliste: [
                { ingrediens: "Seifilet", mengde: "300g" },
                { ingrediens: "Bacon", mengde: "100g" },
                { ingrediens: "Poteter", mengde: "300g" },
                { ingrediens: "Smør", mengde: "30g" },
                { ingrediens: "Persille", mengde: "2 ss" },
                { ingrediens: "Eddik", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok potetene.",
                "Stek baconet sprøtt.",
                "Stek seien i baconfettet.",
                "Lag smørsaus med eddik.",
                "Server fisken med bacon og poteter."
            ]
        },
        {
            id: 35,
            navn: "Pasta carbonara",
            bilde: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk klassiker",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 780, protein: 42, karbohydrater: 65, fett: 40 },
            handleliste: [
                { ingrediens: "Spaghetti", mengde: "150g" },
                { ingrediens: "Guanciale/bacon", mengde: "150g" },
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Parmesan", mengde: "80g" },
                { ingrediens: "Sort pepper", mengde: "1 ts" },
                { ingrediens: "Pecorino", mengde: "30g" }
            ],
            fremgangsmate: [
                "Kok pastaen al dente.",
                "Stek guanciale sprøtt.",
                "Visp egg med ost.",
                "Bland pasta med egg-blanding.",
                "Tilsett guanciale.",
                "Server med pepper."
            ]
        },
        {
            id: 36,
            navn: "Grillet ribeye",
            bilde: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=600&fit=crop",
            beskrivelse: "Premium biff",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 820, protein: 58, karbohydrater: 20, fett: 55 },
            handleliste: [
                { ingrediens: "Ribeye", mengde: "350g" },
                { ingrediens: "Smør", mengde: "50g" },
                { ingrediens: "Hvitløk", mengde: "3 fedd" },
                { ingrediens: "Timian", mengde: "3 kvister" },
                { ingrediens: "Bakt potet", mengde: "1 stor" },
                { ingrediens: "Rømme", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Ta biffen til romtemperatur.",
                "Krydre med salt.",
                "Stek i het panne.",
                "Tilsett smør, hvitløk og timian.",
                "Øs smør over kjøttet.",
                "Hvil og server med bakt potet."
            ]
        },
        {
            id: 37,
            navn: "Kyllingvinger med hot sauce",
            bilde: "https://images.unsplash.com/photo-1527477396000-e27163b4bcd5?w=800&h=600&fit=crop",
            beskrivelse: "Amerikanske buffalo wings",
            tilberedningstid: "45 min",
            naeringsinnhold: { kalorier: 620, protein: 45, karbohydrater: 18, fett: 42 },
            handleliste: [
                { ingrediens: "Kyllingvinger", mengde: "500g" },
                { ingrediens: "Hot sauce", mengde: "1 dl" },
                { ingrediens: "Smør", mengde: "50g" },
                { ingrediens: "Selleri", mengde: "3 stenger" },
                { ingrediens: "Blåostdressing", mengde: "1 dl" },
                { ingrediens: "Hvitløkspulver", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Forvarm ovnen til 220°C.",
                "Krydre vingene.",
                "Stek i 40 minutter.",
                "Smelt smør med hot sauce.",
                "Vend vingene i sausen.",
                "Server med selleri og dressing."
            ]
        },
        {
            id: 38,
            navn: "Svinekjøtt i sur-søt saus",
            bilde: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop",
            beskrivelse: "Kinesisk favoritt",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 680, protein: 42, karbohydrater: 55, fett: 32 },
            handleliste: [
                { ingrediens: "Svinefilet", mengde: "300g" },
                { ingrediens: "Ananas", mengde: "150g" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Eddik", mengde: "2 ss" },
                { ingrediens: "Ketchup", mengde: "3 ss" }
            ],
            fremgangsmate: [
                "Skjær svinekjøttet i biter.",
                "Paner i maisenna og stek.",
                "Lag sur-søt saus av eddik og ketchup.",
                "Stek paprika og ananas.",
                "Bland alt sammen.",
                "Server med ris."
            ]
        },
        {
            id: 39,
            navn: "Fårikål",
            bilde: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop",
            beskrivelse: "Norges nasjonalrett",
            tilberedningstid: "150 min",
            naeringsinnhold: { kalorier: 580, protein: 45, karbohydrater: 28, fett: 32 },
            handleliste: [
                { ingrediens: "Lammekjøtt", mengde: "500g" },
                { ingrediens: "Kål", mengde: "500g" },
                { ingrediens: "Helpepper", mengde: "1 ss" },
                { ingrediens: "Salt", mengde: "1 ss" },
                { ingrediens: "Hvetemel", mengde: "2 ss" },
                { ingrediens: "Poteter", mengde: "400g" }
            ],
            fremgangsmate: [
                "Legg kål og kjøtt lagvis i gryte.",
                "Dryss salt og pepper mellom lagene.",
                "Hell over vann.",
                "Kok i 2-2.5 timer.",
                "Kok poteter separat.",
                "Server med kokepotetene."
            ]
        },
        {
            id: 40,
            navn: "Grillet kyllingspyd",
            bilde: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop",
            beskrivelse: "Perfekt grillmat",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 540, protein: 50, karbohydrater: 25, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "350g" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Squash", mengde: "1/2 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "2 ss" },
                { ingrediens: "Gresk krydder", mengde: "2 ts" }
            ],
            fremgangsmate: [
                "Skjær kylling og grønnsaker i biter.",
                "Mariner i olje og krydder.",
                "Tre på spyd vekselvis.",
                "Grill i 10-12 minutter.",
                "Snu underveis.",
                "Server med tzatziki."
            ]
        },
        {
            id: 41,
            navn: "Lasagne",
            bilde: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk ovnsrett",
            tilberedningstid: "75 min",
            naeringsinnhold: { kalorier: 780, protein: 48, karbohydrater: 55, fett: 42 },
            handleliste: [
                { ingrediens: "Kjøttdeig", mengde: "400g" },
                { ingrediens: "Lasagneplater", mengde: "250g" },
                { ingrediens: "Hermetiske tomater", mengde: "1 boks" },
                { ingrediens: "Hvit saus", mengde: "5 dl" },
                { ingrediens: "Revet ost", mengde: "150g" },
                { ingrediens: "Løk", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Lag kjøttsaus med deig og tomater.",
                "Lag eller kjøp hvit saus.",
                "Legg lagvis i form.",
                "Topp med ost.",
                "Stek på 180°C i 45 minutter.",
                "La hvile før servering."
            ]
        },
        {
            id: 42,
            navn: "Stekt and med appelsin",
            bilde: "https://images.unsplash.com/photo-1580554530778-ca36943571b4?w=800&h=600&fit=crop",
            beskrivelse: "Festlig andrett",
            tilberedningstid: "90 min",
            naeringsinnhold: { kalorier: 720, protein: 45, karbohydrater: 30, fett: 48 },
            handleliste: [
                { ingrediens: "Andebryst", mengde: "350g" },
                { ingrediens: "Appelsin", mengde: "2 stk" },
                { ingrediens: "Honning", mengde: "2 ss" },
                { ingrediens: "Andekraft", mengde: "2 dl" },
                { ingrediens: "Timian", mengde: "2 kvister" },
                { ingrediens: "Poteter", mengde: "300g" }
            ],
            fremgangsmate: [
                "Ritz skinnsiden på andebrystet.",
                "Stek med skinnsiden ned først.",
                "Ovnsstek til medium.",
                "Lag appelsinsaus av saft og kraft.",
                "La anden hvile.",
                "Server i skiver med saus."
            ]
        },
        {
            id: 43,
            navn: "Fiskekaker med stuede grønnsaker",
            bilde: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&h=600&fit=crop",
            beskrivelse: "Tradisjonell norsk rett",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 520, protein: 38, karbohydrater: 42, fett: 22 },
            handleliste: [
                { ingrediens: "Fiskekaker", mengde: "4 stk" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Erter", mengde: "1 dl" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Smør", mengde: "30g" },
                { ingrediens: "Hvetemel", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek fiskekakene.",
                "Kok gulrøtter i terninger.",
                "Lag hvit saus.",
                "Bland inn grønnsaker.",
                "Server fiskekaker med grønnsaker."
            ]
        },
        {
            id: 44,
            navn: "Shepherds pie",
            bilde: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=600&fit=crop",
            beskrivelse: "Britisk comfort food",
            tilberedningstid: "60 min",
            naeringsinnhold: { kalorier: 680, protein: 42, karbohydrater: 52, fett: 34 },
            handleliste: [
                { ingrediens: "Lammekjøttdeig", mengde: "400g" },
                { ingrediens: "Poteter", mengde: "600g" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Erter", mengde: "1 dl" },
                { ingrediens: "Lammekraft", mengde: "2 dl" }
            ],
            fremgangsmate: [
                "Brun kjøttdeigen med grønnsaker.",
                "Tilsett kraft og la småkoke.",
                "Kok og mos potetene.",
                "Legg kjøttsausen i form.",
                "Topp med potetmos.",
                "Gratiner til gyllen."
            ]
        },
        {
            id: 45,
            navn: "Kylling cordon bleu",
            bilde: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop",
            beskrivelse: "Fylt kyllingbryst",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 720, protein: 55, karbohydrater: 28, fett: 42 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "300g" },
                { ingrediens: "Skinke", mengde: "4 skiver" },
                { ingrediens: "Sveitserost", mengde: "80g" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Brødsmuler", mengde: "100g" },
                { ingrediens: "Salat", mengde: "100g" }
            ],
            fremgangsmate: [
                "Lag lomme i kyllingbrystet.",
                "Fyll med skinke og ost.",
                "Paner i egg og brødsmuler.",
                "Stek i 8-10 min per side.",
                "Server med frisk salat."
            ]
        },
        {
            id: 46,
            navn: "Ribbe med surkål",
            bilde: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop",
            beskrivelse: "Norsk juleklassiker",
            tilberedningstid: "180 min",
            naeringsinnhold: { kalorier: 850, protein: 45, karbohydrater: 35, fett: 60 },
            handleliste: [
                { ingrediens: "Svineribbe", mengde: "600g" },
                { ingrediens: "Surkål", mengde: "300g" },
                { ingrediens: "Medisterpølse", mengde: "150g" },
                { ingrediens: "Poteter", mengde: "400g" },
                { ingrediens: "Tyttebær", mengde: "2 ss" },
                { ingrediens: "Salt", mengde: "rikelig" }
            ],
            fremgangsmate: [
                "Ritz svoren og gni inn salt.",
                "Stek på 220°C i 30 min.",
                "Senk til 160°C og stek i 2 timer.",
                "Øk til 220°C for sprø svor.",
                "Varm surkål og stek pølse.",
                "Server med tilbehør."
            ]
        },
        {
            id: 47,
            navn: "Torsk med sandefjordsmør",
            bilde: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop",
            beskrivelse: "Norsk fiskefinesse",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 580, protein: 42, karbohydrater: 25, fett: 35 },
            handleliste: [
                { ingrediens: "Torskefilet", mengde: "300g" },
                { ingrediens: "Smør", mengde: "100g" },
                { ingrediens: "Fløte", mengde: "1 dl" },
                { ingrediens: "Persille", mengde: "3 ss" },
                { ingrediens: "Reker", mengde: "100g" },
                { ingrediens: "Poteter", mengde: "300g" }
            ],
            fremgangsmate: [
                "Pocher torsken forsiktig.",
                "Smelt smør og tilsett fløte.",
                "Kok inn til ønsket konsistens.",
                "Tilsett persille og reker.",
                "Kok poteter.",
                "Server fisken med smøret."
            ]
        },
        {
            id: 48,
            navn: "Marinert flanksteak",
            bilde: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=600&fit=crop",
            beskrivelse: "Grillmesterens favoritt",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 640, protein: 52, karbohydrater: 20, fett: 38 },
            handleliste: [
                { ingrediens: "Flanksteak", mengde: "350g" },
                { ingrediens: "Soyasaus", mengde: "3 ss" },
                { ingrediens: "Lime", mengde: "2 stk" },
                { ingrediens: "Hvitløk", mengde: "4 fedd" },
                { ingrediens: "Koriander", mengde: "en håndfull" },
                { ingrediens: "Chili", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Bland marinade av soya, lime og hvitløk.",
                "Mariner kjøttet i 30 minutter.",
                "Grill på høy varme, 4-5 min per side.",
                "La hvile i 10 minutter.",
                "Skjær mot fibrene.",
                "Server med koriander."
            ]
        },
        {
            id: 49,
            navn: "Kylling kung pao",
            bilde: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&h=600&fit=crop",
            beskrivelse: "Kinesisk wokrett",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 620, protein: 48, karbohydrater: 38, fett: 32 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "300g" },
                { ingrediens: "Peanøtter", mengde: "50g" },
                { ingrediens: "Tørkede chili", mengde: "4 stk" },
                { ingrediens: "Vårløk", mengde: "3 stk" },
                { ingrediens: "Soyasaus", mengde: "3 ss" },
                { ingrediens: "Ris", mengde: "100g" }
            ],
            fremgangsmate: [
                "Skjær kyllingen i biter.",
                "Wok kyllingen raskt.",
                "Tilsett chili og peanøtter.",
                "Smak til med soyasaus.",
                "Tilsett vårløk.",
                "Server med ris."
            ]
        },
        {
            id: 50,
            navn: "Grillspyd med biff og grønnsaker",
            bilde: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop",
            beskrivelse: "Fargerikt grillmåltid",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 580, protein: 48, karbohydrater: 22, fett: 32 },
            handleliste: [
                { ingrediens: "Biff", mengde: "300g" },
                { ingrediens: "Paprika", mengde: "2 stk" },
                { ingrediens: "Squash", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "3 ss" },
                { ingrediens: "Urtesmør", mengde: "50g" }
            ],
            fremgangsmate: [
                "Skjær biff og grønnsaker i biter.",
                "Mariner i olje og krydder.",
                "Tre vekselvis på spyd.",
                "Grill i 10-12 minutter.",
                "Server med urtesmør."
            ]
        }
    ],

    gaNedIVekt: [
        {
            id: 1,
            navn: "Kylling- og grønnsakssuppe",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Lett og mettende suppe",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 320, protein: 35, karbohydrater: 18, fett: 10 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Sellerirot", mengde: "100g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Purre", mengde: "1 stk" },
                { ingrediens: "Kyllingkraft", mengde: "5 dl" },
                { ingrediens: "Persille", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Skjær kyllingen i terninger.",
                "Kok opp kraften med grønnsaker.",
                "Tilsett kyllingen.",
                "Småkok i 15 minutter.",
                "Server med persille."
            ]
        },
        {
            id: 2,
            navn: "Torsk i folie",
            bilde: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop",
            beskrivelse: "Mager fisk med grønnsaker",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 280, protein: 38, karbohydrater: 12, fett: 8 },
            handleliste: [
                { ingrediens: "Torsk", mengde: "200g" },
                { ingrediens: "Tomat", mengde: "2 stk" },
                { ingrediens: "Squash", mengde: "1/2 stk" },
                { ingrediens: "Sitron", mengde: "1/2 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Urter", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Legg fisk og grønnsaker i folie.",
                "Krydre og lukk pakken.",
                "Stek på 200°C i 20 minutter.",
                "Server rett fra folien."
            ]
        },
        {
            id: 3,
            navn: "Salat med kylling og feta",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Frisk og proteinrik salat",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 380, protein: 40, karbohydrater: 10, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Blandet salat", mengde: "150g" },
                { ingrediens: "Fetaost", mengde: "50g" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kyllingen og skjær i skiver.",
                "Bland salat, tomater og agurk.",
                "Topp med kylling og feta.",
                "Dryss over olivenolje."
            ]
        },
        {
            id: 4,
            navn: "Blomkålris med scampi",
            bilde: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&h=600&fit=crop",
            beskrivelse: "Lavkarbo alternativ",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 290, protein: 32, karbohydrater: 8, fett: 14 },
            handleliste: [
                { ingrediens: "Scampi", mengde: "200g" },
                { ingrediens: "Blomkål", mengde: "300g" },
                { ingrediens: "Hvitløk", mengde: "3 fedd" },
                { ingrediens: "Chili", mengde: "1 stk" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Koriander", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Riv blomkålen til ris.",
                "Stek scampien raskt.",
                "Wok blomkålrisen.",
                "Tilsett hvitløk og chili.",
                "Server med lime og koriander."
            ]
        },
        {
            id: 5,
            navn: "Omelett med spinat og sopp",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Enkel lavkalorirett",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 350, protein: 28, karbohydrater: 6, fett: 24 },
            handleliste: [
                { ingrediens: "Egg", mengde: "4 stk" },
                { ingrediens: "Spinat", mengde: "100g" },
                { ingrediens: "Champignon", mengde: "100g" },
                { ingrediens: "Smør", mengde: "15g" },
                { ingrediens: "Parmesan", mengde: "30g" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Stek sopp og spinat.",
                "Visp eggene.",
                "Stek omeletten.",
                "Fyll med grønnsaker.",
                "Brett sammen og server."
            ]
        },
        {
            id: 6,
            navn: "Squashpasta med kylling",
            bilde: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=800&h=600&fit=crop",
            beskrivelse: "Lavkarbo pasta",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 340, protein: 38, karbohydrater: 12, fett: 16 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Squash", mengde: "2 stk" },
                { ingrediens: "Cherrytomater", mengde: "150g" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Basilikum", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Lag squashnudler med spiralisator.",
                "Stek kyllingen i strimler.",
                "Stek tomater og hvitløk.",
                "Varm squashnudlene.",
                "Bland sammen med basilikum."
            ]
        },
        {
            id: 7,
            navn: "Sei i curry",
            bilde: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop",
            beskrivelse: "Smakfull fiskemiddag",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 310, protein: 36, karbohydrater: 14, fett: 12 },
            handleliste: [
                { ingrediens: "Sei", mengde: "250g" },
                { ingrediens: "Blomkål", mengde: "250g" },
                { ingrediens: "Lett kokosmelk", mengde: "2 dl" },
                { ingrediens: "Currypaste", mengde: "2 ss" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Koriander", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Fres løk og currypaste.",
                "Tilsett kokosmelk.",
                "Kok blomkål i sausen.",
                "Legg i fisken forsiktig.",
                "Småkok til fisken er ferdig."
            ]
        },
        {
            id: 8,
            navn: "Reker i hvitløk",
            bilde: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop",
            beskrivelse: "Rask og lett middag",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 280, protein: 32, karbohydrater: 8, fett: 14 },
            handleliste: [
                { ingrediens: "Reker", mengde: "250g" },
                { ingrediens: "Hvitløk", mengde: "4 fedd" },
                { ingrediens: "Blandet salat", mengde: "150g" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek hvitløk i olje.",
                "Tilsett reker og stek.",
                "Press over sitronsaft.",
                "Server over frisk salat."
            ]
        },
        {
            id: 9,
            navn: "Stuffet paprika med kalkun",
            bilde: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop",
            beskrivelse: "Fargerik lavkalorirett",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 330, protein: 35, karbohydrater: 18, fett: 12 },
            handleliste: [
                { ingrediens: "Paprika", mengde: "2 stk" },
                { ingrediens: "Kalkundeig", mengde: "250g" },
                { ingrediens: "Løk", mengde: "1/2 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Hermetiske tomater", mengde: "1/2 boks" },
                { ingrediens: "Mager ost", mengde: "50g" }
            ],
            fremgangsmate: [
                "Halver paprikaene.",
                "Brun kalkundeigen.",
                "Tilsett tomat og krydder.",
                "Fyll paprikaene.",
                "Gratiner med ost."
            ]
        },
        {
            id: 10,
            navn: "Asiatisk kyllingsuppe",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Varmende suppe",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 290, protein: 34, karbohydrater: 15, fett: 10 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Glassnudler", mengde: "50g" },
                { ingrediens: "Shiitakesopp", mengde: "100g" },
                { ingrediens: "Ingefær", mengde: "2 cm" },
                { ingrediens: "Kyllingkraft", mengde: "6 dl" },
                { ingrediens: "Soyasaus", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Kok kraften med ingefær.",
                "Tilsett kylling og sopp.",
                "Kok glassnudlene.",
                "Smak til med soyasaus.",
                "Server varm."
            ]
        },
        {
            id: 11,
            navn: "Gresk salat med kylling",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Middelhavsinspirert",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 360, protein: 38, karbohydrater: 12, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Agurk", mengde: "1 stk" },
                { ingrediens: "Tomat", mengde: "2 stk" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Fetaost", mengde: "50g" },
                { ingrediens: "Oliven", mengde: "30g" }
            ],
            fremgangsmate: [
                "Grill kyllingen.",
                "Skjær grønnsaker i grove biter.",
                "Bland i en bolle.",
                "Topp med kylling og feta.",
                "Dryss over olivenolje."
            ]
        },
        {
            id: 12,
            navn: "Dampet laks med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop",
            beskrivelse: "Sunn tilberedning",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 350, protein: 35, karbohydrater: 10, fett: 18 },
            handleliste: [
                { ingrediens: "Laks", mengde: "200g" },
                { ingrediens: "Brokkoli", mengde: "150g" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Sukkererter", mengde: "100g" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Dill", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Damp laksen i 8 minutter.",
                "Tilsett grønnsakene.",
                "Damp i 4-5 minutter til.",
                "Server med sitron og dill."
            ]
        },
        {
            id: 13,
            navn: "Zucchininudler med kjøttdeig",
            bilde: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=800&h=600&fit=crop",
            beskrivelse: "Lavkarbo bolognese",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 380, protein: 35, karbohydrater: 14, fett: 20 },
            handleliste: [
                { ingrediens: "Mager kjøttdeig", mengde: "250g" },
                { ingrediens: "Zucchini", mengde: "2 stk" },
                { ingrediens: "Hermetiske tomater", mengde: "1 boks" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Italienske urter", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Lag zucchininudler.",
                "Brun kjøttdeigen.",
                "Tilsett tomat og urter.",
                "Småkok i 15 minutter.",
                "Server over nudlene."
            ]
        },
        {
            id: 14,
            navn: "Linsesuppe med spinat",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Mettende vegetarisk",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 320, protein: 22, karbohydrater: 38, fett: 8 },
            handleliste: [
                { ingrediens: "Røde linser", mengde: "150g" },
                { ingrediens: "Spinat", mengde: "150g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Grønnsakkraft", mengde: "6 dl" },
                { ingrediens: "Spisskummen", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Fres løk og gulrot.",
                "Tilsett linser og kraft.",
                "Kok i 20-25 minutter.",
                "Tilsett spinat.",
                "Smak til med krydder."
            ]
        },
        {
            id: 15,
            navn: "Kyllingspyd med tzatziki",
            bilde: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=800&h=600&fit=crop",
            beskrivelse: "Gresk-inspirert",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 340, protein: 40, karbohydrater: 10, fett: 15 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "300g" },
                { ingrediens: "Yoghurt", mengde: "2 dl" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Skjær kylling i terninger.",
                "Tre på spyd med grønnsaker.",
                "Grill i 10-12 minutter.",
                "Lag tzatziki av yoghurt og agurk.",
                "Server sammen."
            ]
        },
        {
            id: 16,
            navn: "Kyllingbryst med brokkoli",
            bilde: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og sunn",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 320, protein: 42, karbohydrater: 12, fett: 12 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Brokkoli", mengde: "300g" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Sitron", mengde: "1/2 stk" },
                { ingrediens: "Chiliflak", mengde: "1/2 ts" }
            ],
            fremgangsmate: [
                "Stek kyllingen i 6-7 min per side.",
                "Dampkok brokkolien.",
                "Stek hvitløk i olje.",
                "Bland brokkoli med hvitløkolje.",
                "Server med sitronsaft."
            ]
        },
        {
            id: 17,
            navn: "Egg- og grønnsakswrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Lett og mettende",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 310, protein: 22, karbohydrater: 28, fett: 14 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Fullkorns tortilla", mengde: "2 stk" },
                { ingrediens: "Paprika", mengde: "1/2 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Avokado", mengde: "1/4 stk" }
            ],
            fremgangsmate: [
                "Lag eggerøre.",
                "Varm tortillaene.",
                "Fyll med egg og grønnsaker.",
                "Rull sammen.",
                "Server umiddelbart."
            ]
        },
        {
            id: 18,
            navn: "Hvit fisk med tomat og kapers",
            bilde: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop",
            beskrivelse: "Middelhavssmak",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 290, protein: 38, karbohydrater: 10, fett: 10 },
            handleliste: [
                { ingrediens: "Hvit fisk", mengde: "250g" },
                { ingrediens: "Cherrytomater", mengde: "200g" },
                { ingrediens: "Kapers", mengde: "2 ss" },
                { ingrediens: "Oliven", mengde: "30g" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Basilikum", mengde: "en håndfull" }
            ],
            fremgangsmate: [
                "Stek fisken lett.",
                "Stek tomater og hvitløk.",
                "Tilsett kapers og oliven.",
                "Legg fisken i sausen.",
                "Server med basilikum."
            ]
        },
        {
            id: 19,
            navn: "Thai kyllingsuppe",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Tom Kha Gai",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 320, protein: 32, karbohydrater: 12, fett: 16 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Lett kokosmelk", mengde: "2 dl" },
                { ingrediens: "Kyllingkraft", mengde: "4 dl" },
                { ingrediens: "Galangal/ingefær", mengde: "2 cm" },
                { ingrediens: "Sitrongress", mengde: "2 stilker" },
                { ingrediens: "Sopp", mengde: "100g" }
            ],
            fremgangsmate: [
                "Kok kraft med sitrongress og ingefær.",
                "Tilsett kokosmelk.",
                "Skjær og tilsett kylling.",
                "Kok til kyllingen er ferdig.",
                "Smak til med lime og fisksaus."
            ]
        },
        {
            id: 20,
            navn: "Bakt søtpotet med cottage cheese",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Enkel vegetarrett",
            tilberedningstid: "50 min",
            naeringsinnhold: { kalorier: 340, protein: 20, karbohydrater: 45, fett: 8 },
            handleliste: [
                { ingrediens: "Søtpotet", mengde: "1 stor" },
                { ingrediens: "Cottage cheese", mengde: "150g" },
                { ingrediens: "Vårløk", mengde: "2 stk" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Sort pepper", mengde: "etter smak" },
                { ingrediens: "Gressløk", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Bak søtpoteten på 200°C i 45 min.",
                "Del og mos innmaten lett.",
                "Topp med cottage cheese.",
                "Tilsett vårløk og tomater.",
                "Krydre og server."
            ]
        },
        {
            id: 21,
            navn: "Kylling stir-fry",
            bilde: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop",
            beskrivelse: "Rask wokrett",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 340, protein: 38, karbohydrater: 18, fett: 12 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Wokgrønnsaker", mengde: "300g" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Ingefær", mengde: "1 ss" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Sesamolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Skjær kyllingen i strimler.",
                "Wok på høy varme.",
                "Tilsett grønnsaker.",
                "Smak til med soya og ingefær.",
                "Server umiddelbart."
            ]
        },
        {
            id: 22,
            navn: "Gresk yoghurt med agurksalat",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Lett sommerrett",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 280, protein: 25, karbohydrater: 15, fett: 14 },
            handleliste: [
                { ingrediens: "Gresk yoghurt", mengde: "200g" },
                { ingrediens: "Agurk", mengde: "1 stk" },
                { ingrediens: "Tomat", mengde: "2 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Mynte", mengde: "2 ss" },
                { ingrediens: "Valnøtter", mengde: "30g" }
            ],
            fremgangsmate: [
                "Skjær agurk og tomat.",
                "Bland med yoghurt.",
                "Tilsett mynte og valnøtter.",
                "Dryss over olivenolje.",
                "Server kjølig."
            ]
        },
        {
            id: 23,
            navn: "Fylt squash",
            bilde: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=800&h=600&fit=crop",
            beskrivelse: "Vegetarisk favoritt",
            tilberedningstid: "45 min",
            naeringsinnhold: { kalorier: 320, protein: 22, karbohydrater: 28, fett: 14 },
            handleliste: [
                { ingrediens: "Squash", mengde: "2 stk" },
                { ingrediens: "Quinoa", mengde: "80g" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Fetaost", mengde: "50g" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Pinjekjerner", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Halver squashen og hul ut.",
                "Kok quinoa.",
                "Bland med tomater og spinat.",
                "Fyll squashen.",
                "Gratiner med feta."
            ]
        },
        {
            id: 24,
            navn: "Laks poke bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Hawaiisk inspirert",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 380, protein: 32, karbohydrater: 35, fett: 14 },
            handleliste: [
                { ingrediens: "Fersk laks", mengde: "150g" },
                { ingrediens: "Sushiris", mengde: "80g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Edamame", mengde: "50g" },
                { ingrediens: "Soyasaus", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Kok risen.",
                "Skjær laksen i terninger.",
                "Mariner i soya.",
                "Arranger alt i en bolle.",
                "Server med sesamfrø."
            ]
        },
        {
            id: 25,
            navn: "Kyllingburger uten brød",
            bilde: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
            beskrivelse: "Lavkarbo burger",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 350, protein: 40, karbohydrater: 8, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingkjøttdeig", mengde: "250g" },
                { ingrediens: "Salat", mengde: "4 store blader" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1/2 stk" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Sennep", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Form kjøttdeigen til burgere.",
                "Stek i 5-6 min per side.",
                "Bruk salatblader som brød.",
                "Fyll med burger og topping.",
                "Server umiddelbart."
            ]
        },
        {
            id: 26,
            navn: "Reke- og avokadosalat",
            bilde: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            beskrivelse: "Elegant og lett",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 320, protein: 28, karbohydrater: 8, fett: 20 },
            handleliste: [
                { ingrediens: "Reker", mengde: "200g" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Blandet salat", mengde: "100g" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Koriander", mengde: "2 ss" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Skjær avokado i biter.",
                "Bland med reker.",
                "Tilsett salat og koriander.",
                "Dryss over lime og olje.",
                "Server straks."
            ]
        },
        {
            id: 27,
            navn: "Byggotto med sopp",
            bilde: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop",
            beskrivelse: "Sunn risotto-variant",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 350, protein: 18, karbohydrater: 52, fett: 8 },
            handleliste: [
                { ingrediens: "Bygggryn", mengde: "100g" },
                { ingrediens: "Sopp", mengde: "200g" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Grønnsakkraft", mengde: "5 dl" },
                { ingrediens: "Parmesan", mengde: "30g" }
            ],
            fremgangsmate: [
                "Fres løk og sopp.",
                "Tilsett bygggryn.",
                "Hell i kraft litt etter litt.",
                "Rør ofte i 30 minutter.",
                "Rør inn parmesan."
            ]
        },
        {
            id: 28,
            navn: "Sitronkylling med grønne bønner",
            bilde: "https://images.unsplash.com/photo-1598103442097-8b74df4b68aa?w=800&h=600&fit=crop",
            beskrivelse: "Frisk og lett",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 340, protein: 42, karbohydrater: 12, fett: 14 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Grønne bønner", mengde: "200g" },
                { ingrediens: "Sitron", mengde: "2 stk" },
                { ingrediens: "Hvitløk", mengde: "3 fedd" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Timian", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Mariner kyllingen i sitron og hvitløk.",
                "Stek kyllingen ferdig.",
                "Dampkok bønnene.",
                "Lag sitronsaus av stekeskyetet.",
                "Server sammen."
            ]
        },
        {
            id: 29,
            navn: "Tomatsuppe med basilikum",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk lett suppe",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 180, protein: 6, karbohydrater: 22, fett: 8 },
            handleliste: [
                { ingrediens: "Hermetiske tomater", mengde: "2 bokser" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "3 fedd" },
                { ingrediens: "Grønnsakkraft", mengde: "3 dl" },
                { ingrediens: "Basilikum", mengde: "en håndfull" },
                { ingrediens: "Olivenolje", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Fres løk og hvitløk.",
                "Tilsett tomater og kraft.",
                "Kok i 20 minutter.",
                "Mos til jevn suppe.",
                "Server med basilikum."
            ]
        },
        {
            id: 30,
            navn: "Egg benedict light",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Klassiker i lettere versjon",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 320, protein: 22, karbohydrater: 18, fett: 18 },
            handleliste: [
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Engelsk muffin", mengde: "1 stk" },
                { ingrediens: "Røkelaks", mengde: "50g" },
                { ingrediens: "Yoghurt", mengde: "3 ss" },
                { ingrediens: "Sennep", mengde: "1 ts" },
                { ingrediens: "Sitron", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Pocher eggene.",
                "Rist muffinsene.",
                "Lag saus av yoghurt og sennep.",
                "Legg laks og egg på muffins.",
                "Drypp over saus."
            ]
        },
        {
            id: 31,
            navn: "Grillet kylling Caesar",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Lett versjon av klassikeren",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 360, protein: 40, karbohydrater: 12, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Romaine salat", mengde: "1 hode" },
                { ingrediens: "Parmesan", mengde: "30g" },
                { ingrediens: "Yoghurt", mengde: "3 ss" },
                { ingrediens: "Ansjos", mengde: "2 stk" },
                { ingrediens: "Sitron", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Grill kyllingen.",
                "Lag dressing av yoghurt og ansjos.",
                "Riv salaten.",
                "Skjær kyllingen i skiver.",
                "Bland og server med parmesan."
            ]
        },
        {
            id: 32,
            navn: "Kokt torsk med gulrot",
            bilde: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop",
            beskrivelse: "Enkel hverdagsmat",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 280, protein: 38, karbohydrater: 18, fett: 6 },
            handleliste: [
                { ingrediens: "Torsk", mengde: "250g" },
                { ingrediens: "Gulrot", mengde: "3 stk" },
                { ingrediens: "Poteter", mengde: "200g" },
                { ingrediens: "Smør", mengde: "10g" },
                { ingrediens: "Persille", mengde: "2 ss" },
                { ingrediens: "Eddik", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok poteter og gulrøtter.",
                "Pocher torsken forsiktig.",
                "Smelt smør med eddik.",
                "Server fisken med grønnsaker.",
                "Drypp over smør."
            ]
        },
        {
            id: 33,
            navn: "Vietnamesisk pho",
            bilde: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&h=600&fit=crop",
            beskrivelse: "Aromatisk nudelsuppe",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 310, protein: 28, karbohydrater: 32, fett: 8 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Risnudler", mengde: "80g" },
                { ingrediens: "Kyllingkraft", mengde: "6 dl" },
                { ingrediens: "Stjerneanis", mengde: "2 stk" },
                { ingrediens: "Bønnespirer", mengde: "100g" },
                { ingrediens: "Lime", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Kok kraft med stjerneanis.",
                "Tilsett kylling og kok.",
                "Kok nudlene separat.",
                "Fordel nudler i boller.",
                "Hell over kraft og topp med bønnespirer."
            ]
        },
        {
            id: 34,
            navn: "Frittata med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk omelett",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 320, protein: 24, karbohydrater: 10, fett: 22 },
            handleliste: [
                { ingrediens: "Egg", mengde: "5 stk" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1/2 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Fetaost", mengde: "30g" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek grønnsakene i ovnssikker panne.",
                "Hell over vispede egg.",
                "Stek til bunnen er satt.",
                "Gratiner i ovnen til ferdig.",
                "Server i båter."
            ]
        },
        {
            id: 35,
            navn: "Kylling med spinat og soltørket tomat",
            bilde: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop",
            beskrivelse: "Middelhavssmak",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 360, protein: 42, karbohydrater: 8, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Spinat", mengde: "150g" },
                { ingrediens: "Soltørket tomat", mengde: "50g" },
                { ingrediens: "Hvitløk", mengde: "3 fedd" },
                { ingrediens: "Fløte", mengde: "1 dl" },
                { ingrediens: "Parmesan", mengde: "20g" }
            ],
            fremgangsmate: [
                "Stek kyllingen ferdig.",
                "Fres hvitløk og tomat.",
                "Tilsett spinat og fløte.",
                "La spinaten falle sammen.",
                "Server kyllingen med sausen."
            ]
        },
        {
            id: 36,
            navn: "Rå laksetartar",
            bilde: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop",
            beskrivelse: "Elegant forrett eller lett middag",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 280, protein: 28, karbohydrater: 6, fett: 16 },
            handleliste: [
                { ingrediens: "Fersk laks", mengde: "200g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Sjalottløk", mengde: "1 stk" },
                { ingrediens: "Kapers", mengde: "1 ss" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Skjær laksen i små terninger.",
                "Finhakk sjalottløk og kapers.",
                "Bland forsiktig sammen.",
                "Smak til med sitron og olje.",
                "Server med avokado."
            ]
        },
        {
            id: 37,
            navn: "Grønnsakssuppe med kylling",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Hjemmelaget og næringsrik",
            tilberedningstid: "40 min",
            naeringsinnhold: { kalorier: 280, protein: 30, karbohydrater: 22, fett: 8 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Poteter", mengde: "150g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Selleri", mengde: "2 stenger" },
                { ingrediens: "Kyllingkraft", mengde: "8 dl" },
                { ingrediens: "Timian", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok kraft med grønnsaker.",
                "Tilsett kylling i biter.",
                "Småkok i 20 minutter.",
                "Smak til med timian.",
                "Server varm."
            ]
        },
        {
            id: 38,
            navn: "Edamame med chili og lime",
            bilde: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&h=600&fit=crop",
            beskrivelse: "Asiatisk snack/forrett",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 220, protein: 18, karbohydrater: 14, fett: 10 },
            handleliste: [
                { ingrediens: "Edamame", mengde: "300g" },
                { ingrediens: "Chiliflak", mengde: "1 ts" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Havsalt", mengde: "1 ts" },
                { ingrediens: "Sesamolje", mengde: "1 ts" },
                { ingrediens: "Hvitløk", mengde: "1 fedd" }
            ],
            fremgangsmate: [
                "Kok edamame i 5 minutter.",
                "Bland med chili og presset hvitløk.",
                "Tilsett sesamolje.",
                "Press over lime.",
                "Dryss med salt."
            ]
        },
        {
            id: 39,
            navn: "Salat niçoise",
            bilde: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            beskrivelse: "Fransk klassiker",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 380, protein: 32, karbohydrater: 18, fett: 22 },
            handleliste: [
                { ingrediens: "Tunfisk", mengde: "150g" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Grønne bønner", mengde: "100g" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Oliven", mengde: "30g" },
                { ingrediens: "Olivenolje", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Hardkok eggene.",
                "Dampkok bønnene.",
                "Arranger salat, tomater og bønner.",
                "Topp med tunfisk, egg og oliven.",
                "Dryss over olje."
            ]
        },
        {
            id: 40,
            navn: "Kylling med mango salsa",
            bilde: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop",
            beskrivelse: "Frisk og eksotisk",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 340, protein: 38, karbohydrater: 22, fett: 10 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Mango", mengde: "1 stk" },
                { ingrediens: "Rødløk", mengde: "1/4 stk" },
                { ingrediens: "Koriander", mengde: "2 ss" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Jalapeño", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Grill eller stek kyllingen.",
                "Skjær mango og løk i terninger.",
                "Bland med koriander og lime.",
                "Finhakk jalapeño og tilsett.",
                "Server kyllingen med salsa."
            ]
        },
        {
            id: 41,
            navn: "Bakt aubergine med tomat",
            bilde: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop",
            beskrivelse: "Vegetarisk middelhavsrett",
            tilberedningstid: "45 min",
            naeringsinnhold: { kalorier: 260, protein: 12, karbohydrater: 28, fett: 12 },
            handleliste: [
                { ingrediens: "Aubergine", mengde: "1 stor" },
                { ingrediens: "Hermetiske tomater", mengde: "1 boks" },
                { ingrediens: "Hvitløk", mengde: "4 fedd" },
                { ingrediens: "Fetaost", mengde: "50g" },
                { ingrediens: "Oregano", mengde: "1 ts" },
                { ingrediens: "Olivenolje", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Del auberginen og ritz.",
                "Pensl med olje og bak i 25 min.",
                "Lag tomatsaus med hvitløk.",
                "Hell saus over auberginen.",
                "Topp med feta og gratiner."
            ]
        },
        {
            id: 42,
            navn: "Sashimi med ingefær",
            bilde: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&h=600&fit=crop",
            beskrivelse: "Japansk råfisk",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 240, protein: 35, karbohydrater: 6, fett: 8 },
            handleliste: [
                { ingrediens: "Sashimi-kvalitet fisk", mengde: "200g" },
                { ingrediens: "Syltet ingefær", mengde: "30g" },
                { ingrediens: "Wasabi", mengde: "1 ts" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Reddik", mengde: "50g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Skjær fisken i tynne skiver.",
                "Arranger på fat.",
                "Server med ingefær og wasabi.",
                "Ha soya i en liten skål.",
                "Pynt med reddik og agurk."
            ]
        },
        {
            id: 43,
            navn: "Kylling med pestosaus",
            bilde: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk hverdagsrett",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 380, protein: 40, karbohydrater: 6, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Pesto", mengde: "3 ss" },
                { ingrediens: "Cherrytomater", mengde: "150g" },
                { ingrediens: "Ruccola", mengde: "50g" },
                { ingrediens: "Pinjekjerner", mengde: "2 ss" },
                { ingrediens: "Parmesan", mengde: "20g" }
            ],
            fremgangsmate: [
                "Stek kyllingen ferdig.",
                "Halvér tomatene og stek lett.",
                "Smør pesto over kyllingen.",
                "Server på ruccola.",
                "Topp med pinjekjerner og parmesan."
            ]
        },
        {
            id: 44,
            navn: "Grillet sei med urter",
            bilde: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og sunn fisk",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 260, protein: 40, karbohydrater: 4, fett: 10 },
            handleliste: [
                { ingrediens: "Seifilet", mengde: "250g" },
                { ingrediens: "Persille", mengde: "2 ss" },
                { ingrediens: "Dill", mengde: "2 ss" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" }
            ],
            fremgangsmate: [
                "Bland urter med olje og hvitløk.",
                "Krydre fisken.",
                "Grill i 4-5 min per side.",
                "Press over sitron.",
                "Server umiddelbart."
            ]
        },
        {
            id: 45,
            navn: "Kaldskål med bær",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Dansk sommerklassiker",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 220, protein: 15, karbohydrater: 28, fett: 6 },
            handleliste: [
                { ingrediens: "Kefir", mengde: "3 dl" },
                { ingrediens: "Yoghurt", mengde: "1 dl" },
                { ingrediens: "Jordbær", mengde: "100g" },
                { ingrediens: "Blåbær", mengde: "50g" },
                { ingrediens: "Honning", mengde: "1 ss" },
                { ingrediens: "Vanilje", mengde: "1/2 ts" }
            ],
            fremgangsmate: [
                "Bland kefir og yoghurt.",
                "Tilsett honning og vanilje.",
                "Ha i bær.",
                "Server kaldt.",
                "Kan toppes med knekkebrød."
            ]
        },
        {
            id: 46,
            navn: "Grillet kyllinglår med salat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Saftig kylling med frisk salat",
            tilberedningstid: "35 min",
            naeringsinnhold: { kalorier: 380, protein: 38, karbohydrater: 10, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllinglår", mengde: "300g" },
                { ingrediens: "Blandet salat", mengde: "150g" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "2 ss" },
                { ingrediens: "Balsamico", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Krydre kyllinglårene.",
                "Grill i 25-30 minutter.",
                "Bland salat med grønnsaker.",
                "Lag vinaigrette av olje og balsamico.",
                "Server kyllingen med salaten."
            ]
        },
        {
            id: 47,
            navn: "Gazpacho",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Kald spansk suppe",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 150, protein: 4, karbohydrater: 18, fett: 8 },
            handleliste: [
                { ingrediens: "Tomater", mengde: "500g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Paprika", mengde: "1/2 stk" },
                { ingrediens: "Hvitløk", mengde: "1 fedd" },
                { ingrediens: "Olivenolje", mengde: "2 ss" },
                { ingrediens: "Sherry eddik", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Grovhakk alle grønnsakene.",
                "Blend til jevn suppe.",
                "Tilsett olje og eddik.",
                "Smak til med salt.",
                "Server iskald."
            ]
        },
        {
            id: 48,
            navn: "Kamskjell med ertepur",
            bilde: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&h=600&fit=crop",
            beskrivelse: "Elegant sjømat",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 280, protein: 28, karbohydrater: 18, fett: 10 },
            handleliste: [
                { ingrediens: "Kamskjell", mengde: "200g" },
                { ingrediens: "Erter", mengde: "150g" },
                { ingrediens: "Mynte", mengde: "2 ss" },
                { ingrediens: "Smør", mengde: "20g" },
                { ingrediens: "Sitron", mengde: "1/2 stk" },
                { ingrediens: "Bacon", mengde: "2 skiver" }
            ],
            fremgangsmate: [
                "Kok og mos ertene med mynte.",
                "Stek baconet sprøtt.",
                "Stek kamskjellene 1-2 min per side.",
                "Legg ertepur på tallerkenen.",
                "Topp med kamskjell og bacon."
            ]
        },
        {
            id: 49,
            navn: "Kylling shawarma bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Midtøsten-inspirert",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 380, protein: 38, karbohydrater: 28, fett: 14 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Hummus", mengde: "3 ss" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Rødløk", mengde: "1/4 stk" },
                { ingrediens: "Shawarma-krydder", mengde: "2 ts" }
            ],
            fremgangsmate: [
                "Krydre kyllingen med shawarma.",
                "Stek i strimler.",
                "Skjær grønnsakene.",
                "Arranger alt i en bolle.",
                "Topp med hummus."
            ]
        },
        {
            id: 50,
            navn: "Grillet laks med asparges",
            bilde: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop",
            beskrivelse: "Elegant og enkelt",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 380, protein: 35, karbohydrater: 8, fett: 24 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Asparges", mengde: "200g" },
                { ingrediens: "Sitron", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "2 ss" },
                { ingrediens: "Dill", mengde: "2 ss" },
                { ingrediens: "Kapers", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Krydre laksen.",
                "Grill i 4-5 min per side.",
                "Grill aspargesen.",
                "Lag dressing av olje, sitron og kapers.",
                "Server med dill på toppen."
            ]
        }
    ]
};

// ==========================================
// Måltidstyper og fordeling
// ==========================================

const MAALTIDS_FORDELING = { frokost: 0.25, lunsj: 0.35, middag: 0.40 };

const MAALTIDS_TYPER = [
    { id: 'frokost', label: 'Frokost', ikon: '🥣' },
    { id: 'lunsj', label: 'Lunsj', ikon: '🥗' },
    { id: 'middag', label: 'Middag', ikon: '🍽️' }
];

// ==========================================
// Frokost-retter
// ==========================================

const frokostRetter = {
    byggeMuskler: [
        {
            id: 1,
            navn: "Havregrøt med proteinpulver og banan",
            bilde: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&h=600&fit=crop",
            beskrivelse: "Energirik og proteinrik start på dagen",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 520, protein: 35, karbohydrater: 68, fett: 12 },
            handleliste: [
                { ingrediens: "Havregryn", mengde: "80g" },
                { ingrediens: "Proteinpulver", mengde: "30g" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Kanel", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok havregryn i melk i 5 min.",
                "Rør inn proteinpulver.",
                "Topp med banan og kanel."
            ]
        }
,
        {
            id: 2,
            navn: "Eggerøre med fullkornstoast",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk proteinfrokost",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 480, protein: 32, karbohydrater: 38, fett: 22 },
            handleliste: [
                { ingrediens: "Egg", mengde: "4 stk" },
                { ingrediens: "Fullkornsbrød", mengde: "2 skiver" },
                { ingrediens: "Smør", mengde: "10g" },
                { ingrediens: "Gressløk", mengde: "1 ss" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Visp eggene.",
                "Smelt smør på lav varme.",
                "Rør forsiktig til egget stivner.",
                "Rist brødet og server."
            ]
        }
,
        {
            id: 3,
            navn: "Proteinpannekaker med blåbær",
            bilde: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&h=600&fit=crop",
            beskrivelse: "Søte pannekaker med masse protein",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 540, protein: 38, karbohydrater: 55, fett: 16 },
            handleliste: [
                { ingrediens: "Havremel", mengde: "60g" },
                { ingrediens: "Proteinpulver", mengde: "30g" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Melk", mengde: "1.5 dl" },
                { ingrediens: "Blåbær", mengde: "100g" },
                { ingrediens: "Honning", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bland mel, protein, egg og melk.",
                "Stek pannekaker i panne.",
                "Topp med blåbær og honning."
            ]
        }
,
        {
            id: 4,
            navn: "Gresk yoghurt med granola og honning",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Kremet og crunchy frokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 450, protein: 30, karbohydrater: 52, fett: 14 },
            handleliste: [
                { ingrediens: "Gresk yoghurt", mengde: "250g" },
                { ingrediens: "Granola", mengde: "60g" },
                { ingrediens: "Honning", mengde: "1 ss" },
                { ingrediens: "Banan", mengde: "1/2 stk" },
                { ingrediens: "Valnøtter", mengde: "15g" }
            ],
            fremgangsmate: [
                "Hell yoghurt i bolle.",
                "Topp med granola, banan og nøtter.",
                "Drypp honning over."
            ]
        }
,
        {
            id: 5,
            navn: "Cottage cheese med frukt og nøtter",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Lett og proteinrik",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 420, protein: 34, karbohydrater: 38, fett: 15 },
            handleliste: [
                { ingrediens: "Cottage cheese", mengde: "250g" },
                { ingrediens: "Eple", mengde: "1 stk" },
                { ingrediens: "Mandler", mengde: "20g" },
                { ingrediens: "Honning", mengde: "1 ts" },
                { ingrediens: "Kanel", mengde: "en klype" }
            ],
            fremgangsmate: [
                "Skjær eple i biter.",
                "Bland med cottage cheese.",
                "Topp med mandler og honning."
            ]
        }
,
        {
            id: 6,
            navn: "Smoothie bowl med protein",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Fargerik og næringsrik bowl",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 500, protein: 35, karbohydrater: 60, fett: 14 },
            handleliste: [
                { ingrediens: "Frosne bær", mengde: "150g" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Proteinpulver", mengde: "30g" },
                { ingrediens: "Melk", mengde: "1 dl" },
                { ingrediens: "Granola", mengde: "40g" },
                { ingrediens: "Chiafrø", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Blend bær, banan, protein og melk.",
                "Hell i bolle.",
                "Topp med granola og chiafrø."
            ]
        }
,
        {
            id: 7,
            navn: "Omelett med skinke og ost",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Fyldig omelett for muskelbygging",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 520, protein: 40, karbohydrater: 8, fett: 38 },
            handleliste: [
                { ingrediens: "Egg", mengde: "4 stk" },
                { ingrediens: "Skinke", mengde: "80g" },
                { ingrediens: "Revet ost", mengde: "50g" },
                { ingrediens: "Paprika", mengde: "1/2 stk" },
                { ingrediens: "Smør", mengde: "10g" }
            ],
            fremgangsmate: [
                "Visp eggene.",
                "Smelt smør i panne.",
                "Hell i egg, la stivne.",
                "Legg på skinke og ost.",
                "Brett og server."
            ]
        }
,
        {
            id: 8,
            navn: "Byggrynsgrøt med kanel og eple",
            bilde: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&h=600&fit=crop",
            beskrivelse: "Tradisjonell norsk frokostgrøt",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 460, protein: 28, karbohydrater: 65, fett: 10 },
            handleliste: [
                { ingrediens: "Byggryn", mengde: "80g" },
                { ingrediens: "Melk", mengde: "4 dl" },
                { ingrediens: "Eple", mengde: "1 stk" },
                { ingrediens: "Kanel", mengde: "1 ts" },
                { ingrediens: "Proteinpulver", mengde: "20g" }
            ],
            fremgangsmate: [
                "Kok byggryn i melk i 15 min.",
                "Rør inn proteinpulver.",
                "Topp med eple og kanel."
            ]
        }
,
        {
            id: 9,
            navn: "Ristet brød med avokado og egg",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Trendy og næringsrik frokost",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 490, protein: 28, karbohydrater: 35, fett: 28 },
            handleliste: [
                { ingrediens: "Surdeigsbrød", mengde: "2 skiver" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Chiliflak", mengde: "en klype" },
                { ingrediens: "Sitron", mengde: "litt saft" }
            ],
            fremgangsmate: [
                "Rist brødet.",
                "Mos avokado med sitron.",
                "Stek eggene.",
                "Server på brødet med chiliflak."
            ]
        }
,
        {
            id: 10,
            navn: "Kvarg med bær og müsli",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Proteinbombe med bær",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 440, protein: 38, karbohydrater: 48, fett: 10 },
            handleliste: [
                { ingrediens: "Kvarg", mengde: "250g" },
                { ingrediens: "Müsli", mengde: "50g" },
                { ingrediens: "Jordbær", mengde: "80g" },
                { ingrediens: "Blåbær", mengde: "50g" },
                { ingrediens: "Honning", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Hell kvarg i bolle.",
                "Topp med müsli og bær.",
                "Drypp honning over."
            ]
        }
,
        {
            id: 11,
            navn: "Proteinvafler med bær",
            bilde: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&h=600&fit=crop",
            beskrivelse: "Hjemmelagde vafler med ekstra protein",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 550, protein: 36, karbohydrater: 58, fett: 18 },
            handleliste: [
                { ingrediens: "Havremel", mengde: "80g" },
                { ingrediens: "Proteinpulver", mengde: "30g" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Melk", mengde: "2 dl" },
                { ingrediens: "Bær", mengde: "100g" }
            ],
            fremgangsmate: [
                "Bland tørre ingredienser.",
                "Tilsett egg og melk.",
                "Stek i vaffeljern.",
                "Server med bær."
            ]
        }
,
        {
            id: 12,
            navn: "Shakshuka med brød",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Krydret eggrett fra Midtøsten",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 480, protein: 30, karbohydrater: 40, fett: 22 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Hermetiske tomater", mengde: "1 boks" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Spisskummen", mengde: "1 ts" },
                { ingrediens: "Brød", mengde: "2 skiver" }
            ],
            fremgangsmate: [
                "Fres løk og paprika.",
                "Tilsett tomater og krydder.",
                "Lag hull og knekk egg oppi.",
                "Kok med lokk i 8-10 min."
            ]
        }
,
        {
            id: 13,
            navn: "Kesam med nøtter og banan",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Rask og proteinrik frokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 470, protein: 36, karbohydrater: 45, fett: 16 },
            handleliste: [
                { ingrediens: "Kesam", mengde: "250g" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Valnøtter", mengde: "20g" },
                { ingrediens: "Honning", mengde: "1 ss" },
                { ingrediens: "Kanel", mengde: "en klype" }
            ],
            fremgangsmate: [
                "Hell kesam i bolle.",
                "Skjær banan i skiver.",
                "Topp med nøtter og honning."
            ]
        }
,
        {
            id: 14,
            navn: "Frokostburrito med egg",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Mettende og bærbar frokost",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 560, protein: 35, karbohydrater: 48, fett: 24 },
            handleliste: [
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Bønner", mengde: "100g" },
                { ingrediens: "Revet ost", mengde: "40g" },
                { ingrediens: "Salsa", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Lag eggerøre.",
                "Varm tortillaer.",
                "Fyll med egg, bønner og ost.",
                "Rull sammen."
            ]
        }
,
        {
            id: 15,
            navn: "Overnight oats med peanøttsmør",
            bilde: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&h=600&fit=crop",
            beskrivelse: "Enkel frokost laget kvelden før",
            tilberedningstid: "5 min + natt",
            naeringsinnhold: { kalorier: 530, protein: 30, karbohydrater: 58, fett: 20 },
            handleliste: [
                { ingrediens: "Havregryn", mengde: "80g" },
                { ingrediens: "Melk", mengde: "2 dl" },
                { ingrediens: "Peanøttsmør", mengde: "2 ss" },
                { ingrediens: "Chiafrø", mengde: "1 ss" },
                { ingrediens: "Banan", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Bland havregryn, melk og chiafrø.",
                "Sett i kjøleskap over natten.",
                "Rør inn peanøttsmør og topp med banan."
            ]
        }
,
        {
            id: 16,
            navn: "Røkelaks på ristet brød",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Elegant og proteinrik frokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 450, protein: 32, karbohydrater: 32, fett: 22 },
            handleliste: [
                { ingrediens: "Røkelaks", mengde: "100g" },
                { ingrediens: "Surdeigsbrød", mengde: "2 skiver" },
                { ingrediens: "Kremost", mengde: "2 ss" },
                { ingrediens: "Rødløk", mengde: "2 ringer" },
                { ingrediens: "Kapers", mengde: "1 ts" },
                { ingrediens: "Dill", mengde: "litt" }
            ],
            fremgangsmate: [
                "Rist brødet.",
                "Smør på kremost.",
                "Legg på røkelaks.",
                "Pynt med rødløk og dill."
            ]
        }
,
        {
            id: 17,
            navn: "Banan-havre smoothie",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Rask shake med masse energi",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 480, protein: 35, karbohydrater: 62, fett: 10 },
            handleliste: [
                { ingrediens: "Banan", mengde: "2 stk" },
                { ingrediens: "Havregryn", mengde: "40g" },
                { ingrediens: "Proteinpulver", mengde: "30g" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Peanøttsmør", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Legg alt i blender.",
                "Blend til glatt.",
                "Server umiddelbart."
            ]
        }
,
        {
            id: 18,
            navn: "Egg muffins med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Meal prep-vennlig frokost",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 420, protein: 32, karbohydrater: 18, fett: 26 },
            handleliste: [
                { ingrediens: "Egg", mengde: "6 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Paprika", mengde: "1/2 stk" },
                { ingrediens: "Skinke", mengde: "60g" },
                { ingrediens: "Ost", mengde: "40g" }
            ],
            fremgangsmate: [
                "Forvarm ovn til 180°C.",
                "Visp egg med grønnsaker.",
                "Fordel i muffinsformer.",
                "Stek i 15-18 min."
            ]
        }
,
        {
            id: 19,
            navn: "Müsli med melk og banan",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk og næringsrik",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 480, protein: 28, karbohydrater: 65, fett: 14 },
            handleliste: [
                { ingrediens: "Müsli", mengde: "80g" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Honning", mengde: "1 ts" },
                { ingrediens: "Solsikkefrø", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Hell müsli i bolle.",
                "Tilsett melk.",
                "Topp med banan og frø."
            ]
        }
,
        {
            id: 20,
            navn: "Risbolle med egg og avokado",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Asiatisk-inspirert frokost",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 510, protein: 28, karbohydrater: 52, fett: 22 },
            handleliste: [
                { ingrediens: "Ris (kokt)", mengde: "150g" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Soyasaus", mengde: "1 ss" },
                { ingrediens: "Sesamfrø", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Varm opp risen.",
                "Stek egg.",
                "Server med avokado.",
                "Drypp soyasaus over."
            ]
        }
,
        {
            id: 21,
            navn: "Kokt egg med skinke og brød",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og mettende frokost",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 460, protein: 34, karbohydrater: 34, fett: 22 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Skinke", mengde: "80g" },
                { ingrediens: "Grovt brød", mengde: "2 skiver" },
                { ingrediens: "Smør", mengde: "10g" },
                { ingrediens: "Tomat", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Kok eggene i 7 min.",
                "Rist brødet.",
                "Server med skinke og tomat."
            ]
        }
,
        {
            id: 22,
            navn: "Proteinrik smoothie",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Alt-i-en frokostdrikk",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 500, protein: 40, karbohydrater: 50, fett: 14 },
            handleliste: [
                { ingrediens: "Proteinpulver", mengde: "40g" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Havregryn", mengde: "40g" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Blåbær", mengde: "50g" }
            ],
            fremgangsmate: [
                "Legg alt i blender.",
                "Blend til glatt.",
                "Server i et glass."
            ]
        }
,
        {
            id: 23,
            navn: "Chia pudding med kokos",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Eksotisk og proteinrik",
            tilberedningstid: "5 min + 4t",
            naeringsinnhold: { kalorier: 440, protein: 28, karbohydrater: 42, fett: 18 },
            handleliste: [
                { ingrediens: "Chiafrø", mengde: "40g" },
                { ingrediens: "Kokosmelk", mengde: "2 dl" },
                { ingrediens: "Proteinpulver", mengde: "20g" },
                { ingrediens: "Mango", mengde: "80g" },
                { ingrediens: "Kokosflak", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bland chiafrø, kokosmelk og protein.",
                "Sett kaldt i 4 timer.",
                "Topp med mango og kokosflak."
            ]
        }
,
        {
            id: 24,
            navn: "Havregrøt med peanøttsmør",
            bilde: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig og mettende grøt",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 560, protein: 28, karbohydrater: 68, fett: 20 },
            handleliste: [
                { ingrediens: "Havregryn", mengde: "80g" },
                { ingrediens: "Melk", mengde: "3 dl" },
                { ingrediens: "Peanøttsmør", mengde: "2 ss" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Honning", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok havregryn i melk.",
                "Rør inn peanøttsmør.",
                "Topp med banan og honning."
            ]
        }
,
        {
            id: 25,
            navn: "Egg wrap med spinat",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Rask proteinwrap",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 460, protein: 32, karbohydrater: 30, fett: 24 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Ost", mengde: "40g" },
                { ingrediens: "Tomat", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Lag eggerøre.",
                "Varm tortillaer.",
                "Fyll med egg, spinat og ost.",
                "Rull sammen."
            ]
        }

    ],
    gaNedIVekt: [
        {
            id: 1,
            navn: "Gresk yoghurt med bær",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Lett og proteinrik frokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 280, protein: 25, karbohydrater: 32, fett: 6 },
            handleliste: [
                { ingrediens: "Gresk yoghurt 0%", mengde: "200g" },
                { ingrediens: "Blåbær", mengde: "80g" },
                { ingrediens: "Jordbær", mengde: "50g" },
                { ingrediens: "Honning", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Hell yoghurt i bolle.",
                "Topp med bær.",
                "Drypp honning over."
            ]
        }
,
        {
            id: 2,
            navn: "Kokte egg med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Enkel lavkalori frokost",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 260, protein: 22, karbohydrater: 8, fett: 16 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Kok eggene i 7 min.",
                "Skjær grønnsaker.",
                "Server sammen."
            ]
        }
,
        {
            id: 3,
            navn: "Havresmoothie med spinat",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Grønn og næringsrik",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 300, protein: 20, karbohydrater: 42, fett: 6 },
            handleliste: [
                { ingrediens: "Havregryn", mengde: "40g" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Melk", mengde: "2 dl" },
                { ingrediens: "Ingefær", mengde: "en klype" }
            ],
            fremgangsmate: [
                "Legg alt i blender.",
                "Blend til glatt."
            ]
        }
,
        {
            id: 4,
            navn: "Cottage cheese med tomat",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Rask lavkalori frokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 250, protein: 28, karbohydrater: 12, fett: 10 },
            handleliste: [
                { ingrediens: "Cottage cheese", mengde: "200g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Basilikum", mengde: "litt" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Skjær tomat.",
                "Server med cottage cheese.",
                "Krydre med basilikum."
            ]
        }
,
        {
            id: 5,
            navn: "Lettomelett med sopp",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Mettende og lavkalori",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 290, protein: 24, karbohydrater: 6, fett: 20 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Sjampinjong", mengde: "100g" },
                { ingrediens: "Spinat", mengde: "30g" },
                { ingrediens: "Matolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Stek sopp i olje.",
                "Visp egg og hell i pannen.",
                "Legg på spinat og brett."
            ]
        }
,
        {
            id: 6,
            navn: "Skyr med bær",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Islandsk proteinfrokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 270, protein: 28, karbohydrater: 30, fett: 4 },
            handleliste: [
                { ingrediens: "Skyr", mengde: "200g" },
                { ingrediens: "Bringebær", mengde: "60g" },
                { ingrediens: "Blåbær", mengde: "40g" },
                { ingrediens: "Pumpakjerner", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Hell skyr i bolle.",
                "Topp med bær og kjerner."
            ]
        }
,
        {
            id: 7,
            navn: "Knekkebrød med egg",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Crunchy og lett",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 280, protein: 20, karbohydrater: 28, fett: 12 },
            handleliste: [
                { ingrediens: "Knekkebrød", mengde: "3 stk" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Kok egg i 7 min.",
                "Skjær egg og tomat.",
                "Legg på knekkebrød."
            ]
        }
,
        {
            id: 8,
            navn: "Grønnsaksomelett",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Fargerik og mettende",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 300, protein: 24, karbohydrater: 10, fett: 20 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Paprika", mengde: "1/2 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Løk", mengde: "1/2 stk" },
                { ingrediens: "Matolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Fres grønnsaker.",
                "Visp egg og hell over.",
                "Stek og brett."
            ]
        }
,
        {
            id: 9,
            navn: "Proteinrik yoghurt med frø",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og sunn",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 260, protein: 26, karbohydrater: 24, fett: 8 },
            handleliste: [
                { ingrediens: "Proteinyoghurt", mengde: "200g" },
                { ingrediens: "Chiafrø", mengde: "1 ss" },
                { ingrediens: "Linfrø", mengde: "1 ss" },
                { ingrediens: "Bær", mengde: "50g" }
            ],
            fremgangsmate: [
                "Hell yoghurt i bolle.",
                "Dryss frø over.",
                "Topp med bær."
            ]
        }
,
        {
            id: 10,
            navn: "Egg i kopp med spinat",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Rask mikrobølge-frokost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 250, protein: 22, karbohydrater: 4, fett: 16 },
            handleliste: [
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Spinat", mengde: "30g" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" },
                { ingrediens: "Ost", mengde: "15g" }
            ],
            fremgangsmate: [
                "Visp egg i kopp.",
                "Tilsett spinat og ost.",
                "Mikrobølge i 2-3 min."
            ]
        }
,
        {
            id: 11,
            navn: "Lett havregrøt med kanel",
            bilde: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&h=600&fit=crop",
            beskrivelse: "Varmende lavkalori grøt",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 300, protein: 18, karbohydrater: 48, fett: 6 },
            handleliste: [
                { ingrediens: "Havregryn", mengde: "50g" },
                { ingrediens: "Vann", mengde: "2 dl" },
                { ingrediens: "Melk", mengde: "1 dl" },
                { ingrediens: "Kanel", mengde: "1 ts" },
                { ingrediens: "Eple", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Kok havregryn i vann og melk.",
                "Topp med eple og kanel."
            ]
        }
,
        {
            id: 12,
            navn: "Smoothie med spinat og banan",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Grønn energiboost",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 280, protein: 18, karbohydrater: 42, fett: 5 },
            handleliste: [
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Banan", mengde: "1 stk" },
                { ingrediens: "Proteinyoghurt", mengde: "100g" },
                { ingrediens: "Melk", mengde: "1.5 dl" }
            ],
            fremgangsmate: [
                "Blend alt til glatt.",
                "Server umiddelbart."
            ]
        }
,
        {
            id: 13,
            navn: "Kokte egg med avokado",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Sunn fett og protein",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 320, protein: 20, karbohydrater: 8, fett: 24 },
            handleliste: [
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Sitron", mengde: "litt" },
                { ingrediens: "Salt og pepper", mengde: "etter smak" }
            ],
            fremgangsmate: [
                "Kok egg i 7 min.",
                "Halver avokado.",
                "Server sammen."
            ]
        }
,
        {
            id: 14,
            navn: "Kvarg med granola",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Proteinrik og crunchy",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 310, protein: 30, karbohydrater: 34, fett: 8 },
            handleliste: [
                { ingrediens: "Kvarg", mengde: "200g" },
                { ingrediens: "Granola", mengde: "30g" },
                { ingrediens: "Bær", mengde: "50g" }
            ],
            fremgangsmate: [
                "Hell kvarg i bolle.",
                "Topp med granola og bær."
            ]
        }
,
        {
            id: 15,
            navn: "Ristkake med cottage cheese",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Lett og crunchy",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 240, protein: 22, karbohydrater: 24, fett: 8 },
            handleliste: [
                { ingrediens: "Ristkaker", mengde: "3 stk" },
                { ingrediens: "Cottage cheese", mengde: "150g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Paprika", mengde: "litt" }
            ],
            fremgangsmate: [
                "Smør cottage cheese på ristkaker.",
                "Topp med agurk."
            ]
        }
,
        {
            id: 16,
            navn: "Eggehvite-omelett",
            bilde: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=800&h=600&fit=crop",
            beskrivelse: "Ekstra mager omelett",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 260, protein: 28, karbohydrater: 8, fett: 12 },
            handleliste: [
                { ingrediens: "Eggehvite", mengde: "6 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Matolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Visp eggehvitene.",
                "Stek i olje.",
                "Legg på grønnsaker og brett."
            ]
        }
,
        {
            id: 17,
            navn: "Lett müsli med melk",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Fiberrik og lett",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 290, protein: 16, karbohydrater: 48, fett: 5 },
            handleliste: [
                { ingrediens: "Müsli (usøtet)", mengde: "50g" },
                { ingrediens: "Skummet melk", mengde: "2 dl" },
                { ingrediens: "Banan", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Hell müsli i bolle.",
                "Tilsett melk og banan."
            ]
        }
,
        {
            id: 18,
            navn: "Fruktsalat med yoghurt",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Frisk og lett",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 270, protein: 18, karbohydrater: 42, fett: 4 },
            handleliste: [
                { ingrediens: "Eple", mengde: "1 stk" },
                { ingrediens: "Appelsin", mengde: "1 stk" },
                { ingrediens: "Kiwi", mengde: "1 stk" },
                { ingrediens: "Yoghurt", mengde: "150g" }
            ],
            fremgangsmate: [
                "Skjær frukt i biter.",
                "Server med yoghurt."
            ]
        }
,
        {
            id: 19,
            navn: "Agurk og egg-salat",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Lett og forfriskende",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 250, protein: 20, karbohydrater: 10, fett: 16 },
            handleliste: [
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Agurk", mengde: "1 stk" },
                { ingrediens: "Yoghurt", mengde: "2 ss" },
                { ingrediens: "Dill", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok egg.",
                "Skjær agurk og egg.",
                "Bland med yoghurt."
            ]
        }
,
        {
            id: 20,
            navn: "Havrevafler med bær",
            bilde: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&h=600&fit=crop",
            beskrivelse: "Lett variant av vafler",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 320, protein: 18, karbohydrater: 45, fett: 8 },
            handleliste: [
                { ingrediens: "Havregryn", mengde: "60g" },
                { ingrediens: "Egg", mengde: "1 stk" },
                { ingrediens: "Melk", mengde: "1.5 dl" },
                { ingrediens: "Bær", mengde: "80g" }
            ],
            fremgangsmate: [
                "Blend havregryn, egg og melk.",
                "Stek i vaffeljern.",
                "Server med bær."
            ]
        }
,
        {
            id: 21,
            navn: "Tomat og mozzarella frokost",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk-inspirert",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 280, protein: 18, karbohydrater: 12, fett: 18 },
            handleliste: [
                { ingrediens: "Mozzarella lett", mengde: "100g" },
                { ingrediens: "Tomat", mengde: "2 stk" },
                { ingrediens: "Basilikum", mengde: "litt" },
                { ingrediens: "Olivenolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Skjær tomat og mozzarella.",
                "Legg på tallerken.",
                "Topp med basilikum."
            ]
        }
,
        {
            id: 22,
            navn: "Lett smoothie bowl",
            bilde: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop",
            beskrivelse: "Fargerik lavkalori bowl",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 290, protein: 20, karbohydrater: 42, fett: 5 },
            handleliste: [
                { ingrediens: "Frosne bær", mengde: "100g" },
                { ingrediens: "Banan", mengde: "1/2 stk" },
                { ingrediens: "Proteinyoghurt", mengde: "100g" },
                { ingrediens: "Granola", mengde: "15g" }
            ],
            fremgangsmate: [
                "Blend bær, banan og yoghurt.",
                "Hell i bolle.",
                "Topp med granola."
            ]
        }
,
        {
            id: 23,
            navn: "Chia frøpudding",
            bilde: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            beskrivelse: "Mettende og næringsrik",
            tilberedningstid: "5 min + natt",
            naeringsinnhold: { kalorier: 280, protein: 16, karbohydrater: 30, fett: 12 },
            handleliste: [
                { ingrediens: "Chiafrø", mengde: "30g" },
                { ingrediens: "Mandelmelk", mengde: "2 dl" },
                { ingrediens: "Bær", mengde: "50g" },
                { ingrediens: "Honning", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Bland chiafrø og melk.",
                "Sett kaldt over natten.",
                "Topp med bær."
            ]
        }
,
        {
            id: 24,
            navn: "Ristet brød med avokado",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og sunn",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 300, protein: 10, karbohydrater: 30, fett: 18 },
            handleliste: [
                { ingrediens: "Grovt brød", mengde: "2 skiver" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Sitron", mengde: "litt" },
                { ingrediens: "Chiliflak", mengde: "en klype" }
            ],
            fremgangsmate: [
                "Rist brødet.",
                "Mos avokado.",
                "Smør på brødet."
            ]
        }
,
        {
            id: 25,
            navn: "Yoghurt med ristede frø",
            bilde: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
            beskrivelse: "Crunchy og proteinrik",
            tilberedningstid: "5 min",
            naeringsinnhold: { kalorier: 270, protein: 22, karbohydrater: 26, fett: 10 },
            handleliste: [
                { ingrediens: "Proteinyoghurt", mengde: "200g" },
                { ingrediens: "Solsikkefrø", mengde: "1 ss" },
                { ingrediens: "Pumpakjerner", mengde: "1 ss" },
                { ingrediens: "Bær", mengde: "50g" }
            ],
            fremgangsmate: [
                "Hell yoghurt i bolle.",
                "Rist frø i tørr panne.",
                "Topp med frø og bær."
            ]
        }

    ]
};


// ==========================================
// Lunsj-retter
// ==========================================

const lunsjRetter = {
    byggeMuskler: [
        {
            id: 1,
            navn: "Kyllingwrap med hummus",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Proteinrik og mettende wrap",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 650, protein: 45, karbohydrater: 52, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Hummus", mengde: "3 ss" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Stek kylling i strimler.",
                "Smør hummus på tortilla.",
                "Fyll med kylling og grønnsaker.",
                "Rull sammen."
            ]
        }
,
        {
            id: 2,
            navn: "Tunfisksalat med pasta",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Fyldig salat med pasta",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 42, karbohydrater: 58, fett: 28 },
            handleliste: [
                { ingrediens: "Tunfisk i vann", mengde: "2 bokser" },
                { ingrediens: "Fullkornspasta", mengde: "100g" },
                { ingrediens: "Mais", mengde: "50g" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Majones", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok pastaen.",
                "Bland tunfisk, mais og løk.",
                "Rør inn majones.",
                "Bland med pasta og salat."
            ]
        }
,
        {
            id: 3,
            navn: "Kylling- og risbolle",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Asiatisk-inspirert bowl",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 700, protein: 48, karbohydrater: 62, fett: 24 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Jasminris", mengde: "100g" },
                { ingrediens: "Edamame", mengde: "80g" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Sesamolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling i biter.",
                "Bland alt i bolle.",
                "Drypp soyasaus og sesamolje over."
            ]
        }
,
        {
            id: 4,
            navn: "Laksesalat med quinoa",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Omega-3 rik salat",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 660, protein: 42, karbohydrater: 45, fett: 32 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Quinoa", mengde: "80g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Sitron", mengde: "litt saft" }
            ],
            fremgangsmate: [
                "Kok quinoa.",
                "Stek laksen.",
                "Bland alle ingredienser.",
                "Drypp sitronsaft over."
            ]
        }
,
        {
            id: 5,
            navn: "Kylling pita med tzatziki",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Gresk-inspirert lunsj",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 620, protein: 44, karbohydrater: 48, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Pitabrød", mengde: "2 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Yoghurt", mengde: "2 ss" },
                { ingrediens: "Hvitløk", mengde: "1 fedd" },
                { ingrediens: "Tomat", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Stek kylling i strimler.",
                "Lag tzatziki av yoghurt, agurk og hvitløk.",
                "Fyll pitabrød.",
                "Server."
            ]
        }
,
        {
            id: 6,
            navn: "Biff og grønnsakswrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig wrap med biff",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 720, protein: 50, karbohydrater: 48, fett: 34 },
            handleliste: [
                { ingrediens: "Biffsnadder", mengde: "250g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Rømme", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Revet ost", mengde: "30g" }
            ],
            fremgangsmate: [
                "Stek biffen raskt.",
                "Varm tortillaer.",
                "Fyll med biff og grønnsaker.",
                "Topp med rømme og ost."
            ]
        }
,
        {
            id: 7,
            navn: "Kylling Caesar wrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk Caesar i wrap-format",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 640, protein: 44, karbohydrater: 42, fett: 30 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Romaine salat", mengde: "litt" },
                { ingrediens: "Parmesan", mengde: "30g" },
                { ingrediens: "Caesar dressing", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Fyll tortilla med salat og kylling.",
                "Topp med parmesan og dressing."
            ]
        }
,
        {
            id: 8,
            navn: "Ris med kylling og edamame",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og proteinrik bowl",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 48, karbohydrater: 60, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Edamame", mengde: "100g" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Ingefær", mengde: "1 ts" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling.",
                "Kok edamame.",
                "Server alt i bolle med soyasaus."
            ]
        }
,
        {
            id: 9,
            navn: "Egg og skinke sandwich",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk sandwich",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 580, protein: 36, karbohydrater: 42, fett: 28 },
            handleliste: [
                { ingrediens: "Fullkornsbrød", mengde: "4 skiver" },
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Skinke", mengde: "80g" },
                { ingrediens: "Ost", mengde: "2 skiver" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Stek egg.",
                "Bygg sandwich med alle ingredienser.",
                "Skjær diagonalt og server."
            ]
        }
,
        {
            id: 10,
            navn: "Kylling og quinoabolle",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Næringsrik bowl",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 660, protein: 46, karbohydrater: 48, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Quinoa", mengde: "80g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Svarte bønner", mengde: "80g" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Koriander", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok quinoa.",
                "Stek kylling.",
                "Bland alt i bolle.",
                "Press lime over."
            ]
        }
,
        {
            id: 11,
            navn: "Pasta med kylling og pesto",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk pastalunsj",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 720, protein: 48, karbohydrater: 62, fett: 30 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Fullkornspasta", mengde: "120g" },
                { ingrediens: "Pesto", mengde: "2 ss" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Parmesan", mengde: "20g" }
            ],
            fremgangsmate: [
                "Kok pasta.",
                "Stek kylling i biter.",
                "Bland med pesto og tomater.",
                "Dryss parmesan over."
            ]
        }
,
        {
            id: 12,
            navn: "Tunfiskwrap med avokado",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Sunn og mettende wrap",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 600, protein: 38, karbohydrater: 42, fett: 30 },
            handleliste: [
                { ingrediens: "Tunfisk i vann", mengde: "2 bokser" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Sitron", mengde: "litt saft" }
            ],
            fremgangsmate: [
                "Bland tunfisk med avokado.",
                "Fyll tortillaer.",
                "Tilsett salat.",
                "Rull sammen."
            ]
        }
,
        {
            id: 13,
            navn: "Kyllingnudler",
            bilde: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
            beskrivelse: "Asiatiske nudler",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 44, karbohydrater: 58, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Eggnudler", mengde: "100g" },
                { ingrediens: "Brokkoli", mengde: "100g" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Chili", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Kok nudler.",
                "Stek kylling.",
                "Wok grønnsaker.",
                "Bland alt med soyasaus."
            ]
        }
,
        {
            id: 14,
            navn: "Burritos med kylling",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk favoritt",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 740, protein: 48, karbohydrater: 58, fett: 32 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Ris (kokt)", mengde: "100g" },
                { ingrediens: "Bønner", mengde: "80g" },
                { ingrediens: "Ost", mengde: "40g" },
                { ingrediens: "Salsa", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek kylling med krydder.",
                "Varm tortillaer.",
                "Fyll med ris, kylling og bønner.",
                "Rull sammen."
            ]
        }
,
        {
            id: 15,
            navn: "Ris med laks og avokado",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Sushi-inspirert bowl",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 700, protein: 40, karbohydrater: 55, fett: 34 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Sushiris", mengde: "100g" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" },
                { ingrediens: "Ingefær", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek laksen.",
                "Server alt i bolle.",
                "Topp med avokado og soyasaus."
            ]
        }
,
        {
            id: 16,
            navn: "Kylling og søtpotetsalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Varm og mettende salat",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 640, protein: 44, karbohydrater: 52, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Søtpotet", mengde: "200g" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Fetaost", mengde: "40g" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bak søtpotet i ovn.",
                "Stek kylling.",
                "Bland alt med spinat.",
                "Smuldre feta over."
            ]
        }
,
        {
            id: 17,
            navn: "Fullkornssandwich med kalkun",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk og proteinrik",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 580, protein: 40, karbohydrater: 45, fett: 24 },
            handleliste: [
                { ingrediens: "Fullkornsbrød", mengde: "4 skiver" },
                { ingrediens: "Kalkunbryst", mengde: "100g" },
                { ingrediens: "Ost", mengde: "2 skiver" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Sennep", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bygg sandwich med alle ingredienser.",
                "Skjær og server."
            ]
        }
,
        {
            id: 18,
            navn: "Thai kyllingwrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Krydret og frisk",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 650, protein: 42, karbohydrater: 48, fett: 30 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Kål", mengde: "50g" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Peanøttsaus", mengde: "2 ss" },
                { ingrediens: "Lime", mengde: "litt" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Riv grønnsaker.",
                "Fyll tortilla.",
                "Drypp peanøttsaus over."
            ]
        }
,
        {
            id: 19,
            navn: "Pasta med kjøttdeig",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Enkel italiensk pastarett",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 730, protein: 48, karbohydrater: 62, fett: 30 },
            handleliste: [
                { ingrediens: "Kjøttdeig", mengde: "200g" },
                { ingrediens: "Fullkornspasta", mengde: "120g" },
                { ingrediens: "Tomatsaus", mengde: "2 dl" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Parmesan", mengde: "20g" }
            ],
            fremgangsmate: [
                "Brun kjøttdeig.",
                "Tilsett løk og tomatsaus.",
                "Kok pasta.",
                "Bland og topp med parmesan."
            ]
        }
,
        {
            id: 20,
            navn: "Kylling og couscous",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Marokkansk-inspirert",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 640, protein: 44, karbohydrater: 55, fett: 24 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Couscous", mengde: "80g" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Squash", mengde: "1/2 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Spisskummen", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok couscous.",
                "Stek kylling med grønnsaker.",
                "Bland alt sammen."
            ]
        }
,
        {
            id: 21,
            navn: "Laks og ris bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og næringsrik",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 40, karbohydrater: 58, fett: 30 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Edamame", mengde: "60g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek laksen.",
                "Server alt i bolle med grønnsaker."
            ]
        }
,
        {
            id: 22,
            navn: "Kylling og bønnebolle",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk-inspirert bowl",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 660, protein: 46, karbohydrater: 52, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Svarte bønner", mengde: "100g" },
                { ingrediens: "Ris", mengde: "80g" },
                { ingrediens: "Mais", mengde: "50g" },
                { ingrediens: "Rømme", mengde: "2 ss" },
                { ingrediens: "Salsa", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling.",
                "Server alt i bolle.",
                "Topp med rømme og salsa."
            ]
        }
,
        {
            id: 23,
            navn: "Sandwich med egg og bacon",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig sandwich",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 620, protein: 38, karbohydrater: 40, fett: 32 },
            handleliste: [
                { ingrediens: "Fullkornsbrød", mengde: "4 skiver" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Bacon", mengde: "4 skiver" },
                { ingrediens: "Ost", mengde: "2 skiver" },
                { ingrediens: "Salat", mengde: "litt" }
            ],
            fremgangsmate: [
                "Stek bacon og egg.",
                "Bygg sandwich.",
                "Server varm."
            ]
        }
,
        {
            id: 24,
            navn: "Kylling teriyaki bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Japansk-inspirert",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 700, protein: 46, karbohydrater: 60, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllinglår", mengde: "250g" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Brokkoli", mengde: "100g" },
                { ingrediens: "Teriyakisaus", mengde: "3 ss" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling med teriyaki.",
                "Kok brokkoli.",
                "Server i bolle."
            ]
        }
,
        {
            id: 25,
            navn: "Steak wrap med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig og smakfull wrap",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 710, protein: 50, karbohydrater: 42, fett: 36 },
            handleliste: [
                { ingrediens: "Biffkjøtt", mengde: "250g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Rømme", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" }
            ],
            fremgangsmate: [
                "Stek biffen.",
                "Skjær i strimler.",
                "Fyll tortillaer med biff og grønnsaker."
            ]
        }

    ],
    gaNedIVekt: [
        {
            id: 1,
            navn: "Kyllingwrap med hummus",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Proteinrik og mettende wrap",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 650, protein: 45, karbohydrater: 52, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Hummus", mengde: "3 ss" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" }
            ],
            fremgangsmate: [
                "Stek kylling i strimler.",
                "Smør hummus på tortilla.",
                "Fyll med kylling og grønnsaker.",
                "Rull sammen."
            ]
        }
,
        {
            id: 2,
            navn: "Tunfisksalat med pasta",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Fyldig salat med pasta",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 42, karbohydrater: 58, fett: 28 },
            handleliste: [
                { ingrediens: "Tunfisk i vann", mengde: "2 bokser" },
                { ingrediens: "Fullkornspasta", mengde: "100g" },
                { ingrediens: "Mais", mengde: "50g" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Majones", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok pastaen.",
                "Bland tunfisk, mais og løk.",
                "Rør inn majones.",
                "Bland med pasta og salat."
            ]
        }
,
        {
            id: 3,
            navn: "Kylling- og risbolle",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Asiatisk-inspirert bowl",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 700, protein: 48, karbohydrater: 62, fett: 24 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Jasminris", mengde: "100g" },
                { ingrediens: "Edamame", mengde: "80g" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Sesamolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling i biter.",
                "Bland alt i bolle.",
                "Drypp soyasaus og sesamolje over."
            ]
        }
,
        {
            id: 4,
            navn: "Laksesalat med quinoa",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Omega-3 rik salat",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 660, protein: 42, karbohydrater: 45, fett: 32 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Quinoa", mengde: "80g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Sitron", mengde: "litt saft" }
            ],
            fremgangsmate: [
                "Kok quinoa.",
                "Stek laksen.",
                "Bland alle ingredienser.",
                "Drypp sitronsaft over."
            ]
        }
,
        {
            id: 5,
            navn: "Kylling pita med tzatziki",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Gresk-inspirert lunsj",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 620, protein: 44, karbohydrater: 48, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Pitabrød", mengde: "2 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Yoghurt", mengde: "2 ss" },
                { ingrediens: "Hvitløk", mengde: "1 fedd" },
                { ingrediens: "Tomat", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Stek kylling i strimler.",
                "Lag tzatziki av yoghurt, agurk og hvitløk.",
                "Fyll pitabrød.",
                "Server."
            ]
        }
,
        {
            id: 6,
            navn: "Biff og grønnsakswrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig wrap med biff",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 720, protein: 50, karbohydrater: 48, fett: 34 },
            handleliste: [
                { ingrediens: "Biffsnadder", mengde: "250g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Rømme", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Revet ost", mengde: "30g" }
            ],
            fremgangsmate: [
                "Stek biffen raskt.",
                "Varm tortillaer.",
                "Fyll med biff og grønnsaker.",
                "Topp med rømme og ost."
            ]
        }
,
        {
            id: 7,
            navn: "Kylling Caesar wrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk Caesar i wrap-format",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 640, protein: 44, karbohydrater: 42, fett: 30 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Romaine salat", mengde: "litt" },
                { ingrediens: "Parmesan", mengde: "30g" },
                { ingrediens: "Caesar dressing", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Fyll tortilla med salat og kylling.",
                "Topp med parmesan og dressing."
            ]
        }
,
        {
            id: 8,
            navn: "Ris med kylling og edamame",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og proteinrik bowl",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 48, karbohydrater: 60, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Edamame", mengde: "100g" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Ingefær", mengde: "1 ts" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling.",
                "Kok edamame.",
                "Server alt i bolle med soyasaus."
            ]
        }
,
        {
            id: 9,
            navn: "Egg og skinke sandwich",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk sandwich",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 580, protein: 36, karbohydrater: 42, fett: 28 },
            handleliste: [
                { ingrediens: "Fullkornsbrød", mengde: "4 skiver" },
                { ingrediens: "Egg", mengde: "3 stk" },
                { ingrediens: "Skinke", mengde: "80g" },
                { ingrediens: "Ost", mengde: "2 skiver" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Stek egg.",
                "Bygg sandwich med alle ingredienser.",
                "Skjær diagonalt og server."
            ]
        }
,
        {
            id: 10,
            navn: "Kylling og quinoabolle",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Næringsrik bowl",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 660, protein: 46, karbohydrater: 48, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Quinoa", mengde: "80g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Svarte bønner", mengde: "80g" },
                { ingrediens: "Lime", mengde: "1 stk" },
                { ingrediens: "Koriander", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok quinoa.",
                "Stek kylling.",
                "Bland alt i bolle.",
                "Press lime over."
            ]
        }
,
        {
            id: 11,
            navn: "Pasta med kylling og pesto",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk pastalunsj",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 720, protein: 48, karbohydrater: 62, fett: 30 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Fullkornspasta", mengde: "120g" },
                { ingrediens: "Pesto", mengde: "2 ss" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Parmesan", mengde: "20g" }
            ],
            fremgangsmate: [
                "Kok pasta.",
                "Stek kylling i biter.",
                "Bland med pesto og tomater.",
                "Dryss parmesan over."
            ]
        }
,
        {
            id: 12,
            navn: "Tunfiskwrap med avokado",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Sunn og mettende wrap",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 600, protein: 38, karbohydrater: 42, fett: 30 },
            handleliste: [
                { ingrediens: "Tunfisk i vann", mengde: "2 bokser" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Sitron", mengde: "litt saft" }
            ],
            fremgangsmate: [
                "Bland tunfisk med avokado.",
                "Fyll tortillaer.",
                "Tilsett salat.",
                "Rull sammen."
            ]
        }
,
        {
            id: 13,
            navn: "Kyllingnudler",
            bilde: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
            beskrivelse: "Asiatiske nudler",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 44, karbohydrater: 58, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Eggnudler", mengde: "100g" },
                { ingrediens: "Brokkoli", mengde: "100g" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Chili", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Kok nudler.",
                "Stek kylling.",
                "Wok grønnsaker.",
                "Bland alt med soyasaus."
            ]
        }
,
        {
            id: 14,
            navn: "Burritos med kylling",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk favoritt",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 740, protein: 48, karbohydrater: 58, fett: 32 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "250g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Ris (kokt)", mengde: "100g" },
                { ingrediens: "Bønner", mengde: "80g" },
                { ingrediens: "Ost", mengde: "40g" },
                { ingrediens: "Salsa", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek kylling med krydder.",
                "Varm tortillaer.",
                "Fyll med ris, kylling og bønner.",
                "Rull sammen."
            ]
        }
,
        {
            id: 15,
            navn: "Ris med laks og avokado",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Sushi-inspirert bowl",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 700, protein: 40, karbohydrater: 55, fett: 34 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Sushiris", mengde: "100g" },
                { ingrediens: "Avokado", mengde: "1 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" },
                { ingrediens: "Ingefær", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek laksen.",
                "Server alt i bolle.",
                "Topp med avokado og soyasaus."
            ]
        }
,
        {
            id: 16,
            navn: "Kylling og søtpotetsalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Varm og mettende salat",
            tilberedningstid: "30 min",
            naeringsinnhold: { kalorier: 640, protein: 44, karbohydrater: 52, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Søtpotet", mengde: "200g" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Fetaost", mengde: "40g" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bak søtpotet i ovn.",
                "Stek kylling.",
                "Bland alt med spinat.",
                "Smuldre feta over."
            ]
        }
,
        {
            id: 17,
            navn: "Fullkornssandwich med kalkun",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk og proteinrik",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 580, protein: 40, karbohydrater: 45, fett: 24 },
            handleliste: [
                { ingrediens: "Fullkornsbrød", mengde: "4 skiver" },
                { ingrediens: "Kalkunbryst", mengde: "100g" },
                { ingrediens: "Ost", mengde: "2 skiver" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Sennep", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Bygg sandwich med alle ingredienser.",
                "Skjær og server."
            ]
        }
,
        {
            id: 18,
            navn: "Thai kyllingwrap",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Krydret og frisk",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 650, protein: 42, karbohydrater: 48, fett: 30 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Kål", mengde: "50g" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Peanøttsaus", mengde: "2 ss" },
                { ingrediens: "Lime", mengde: "litt" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Riv grønnsaker.",
                "Fyll tortilla.",
                "Drypp peanøttsaus over."
            ]
        }
,
        {
            id: 19,
            navn: "Pasta med kjøttdeig",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Enkel italiensk pastarett",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 730, protein: 48, karbohydrater: 62, fett: 30 },
            handleliste: [
                { ingrediens: "Kjøttdeig", mengde: "200g" },
                { ingrediens: "Fullkornspasta", mengde: "120g" },
                { ingrediens: "Tomatsaus", mengde: "2 dl" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Parmesan", mengde: "20g" }
            ],
            fremgangsmate: [
                "Brun kjøttdeig.",
                "Tilsett løk og tomatsaus.",
                "Kok pasta.",
                "Bland og topp med parmesan."
            ]
        }
,
        {
            id: 20,
            navn: "Kylling og couscous",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Marokkansk-inspirert",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 640, protein: 44, karbohydrater: 55, fett: 24 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Couscous", mengde: "80g" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Squash", mengde: "1/2 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Spisskummen", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok couscous.",
                "Stek kylling med grønnsaker.",
                "Bland alt sammen."
            ]
        }
,
        {
            id: 21,
            navn: "Laks og ris bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og næringsrik",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 680, protein: 40, karbohydrater: 58, fett: 30 },
            handleliste: [
                { ingrediens: "Laksefilet", mengde: "200g" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Edamame", mengde: "60g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Soyasaus", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek laksen.",
                "Server alt i bolle med grønnsaker."
            ]
        }
,
        {
            id: 22,
            navn: "Kylling og bønnebolle",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk-inspirert bowl",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 660, protein: 46, karbohydrater: 52, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "200g" },
                { ingrediens: "Svarte bønner", mengde: "100g" },
                { ingrediens: "Ris", mengde: "80g" },
                { ingrediens: "Mais", mengde: "50g" },
                { ingrediens: "Rømme", mengde: "2 ss" },
                { ingrediens: "Salsa", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling.",
                "Server alt i bolle.",
                "Topp med rømme og salsa."
            ]
        }
,
        {
            id: 23,
            navn: "Sandwich med egg og bacon",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig sandwich",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 620, protein: 38, karbohydrater: 40, fett: 32 },
            handleliste: [
                { ingrediens: "Fullkornsbrød", mengde: "4 skiver" },
                { ingrediens: "Egg", mengde: "2 stk" },
                { ingrediens: "Bacon", mengde: "4 skiver" },
                { ingrediens: "Ost", mengde: "2 skiver" },
                { ingrediens: "Salat", mengde: "litt" }
            ],
            fremgangsmate: [
                "Stek bacon og egg.",
                "Bygg sandwich.",
                "Server varm."
            ]
        }
,
        {
            id: 24,
            navn: "Kylling teriyaki bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Japansk-inspirert",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 700, protein: 46, karbohydrater: 60, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllinglår", mengde: "250g" },
                { ingrediens: "Ris", mengde: "100g" },
                { ingrediens: "Brokkoli", mengde: "100g" },
                { ingrediens: "Teriyakisaus", mengde: "3 ss" },
                { ingrediens: "Sesamfrø", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling med teriyaki.",
                "Kok brokkoli.",
                "Server i bolle."
            ]
        }
,
        {
            id: 25,
            navn: "Steak wrap med grønnsaker",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Kraftig og smakfull wrap",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 710, protein: 50, karbohydrater: 42, fett: 36 },
            handleliste: [
                { ingrediens: "Biffkjøtt", mengde: "250g" },
                { ingrediens: "Tortilla", mengde: "2 stk" },
                { ingrediens: "Paprika", mengde: "1 stk" },
                { ingrediens: "Rødløk", mengde: "1/2 stk" },
                { ingrediens: "Rømme", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" }
            ],
            fremgangsmate: [
                "Stek biffen.",
                "Skjær i strimler.",
                "Fyll tortillaer med biff og grønnsaker."
            ]
        }

    ],
    gaNedIVekt: [
        {
            id: 1,
            navn: "Kylling og grønnsakssalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Lett og mettende salat",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 380, protein: 35, karbohydrater: 18, fett: 20 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Blandet salat", mengde: "100g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Sitrondressing", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Bland salat og grønnsaker.",
                "Skjær kylling og legg på.",
                "Drypp dressing over."
            ]
        }
,
        {
            id: 2,
            navn: "Lett tunfisksalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Proteinrik og lavkalori",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 350, protein: 35, karbohydrater: 12, fett: 18 },
            handleliste: [
                { ingrediens: "Tunfisk i vann", mengde: "2 bokser" },
                { ingrediens: "Salat", mengde: "100g" },
                { ingrediens: "Agurk", mengde: "1 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ss" },
                { ingrediens: "Sitron", mengde: "litt" }
            ],
            fremgangsmate: [
                "Bland tunfisk med grønnsaker.",
                "Drypp olje og sitron over."
            ]
        }
,
        {
            id: 3,
            navn: "Grønnsakswrap med kylling",
            bilde: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop",
            beskrivelse: "Lett wrap med masse grønt",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 400, protein: 32, karbohydrater: 35, fett: 16 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Fullkornstortilla", mengde: "1 stk" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Paprika", mengde: "1/2 stk" },
                { ingrediens: "Yoghurtdressing", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Fyll tortilla med grønnsaker.",
                "Rull sammen."
            ]
        }
,
        {
            id: 4,
            navn: "Linsesalat med fetaost",
            bilde: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            beskrivelse: "Fiberrik og mettende",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 420, protein: 25, karbohydrater: 45, fett: 16 },
            handleliste: [
                { ingrediens: "Linser (kokte)", mengde: "150g" },
                { ingrediens: "Fetaost", mengde: "40g" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ts" },
                { ingrediens: "Sitron", mengde: "litt" }
            ],
            fremgangsmate: [
                "Bland linser med grønnsaker.",
                "Smuldre feta over.",
                "Drypp olje og sitron over."
            ]
        }
,
        {
            id: 5,
            navn: "Kylling og avokadosalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Kremet og proteinrik",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 420, protein: 34, karbohydrater: 12, fett: 28 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Avokado", mengde: "1/2 stk" },
                { ingrediens: "Salat", mengde: "100g" },
                { ingrediens: "Cherrytomater", mengde: "80g" },
                { ingrediens: "Olivenolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Skjær avokado.",
                "Bland alt i salat."
            ]
        }
,
        {
            id: 6,
            navn: "Quinoasalat med reker",
            bilde: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            beskrivelse: "Lett og næringsrik",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 400, protein: 30, karbohydrater: 38, fett: 14 },
            handleliste: [
                { ingrediens: "Reker", mengde: "150g" },
                { ingrediens: "Quinoa", mengde: "60g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Avokado", mengde: "1/4 stk" },
                { ingrediens: "Lime", mengde: "litt" },
                { ingrediens: "Koriander", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok quinoa.",
                "Stek reker.",
                "Bland alt.",
                "Press lime over."
            ]
        }
,
        {
            id: 7,
            navn: "Grønnsaksuppe med kylling",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Varmende og mager",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 380, protein: 30, karbohydrater: 28, fett: 16 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Gulrot", mengde: "2 stk" },
                { ingrediens: "Selleri", mengde: "2 stenger" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Kyllingkraft", mengde: "5 dl" }
            ],
            fremgangsmate: [
                "Kok opp kraft med grønnsaker.",
                "Tilsett kylling i biter.",
                "Småkok i 15 min."
            ]
        }
,
        {
            id: 8,
            navn: "Edamame og kylling bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Proteinrik bowl",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 410, protein: 36, karbohydrater: 28, fett: 18 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Edamame", mengde: "80g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Gulrot", mengde: "1 stk" },
                { ingrediens: "Soyasaus", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Kok edamame.",
                "Server alt i bolle."
            ]
        }
,
        {
            id: 9,
            navn: "Lett Caesar salat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Klassiker i lett versjon",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 360, protein: 30, karbohydrater: 16, fett: 20 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Romaine salat", mengde: "100g" },
                { ingrediens: "Parmesan", mengde: "15g" },
                { ingrediens: "Lett dressing", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Riv salat.",
                "Bland med dressing.",
                "Topp med parmesan."
            ]
        }
,
        {
            id: 10,
            navn: "Reke og agurksalat",
            bilde: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            beskrivelse: "Frisk og lett",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 340, protein: 28, karbohydrater: 12, fett: 20 },
            handleliste: [
                { ingrediens: "Reker", mengde: "150g" },
                { ingrediens: "Agurk", mengde: "1 stk" },
                { ingrediens: "Avokado", mengde: "1/4 stk" },
                { ingrediens: "Sitron", mengde: "litt" },
                { ingrediens: "Dill", mengde: "litt" }
            ],
            fremgangsmate: [
                "Bland reker med grønnsaker.",
                "Drypp sitron over.",
                "Pynt med dill."
            ]
        }
,
        {
            id: 11,
            navn: "Caprese salat med kylling",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Italiensk-inspirert",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 400, protein: 34, karbohydrater: 10, fett: 26 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Mozzarella", mengde: "50g" },
                { ingrediens: "Tomat", mengde: "2 stk" },
                { ingrediens: "Basilikum", mengde: "litt" },
                { ingrediens: "Olivenolje", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Skjær tomat og mozzarella.",
                "Server sammen med basilikum."
            ]
        }
,
        {
            id: 12,
            navn: "Kylling og spinatsalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Næringsrik grønn salat",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 370, protein: 32, karbohydrater: 12, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Spinat", mengde: "80g" },
                { ingrediens: "Valnøtter", mengde: "15g" },
                { ingrediens: "Fetaost", mengde: "20g" },
                { ingrediens: "Balsamico", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Bland spinat med ost og nøtter.",
                "Drypp balsamico over."
            ]
        }
,
        {
            id: 13,
            navn: "Poké bowl med tofu",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Vegetarisk bowl",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 380, protein: 22, karbohydrater: 42, fett: 14 },
            handleliste: [
                { ingrediens: "Tofu", mengde: "150g" },
                { ingrediens: "Sushiris", mengde: "60g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Edamame", mengde: "50g" },
                { ingrediens: "Soyasaus", mengde: "1 ss" },
                { ingrediens: "Sesamfrø", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek tofu.",
                "Server alt i bolle."
            ]
        }
,
        {
            id: 14,
            navn: "Lett pastasalat",
            bilde: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og frisk",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 400, protein: 22, karbohydrater: 48, fett: 14 },
            handleliste: [
                { ingrediens: "Fullkornspasta", mengde: "80g" },
                { ingrediens: "Cherrytomater", mengde: "100g" },
                { ingrediens: "Mozzarella", mengde: "30g" },
                { ingrediens: "Basilikum", mengde: "litt" },
                { ingrediens: "Olivenolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok pasta.",
                "Bland med tomater og ost.",
                "Drypp olje over."
            ]
        }
,
        {
            id: 15,
            navn: "Kyllingbryst med salat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Ren og enkel",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 360, protein: 34, karbohydrater: 10, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Blandet salat", mengde: "100g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Olivenolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Bland salat.",
                "Server kylling på salaten."
            ]
        }
,
        {
            id: 16,
            navn: "Reker i salat",
            bilde: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            beskrivelse: "Sjømat-salat",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 350, protein: 28, karbohydrater: 10, fett: 22 },
            handleliste: [
                { ingrediens: "Reker", mengde: "150g" },
                { ingrediens: "Salat", mengde: "100g" },
                { ingrediens: "Avokado", mengde: "1/4 stk" },
                { ingrediens: "Cherrytomater", mengde: "80g" },
                { ingrediens: "Sitron", mengde: "litt" }
            ],
            fremgangsmate: [
                "Bland salat og grønnsaker.",
                "Topp med reker.",
                "Drypp sitron over."
            ]
        }
,
        {
            id: 17,
            navn: "Asiatisk kylling nudlesuppe",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Varmende suppe",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 390, protein: 30, karbohydrater: 35, fett: 14 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "120g" },
                { ingrediens: "Risnudler", mengde: "50g" },
                { ingrediens: "Kyllingkraft", mengde: "5 dl" },
                { ingrediens: "Sopp", mengde: "50g" },
                { ingrediens: "Vårløk", mengde: "2 stk" },
                { ingrediens: "Ingefær", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok kraft med ingefær.",
                "Tilsett kylling og sopp.",
                "Tilsett nudler.",
                "Server med vårløk."
            ]
        }
,
        {
            id: 18,
            navn: "Quinoa og grønnsaksbowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Fargerik og næringsrik",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 400, protein: 20, karbohydrater: 48, fett: 14 },
            handleliste: [
                { ingrediens: "Quinoa", mengde: "60g" },
                { ingrediens: "Søtpotet", mengde: "100g" },
                { ingrediens: "Spinat", mengde: "50g" },
                { ingrediens: "Kikerter", mengde: "60g" },
                { ingrediens: "Olivenolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok quinoa.",
                "Bak søtpotet.",
                "Bland alt i bolle."
            ]
        }
,
        {
            id: 19,
            navn: "Lett kylling sandwich",
            bilde: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop",
            beskrivelse: "Enkel hverdagslunsj",
            tilberedningstid: "10 min",
            naeringsinnhold: { kalorier: 380, protein: 30, karbohydrater: 35, fett: 14 },
            handleliste: [
                { ingrediens: "Grovt brød", mengde: "2 skiver" },
                { ingrediens: "Kyllingbryst", mengde: "100g" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Sennep", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Bygg sandwich.",
                "Server."
            ]
        }
,
        {
            id: 20,
            navn: "Grønnsakscurry med ris",
            bilde: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop",
            beskrivelse: "Vegetarisk curry",
            tilberedningstid: "25 min",
            naeringsinnhold: { kalorier: 420, protein: 18, karbohydrater: 52, fett: 16 },
            handleliste: [
                { ingrediens: "Ris", mengde: "60g" },
                { ingrediens: "Blomkål", mengde: "100g" },
                { ingrediens: "Erter", mengde: "50g" },
                { ingrediens: "Kokosmelk (lett)", mengde: "1 dl" },
                { ingrediens: "Currypaste", mengde: "1 ss" },
                { ingrediens: "Løk", mengde: "1 stk" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Fres løk og currypaste.",
                "Tilsett grønnsaker og kokosmelk.",
                "Småkok i 15 min."
            ]
        }
,
        {
            id: 21,
            navn: "Waldorfsalat med kylling",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Klassisk salat",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 400, protein: 30, karbohydrater: 22, fett: 22 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Eple", mengde: "1 stk" },
                { ingrediens: "Selleri", mengde: "2 stenger" },
                { ingrediens: "Valnøtter", mengde: "15g" },
                { ingrediens: "Yoghurt", mengde: "2 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Skjær eple og selleri.",
                "Bland alt med yoghurt."
            ]
        }
,
        {
            id: 22,
            navn: "Kylling og brokkolisalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Enkel og sunn",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 370, protein: 34, karbohydrater: 14, fett: 20 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Brokkoli", mengde: "150g" },
                { ingrediens: "Solsikkefrø", mengde: "1 ss" },
                { ingrediens: "Yoghurtdressing", mengde: "1 ss" }
            ],
            fremgangsmate: [
                "Stek kylling.",
                "Dampkok brokkoli.",
                "Bland alt med dressing."
            ]
        }
,
        {
            id: 23,
            navn: "Lett burrito bowl",
            bilde: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            beskrivelse: "Meksikansk uten tortilla",
            tilberedningstid: "15 min",
            naeringsinnhold: { kalorier: 420, protein: 30, karbohydrater: 42, fett: 16 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "120g" },
                { ingrediens: "Ris", mengde: "60g" },
                { ingrediens: "Svarte bønner", mengde: "60g" },
                { ingrediens: "Salsa", mengde: "2 ss" },
                { ingrediens: "Salat", mengde: "litt" },
                { ingrediens: "Lime", mengde: "litt" }
            ],
            fremgangsmate: [
                "Kok ris.",
                "Stek kylling.",
                "Server alt i bolle."
            ]
        }
,
        {
            id: 24,
            navn: "Tomatsuppe med toast",
            bilde: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop",
            beskrivelse: "Varmende og lett",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 350, protein: 16, karbohydrater: 42, fett: 12 },
            handleliste: [
                { ingrediens: "Hermetiske tomater", mengde: "1 boks" },
                { ingrediens: "Løk", mengde: "1 stk" },
                { ingrediens: "Hvitløk", mengde: "2 fedd" },
                { ingrediens: "Grønnsakskraft", mengde: "2 dl" },
                { ingrediens: "Grovt brød", mengde: "1 skive" },
                { ingrediens: "Basilikum", mengde: "litt" }
            ],
            fremgangsmate: [
                "Fres løk og hvitløk.",
                "Tilsett tomater og kraft.",
                "Kok i 15 min og blend.",
                "Rist brødet og server."
            ]
        }
,
        {
            id: 25,
            navn: "Kylling og bulgursalat",
            bilde: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop",
            beskrivelse: "Midtøsten-inspirert",
            tilberedningstid: "20 min",
            naeringsinnhold: { kalorier: 420, protein: 32, karbohydrater: 42, fett: 14 },
            handleliste: [
                { ingrediens: "Kyllingbryst", mengde: "150g" },
                { ingrediens: "Bulgur", mengde: "60g" },
                { ingrediens: "Agurk", mengde: "1/2 stk" },
                { ingrediens: "Tomat", mengde: "1 stk" },
                { ingrediens: "Persille", mengde: "litt" },
                { ingrediens: "Sitron", mengde: "litt" },
                { ingrediens: "Olivenolje", mengde: "1 ts" }
            ],
            fremgangsmate: [
                "Kok bulgur.",
                "Stek kylling.",
                "Bland alt med sitron og olje."
            ]
        }

    ]
};

// ==========================================
// Samlet måltidsobjekt
// ==========================================

const maaltider = {
    frokost: frokostRetter,
    lunsj: lunsjRetter,
    middag: dinners
};
