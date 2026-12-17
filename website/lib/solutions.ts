// Product descriptions are scoped to proposals and agreed integrations; no launch dates or fixed prices are promised.
export type SolutionCopy = {title:string;headline:string;summary:string;why:string;features:string[][];steps:string[][];fit:string;needs:string;pricing:string[];example:string};
export type Solution = {slug:string;icon:string;group:number;status:string;photo:number;source:string;fallback:string;alt:string[];photoUrl:string;en:SolutionCopy;nl:SolutionCopy};
export const SOLUTIONS: Solution[] = [
  {
    "slug": "digital-payments",
    "icon": "wallet",
    "group": 0,
    "status": "pilot",
    "photo": 6612710,
    "source": "https://www.pexels.com/photo/a-woman-in-black-shirt-holding-a-payment-terminal-and-a-tablet-while-on-the-counter-6612710/",
    "fallback": "/hero-slide-2.jpg",
    "alt": [
      "Contactless payment at a café counter",
      "Contactloos betalen aan een cafébalie"
    ],
    "en": {
      "title": "Digital Payments",
      "headline": "The bill, split before payment.",
      "summary": "Let guests pay the entire bill or just their own share directly from their phones.",
      "why": "Group checkout can mean several card payments, manual calculations and repeated trips to the terminal. Give guests a clear view of their bill and let staff focus on hospitality.",
      "features": [
        [
          "Full bill payment",
          "One guest can settle the full outstanding amount."
        ],
        [
          "Split by item or equally",
          "Guests choose individual or shared items, or divide the remaining bill equally."
        ],
        [
          "Tips and payment choices",
          "Show optional gratuities and supported payment methods before checkout."
        ],
        [
          "Outstanding balance",
          "Track paid and remaining items as payments are confirmed."
        ]
      ],
      "steps": [
        [
          "Connect the bill",
          "Link a compatible restaurant billing system and assign a QR code to each table."
        ],
        [
          "Scan and choose",
          "Guests open the bill and select full payment, items or an equal share."
        ],
        [
          "Review and pay",
          "Guests check their amount, add an optional tip and choose a supported method."
        ],
        [
          "Reconcile",
          "Confirm the transaction and update the remaining balance."
        ]
      ],
      "fit": "Full-service restaurants, bars and cafés with group tables.",
      "needs": "A compatible POS or bill integration, payment provider onboarding and table identifiers. Live settlement and payment methods depend on the provider and pilot agreement.",
      "pricing": [
        "Number of venues and tables",
        "Transaction volume and payment provider fees",
        "POS integration and onboarding"
      ],
      "example": "A party of four can choose separate shares before paying, instead of asking the server to calculate each amount."
    },
    "nl": {
      "title": "Digitale betalingen",
      "headline": "Splits de rekening vóór betaling.",
      "summary": "Laat gasten de hele rekening of alleen hun eigen deel betalen via hun telefoon.",
      "why": "Groepsbetalingen kosten tijd door handmatig rekenwerk en meerdere betaalmomenten. Geef gasten inzicht in hun rekening en laat personeel zich richten op gastvrijheid.",
      "features": [
        [
          "Volledig betalen",
          "Eén gast kan het hele openstaande bedrag voldoen."
        ],
        [
          "Per item of gelijk verdelen",
          "Gasten selecteren eigen of gedeelde items of verdelen het restbedrag gelijk."
        ],
        [
          "Fooi en betaalkeuze",
          "Toon optionele fooi en ondersteunde betaalmethoden vóór betaling."
        ],
        [
          "Openstaand saldo",
          "Volg betaalde en openstaande items na bevestiging."
        ]
      ],
      "steps": [
        [
          "Koppel de rekening",
          "Koppel een compatibel kassasysteem en wijs elke tafel een QR-code toe."
        ],
        [
          "Scan en kies",
          "Gasten openen de rekening en kiezen hoe ze betalen."
        ],
        [
          "Controleer en betaal",
          "Gasten controleren hun bedrag, voegen eventueel fooi toe en kiezen een betaalmethode."
        ],
        [
          "Verwerk de betaling",
          "Bevestig de transactie en werk het openstaande saldo bij."
        ]
      ],
      "fit": "Restaurants, bars en cafés met groepen.",
      "needs": "Een compatibele kassakoppeling, onboarding bij een betaaldienstverlener en tafelcodes. Afwikkeling en betaalmethoden hangen af van de aanbieder en pilotafspraken.",
      "pricing": [
        "Aantal locaties en tafels",
        "Transactievolume en kosten van de betaaldienstverlener",
        "Kassakoppeling en onboarding"
      ],
      "example": "Vier gasten kunnen hun eigen deel kiezen voordat ze betalen, zonder dat de bediening elk bedrag hoeft uit te rekenen."
    },
    "photoUrl": "https://images.pexels.com/photos/6612710/pexels-photo-6612710.jpeg?cs=srgb&dl=pexels-pavel-danilyuk-6612710.jpg&fm=jpg"
  },
  {
    "slug": "digital-menus",
    "icon": "book",
    "group": 0,
    "status": "quote",
    "photo": 34366572,
    "source": "https://www.pexels.com/photo/person-using-smartphone-for-online-food-ordering-34366572/",
    "fallback": "/hero-slide-2.jpg",
    "alt": [
      "A guest browsing a digital food menu",
      "Een gast bekijkt een digitaal menu"
    ],
    "en": {
      "title": "Digital Menus",
      "headline": "Your menu, always up to date.",
      "summary": "Give guests a branded mobile menu with dishes, prices, photos and availability.",
      "why": "Printed menus become outdated when prices, dishes or specials change. A digital menu gives your team one place to maintain current information and guests a convenient way to explore it.",
      "features": [
        [
          "QR menu access",
          "Open a mobile menu without installing an app."
        ],
        [
          "Menu management",
          "Organise categories, dishes, descriptions and prices."
        ],
        [
          "Availability and specials",
          "Plan updates for sold-out dishes and seasonal menus."
        ],
        [
          "Brand and languages",
          "Match your identity and prepare multilingual content and allergen information supplied by your team."
        ]
      ],
      "steps": [
        [
          "Prepare content",
          "Collect your menu, brand assets, prices, photos and verified allergen information."
        ],
        [
          "Design the menu",
          "Build a responsive menu around your categories and identity."
        ],
        [
          "Publish QR codes",
          "Place QR codes on tables, counters or printed materials."
        ],
        [
          "Maintain content",
          "Update the menu when dishes, prices or availability change."
        ]
      ],
      "fit": "Restaurants, cafés, bars and venues with seasonal menus.",
      "needs": "Menu content, accurate allergen information and someone responsible for updates. Editing access and publishing workflow are agreed during setup.",
      "pricing": [
        "Number of menus and locations",
        "Languages, dishes and content preparation",
        "Custom design and ongoing updates"
      ],
      "example": "A café can show its afternoon specials without reprinting every menu."
    },
    "nl": {
      "title": "Digitale menu's",
      "headline": "Je menu, altijd actueel.",
      "summary": "Geef gasten een mobiel menu in je huisstijl met gerechten, prijzen, foto's en beschikbaarheid.",
      "why": "Gedrukte menu's verouderen snel. Met een digitaal menu beheert je team de informatie op één plek en kunnen gasten eenvoudig rondkijken.",
      "features": [
        [
          "QR-menu",
          "Open een mobiel menu zonder app."
        ],
        [
          "Menubeheer",
          "Orden categorieën, gerechten, beschrijvingen en prijzen."
        ],
        [
          "Beschikbaarheid",
          "Plan wijzigingen voor uitverkochte gerechten en seizoensmenu's."
        ],
        [
          "Huisstijl en talen",
          "Gebruik je merk en bereid meertalige inhoud en allergeneninformatie van je team voor."
        ]
      ],
      "steps": [
        [
          "Verzamel inhoud",
          "Verzamel menu, huisstijl, prijzen, foto's en gecontroleerde allergeneninformatie."
        ],
        [
          "Ontwerp het menu",
          "Maak een responsief menu in je huisstijl."
        ],
        [
          "Publiceer QR-codes",
          "Plaats codes op tafels, balies of drukwerk."
        ],
        [
          "Beheer inhoud",
          "Werk gerechten, prijzen en beschikbaarheid bij."
        ]
      ],
      "fit": "Restaurants, cafés, bars en locaties met seizoensmenu's.",
      "needs": "Menu-inhoud, juiste allergeneninformatie en een verantwoordelijke voor updates. Bewerkrechten en publicatie worden bij de start afgesproken.",
      "pricing": [
        "Aantal menu's en locaties",
        "Talen, gerechten en contentvoorbereiding",
        "Maatwerkontwerp en updates"
      ],
      "example": "Een café kan middagspecials tonen zonder alle menu's opnieuw te drukken."
    },
    "photoUrl": "https://images.pexels.com/photos/34366572/pexels-photo-34366572.jpeg?cs=srgb&dl=pexels-wolfart-34366572.jpg&fm=jpg"
  },
  {
    "slug": "digital-ordering",
    "icon": "order",
    "group": 0,
    "status": "quote",
    "photo": 37594371,
    "source": "https://www.pexels.com/photo/modern-restaurant-dining-with-digital-ordering-37594371/",
    "fallback": "/hero-slide-3.jpg",
    "alt": [
      "Restaurant guests placing an order with a waiter using a digital device",
      "Restaurantgasten bestellen bij bediening met een digitaal apparaat"
    ],
    "en": {
      "title": "Digital Ordering",
      "headline": "From menu to kitchen, with fewer steps.",
      "summary": "Let guests order from their phones and route requests to the right team.",
      "why": "When a restaurant is busy, taking every order manually can create delays and transcription errors. A connected ordering flow helps staff see structured requests and manage fulfilment.",
      "features": [
        [
          "Order from the table",
          "Guests browse the menu, select items and confirm their request."
        ],
        [
          "Modifiers and notes",
          "Capture available choices, quantities and special requests."
        ],
        [
          "Order routing",
          "Send orders to the agreed POS, kitchen display or staff workflow where supported."
        ],
        [
          "Status and staff control",
          "Allow staff to confirm, amend or reject requests according to restaurant policy."
        ]
      ],
      "steps": [
        [
          "Configure your menu",
          "Define items, modifiers, service areas and order rules."
        ],
        [
          "Guests place an order",
          "A table QR opens the ordering experience."
        ],
        [
          "Route to the team",
          "The configured integration sends the order for staff or kitchen confirmation."
        ],
        [
          "Prepare and serve",
          "Staff manage fulfilment and updates."
        ]
      ],
      "fit": "Table service, quick-service venues, cafés and busy terraces.",
      "needs": "A current menu, table mapping and agreed receiving workflow. POS and kitchen integrations must be validated before launch.",
      "pricing": [
        "Number of locations and ordering channels",
        "Menu complexity and modifiers",
        "POS or kitchen integration and support"
      ],
      "example": "Guests on a busy terrace can request another round without waiting for someone to take the order."
    },
    "nl": {
      "title": "Digitaal bestellen",
      "headline": "Van menu naar keuken in minder stappen.",
      "summary": "Laat gasten via hun telefoon bestellen en stuur verzoeken naar het juiste team.",
      "why": "Tijdens drukte kan handmatig opnemen vertragingen en fouten veroorzaken. Een gekoppelde bestelstroom helpt personeel gestructureerde verzoeken af te handelen.",
      "features": [
        [
          "Bestellen aan tafel",
          "Gasten bekijken het menu, kiezen items en bevestigen hun verzoek."
        ],
        [
          "Opties en opmerkingen",
          "Leg hoeveelheden, keuzes en speciale verzoeken vast."
        ],
        [
          "Bestellingen doorsturen",
          "Stuur bestellingen naar de afgesproken kassa, keuken of medewerkers waar mogelijk."
        ],
        [
          "Status en controle",
          "Medewerkers kunnen verzoeken bevestigen, wijzigen of weigeren."
        ]
      ],
      "steps": [
        [
          "Stel het menu in",
          "Bepaal items, opties, zones en bestelregels."
        ],
        [
          "Gasten bestellen",
          "De tafel-QR opent de bestelomgeving."
        ],
        [
          "Stuur naar het team",
          "De integratie stuurt de bestelling ter bevestiging door."
        ],
        [
          "Bereid en serveer",
          "Personeel beheert de uitvoering en updates."
        ]
      ],
      "fit": "Tafelservice, snelle restaurants, cafés en drukke terrassen.",
      "needs": "Een actueel menu, tafelindeling en een afgesproken ontvangstproces. Kassa- en keukenintegraties worden vooraf gevalideerd.",
      "pricing": [
        "Aantal locaties en bestelkanalen",
        "Complexiteit van menu en opties",
        "Kassa- of keukenintegratie en ondersteuning"
      ],
      "example": "Gasten op een druk terras kunnen een extra ronde bestellen zonder te wachten op de bediening."
    },
    "photoUrl": "https://images.pexels.com/photos/37594371/pexels-photo-37594371.jpeg?cs=srgb&dl=pexels-spoton-pos-2160258094-37594371.jpg&fm=jpg"
  },
  {
    "slug": "digital-menu-boards",
    "icon": "monitor",
    "group": 1,
    "status": "quote",
    "photo": 14812895,
    "source": "https://www.pexels.com/photo/back-view-shot-of-people-ordering-on-the-counter-14812895/",
    "fallback": "/hero-slide-1.jpg",
    "alt": [
      "Digital menu boards above a restaurant counter",
      "Digitale menuschermen boven een restaurantbalie"
    ],
    "en": {
      "title": "Digital Menu Boards",
      "headline": "Make your counter work harder.",
      "summary": "Connect your counter screens with professional installation, branded menu designs and animation.",
      "why": "Static signage takes time to replace and can be hard to read during busy periods. Digital displays give you an adaptable canvas for menus, offers and consistent branding.",
      "features": [
        [
          "Screen planning and installation",
          "Assess viewing distance, mounting, power and connectivity; specify suitable displays."
        ],
        [
          "Menu design and animation",
          "Create readable layouts, branded motion content and promotional scenes."
        ],
        [
          "Screen connection",
          "Configure compatible media players and content distribution."
        ],
        [
          "Content management",
          "Agree on schedules, menu updates, support and ongoing content production."
        ]
      ],
      "steps": [
        [
          "Assess your venue",
          "Review the counter, available space, power and screen requirements."
        ],
        [
          "Design the experience",
          "Create brand-aligned menu layouts and motion content."
        ],
        [
          "Install and connect",
          "Mount and connect compatible hardware through an agreed installation plan."
        ],
        [
          "Manage and update",
          "Publish approved menus and refresh campaigns as needed."
        ]
      ],
      "fit": "Quick-service restaurants, cafés, takeaway counters and multi-site venues.",
      "needs": "Site survey, hardware and mounting approval, network access and brand/menu content. Installation responsibilities and hardware warranties are confirmed in the quote.",
      "pricing": [
        "Screen count, size and hardware",
        "Installation, cabling and media players",
        "Animation, branding and ongoing content management"
      ],
      "example": "A takeaway counter can schedule breakfast and lunch menus on the same display."
    },
    "nl": {
      "title": "Digitale menuschermen",
      "headline": "Haal meer uit je balie.",
      "summary": "Verbind schermen met professionele installatie, menuontwerp in huisstijl en animatie.",
      "why": "Statische borden kosten tijd om te vervangen. Digitale schermen zijn aanpasbaar voor menu's, acties en een consistente huisstijl.",
      "features": [
        [
          "Schermplan en installatie",
          "Beoordeel kijkafstand, montage, stroom en verbinding; selecteer geschikte schermen."
        ],
        [
          "Menuontwerp en animatie",
          "Maak leesbare layouts, motion content en promoties in huisstijl."
        ],
        [
          "Schermen verbinden",
          "Configureer compatibele mediaspelers en contentdistributie."
        ],
        [
          "Contentbeheer",
          "Spreek schema's, updates, ondersteuning en contentproductie af."
        ]
      ],
      "steps": [
        [
          "Bekijk de locatie",
          "Beoordeel balie, ruimte, stroom en schermvereisten."
        ],
        [
          "Ontwerp de ervaring",
          "Maak menu's en animaties in huisstijl."
        ],
        [
          "Installeer en verbind",
          "Monteer en verbind hardware volgens het installatieplan."
        ],
        [
          "Beheer en vernieuw",
          "Publiceer goedgekeurde menu's en vernieuw campagnes."
        ]
      ],
      "fit": "Snelle restaurants, cafés, afhaalbalies en ketens.",
      "needs": "Locatieonderzoek, goedkeuring van hardware en montage, netwerktoegang en merk- en menu-inhoud. Verantwoordelijkheden en garanties worden in de offerte vastgelegd.",
      "pricing": [
        "Aantal, formaat en hardware van schermen",
        "Installatie, bekabeling en mediaspelers",
        "Animatie, branding en doorlopend contentbeheer"
      ],
      "example": "Een afhaalbalie kan ontbijt- en lunchmenu's op hetzelfde scherm plannen."
    },
    "photoUrl": "https://images.pexels.com/photos/14812895/pexels-photo-14812895.jpeg?cs=srgb&dl=pexels-perfect-lens-14812895.jpg&fm=jpg"
  },
  {
    "slug": "ai-pos-assistant",
    "icon": "brain",
    "group": 1,
    "status": "soon",
    "photo": 12935048,
    "source": "https://www.pexels.com/photo/a-close-up-shot-of-a-cashier-using-a-point-of-sale-system-12935048/",
    "fallback": "/hero-slide-3.jpg",
    "alt": [
      "A point-of-sale touchscreen in a café",
      "Een kassascherm in een café"
    ],
    "en": {
      "title": "AI POS Assistant",
      "headline": "Ask your restaurant data a question.",
      "summary": "A planned local AI assistant that turns authorised POS data and reports into natural-language answers.",
      "why": "Managers, servers and kitchen teams often need information from different reports and screens. A local language model could make approved operational data easier to query without navigating complex dashboards.",
      "features": [
        [
          "Local language model",
          "Planned deployment on agreed local hardware, with data access scoped to the venue."
        ],
        [
          "Manager insights",
          "Ask about sales, popular dishes or trends using available reports."
        ],
        [
          "Service and kitchen questions",
          "Retrieve authorised menu or order information relevant to each role."
        ],
        [
          "Role-based access and verification",
          "Limit data by role, show sources where supported and flag uncertain answers."
        ]
      ],
      "steps": [
        [
          "Assess compatibility",
          "Review POS data access, supported exports or APIs and local hardware."
        ],
        [
          "Configure permissions",
          "Define approved data sources, user roles and retention."
        ],
        [
          "Ask a question",
          "The planned assistant retrieves relevant information and prepares an answer."
        ],
        [
          "Review the result",
          "Staff verify answers against source records before acting."
        ]
      ],
      "fit": "Managers, supervisors, front-of-house staff and kitchen teams.",
      "needs": "Coming soon. Requires a compatible POS, authorised access, local compute and validated retrieval. No automatic changes to orders or payments are promised.",
      "pricing": [
        "POS data access and integrations",
        "Local hardware and model requirements",
        "User roles, deployment and support"
      ],
      "example": "Example questions: Which dishes sold most today? Which orders are still open? How did yesterday's sales compare?"
    },
    "nl": {
      "title": "AI-kassa-assistent",
      "headline": "Stel een vraag aan je restaurantdata.",
      "summary": "Een geplande lokale AI-assistent die toegestane kassadata en rapporten omzet in antwoorden in gewone taal.",
      "why": "Managers, bediening en keuken hebben informatie uit verschillende schermen nodig. Een lokaal taalmodel kan goedgekeurde operationele data toegankelijker maken.",
      "features": [
        [
          "Lokaal taalmodel",
          "Geplande installatie op afgesproken lokale hardware met afgebakende datatoegang."
        ],
        [
          "Inzicht voor managers",
          "Vraag naar omzet, populaire gerechten en trends uit beschikbare rapporten."
        ],
        [
          "Vragen van bediening en keuken",
          "Vind toegestane menu- of bestelinformatie passend bij de rol."
        ],
        [
          "Rolrechten en controle",
          "Beperk toegang per rol, toon waar mogelijk bronnen en markeer onzekerheid."
        ]
      ],
      "steps": [
        [
          "Controleer compatibiliteit",
          "Beoordeel datatoegang, exports of API's en lokale hardware."
        ],
        [
          "Stel rechten in",
          "Definieer toegestane bronnen, rollen en bewaartermijnen."
        ],
        [
          "Stel een vraag",
          "De geplande assistent zoekt relevante informatie en formuleert een antwoord."
        ],
        [
          "Controleer het resultaat",
          "Medewerkers controleren antwoorden aan de hand van brongegevens."
        ]
      ],
      "fit": "Managers, supervisors, bediening en keukenteams.",
      "needs": "Binnenkort. Vereist een compatibele kassa, toegestane toegang, lokale rekenkracht en gevalideerde gegevensopvraging. Automatische wijzigingen van bestellingen of betalingen worden niet beloofd.",
      "pricing": [
        "Datatoegang en kassakoppelingen",
        "Lokale hardware en modelvereisten",
        "Rollen, implementatie en ondersteuning"
      ],
      "example": "Voorbeeldvragen: Welke gerechten zijn vandaag het meest verkocht? Welke bestellingen staan open? Hoe was de omzet gisteren?"
    },
    "photoUrl": "https://images.pexels.com/photos/12935048/pexels-photo-12935048.jpeg?auto=compress&dpr=1&h=750&w=1260"
  },
  {
    "slug": "ai-floor-assistant",
    "icon": "eye",
    "group": 1,
    "status": "concept",
    "photo": 19595138,
    "source": "https://www.pexels.com/photo/waiter-standing-by-table-in-restaurant-19595138/",
    "fallback": "/hero-slide-3.jpg",
    "alt": [
      "Restaurant staff serving guests in a dining room",
      "Bediening helpt gasten in een restaurant"
    ],
    "en": {
      "title": "AI Floor Assistant",
      "headline": "Notice service needs sooner.",
      "summary": "A proposed visual assistant that flags possible service needs at tables and notifies the appropriate staff.",
      "why": "During peak hours, a guest request or a table waiting for an order can be missed. The concept is to support service teams with timely table-level signals, not replace human judgement.",
      "features": [
        [
          "Table-level service signals",
          "Proposed detection of prolonged waits or possible guest requests, such as a raised hand."
        ],
        [
          "Prioritised alerts",
          "Route configurable alerts to a waiter, supervisor or manager for confirmation."
        ],
        [
          "Human review",
          "Staff decide whether a table needs attention; false alerts can be dismissed."
        ],
        [
          "Privacy-first planning",
          "Evaluate limited camera coverage, minimal retention and no facial recognition or individual performance scoring in the proposed design."
        ]
      ],
      "steps": [
        [
          "Assess suitability",
          "Review whether camera-based assistance is necessary and proportionate; consider less intrusive alternatives."
        ],
        [
          "Configure approved zones",
          "Define table areas, permitted signals and alert recipients after privacy review."
        ],
        [
          "Flag possible needs",
          "The proposed system identifies a possible service event, with confidence and limitations."
        ],
        [
          "Staff confirm and respond",
          "The team checks the situation and resolves or dismisses the alert."
        ]
      ],
      "fit": "Busy dining rooms and venues with complex service zones, subject to privacy assessment.",
      "needs": "Concept; availability on request. Camera compatibility, privacy impact assessment where required, lawful basis, guest and staff transparency, retention limits, security and accuracy testing must be reviewed before any deployment.",
      "pricing": [
        "Number of locations and approved camera zones",
        "Compatible hardware and processing setup",
        "Privacy review, calibration and support"
      ],
      "example": "A table may have been waiting beyond an agreed threshold. The system could send a table-level reminder for staff to check, rather than automatically judging individuals."
    },
    "nl": {
      "title": "AI-zaalassistent",
      "headline": "Merk servicebehoeften eerder op.",
      "summary": "Een voorgestelde visuele assistent die mogelijke servicebehoeften aan tafels signaleert en het juiste personeel waarschuwt.",
      "why": "Tijdens piekuren kan een verzoek of wachtende tafel over het hoofd worden gezien. Het concept ondersteunt teams met signalen op tafelniveau en vervangt geen menselijk oordeel.",
      "features": [
        [
          "Servicesignalen per tafel",
          "Voorgestelde detectie van lange wachttijden of mogelijke verzoeken, zoals een opgestoken hand."
        ],
        [
          "Gerichte meldingen",
          "Stuur instelbare meldingen naar bediening, supervisor of manager ter bevestiging."
        ],
        [
          "Menselijke controle",
          "Medewerkers bepalen of aandacht nodig is en kunnen onjuiste meldingen afwijzen."
        ],
        [
          "Privacybewuste planning",
          "Beoordeel beperkte cameradekking, minimale bewaartermijnen en geen gezichtsherkenning of individuele prestatiescores in het voorgestelde ontwerp."
        ]
      ],
      "steps": [
        [
          "Beoordeel geschiktheid",
          "Toets noodzaak en proportionaliteit; overweeg minder ingrijpende alternatieven."
        ],
        [
          "Stel goedgekeurde zones in",
          "Definieer tafels, toegestane signalen en ontvangers na privacybeoordeling."
        ],
        [
          "Signaleer mogelijke behoefte",
          "Het voorgestelde systeem signaleert een mogelijke servicegebeurtenis met beperkingen."
        ],
        [
          "Personeel controleert",
          "Het team controleert de situatie en handelt of negeert de melding."
        ]
      ],
      "fit": "Drukke restaurants met complexe servicezones, na privacybeoordeling.",
      "needs": "Concept; beschikbaarheid op aanvraag. Cameracompatibiliteit, waar nodig een gegevensbeschermingseffectbeoordeling, rechtsgrond, transparantie, bewaartermijnen, beveiliging en nauwkeurigheid moeten vooraf worden beoordeeld.",
      "pricing": [
        "Aantal locaties en goedgekeurde camerazones",
        "Compatibele hardware en verwerking",
        "Privacybeoordeling, kalibratie en ondersteuning"
      ],
      "example": "Een tafel wacht mogelijk langer dan de afgesproken grens. Het systeem kan een melding op tafelniveau sturen, zonder individuen automatisch te beoordelen."
    },
    "photoUrl": "https://images.pexels.com/photos/19595138/pexels-photo-19595138/free-photo-of-waiter-standing-by-table-in-restaurant.jpeg?auto=compress&dpr=1&h=750&w=1260"
  }
];
export function copy(s:Solution,lang:"EN"|"NL"){return lang==="NL"?s.nl:s.en;}
export function statusLabel(s:Solution,nl:boolean){return s.status==="soon"?(nl?"Binnenkort":"Coming soon"):s.status==="concept"?(nl?"Concept · op aanvraag":"Concept · on request"):s.status==="pilot"?(nl?"Pilot":"Pilot programme"):"";}
export function contactLink(subject:string, nl:boolean){return "mailto:hello@dongypay.com?subject="+encodeURIComponent((nl?"Dongy offerte: ":"Dongy quote: ")+subject)+"&body="+encodeURIComponent(nl?"Hallo Dongy,\n\nIk wil graag meer informatie.\nNaam restaurant:\nAantal locaties:\nHuidig kassasysteem:\nGewenste oplossing:\n":"Hello Dongy,\n\nI would like to discuss this solution.\nRestaurant name:\nNumber of venues:\nCurrent POS:\nRequirements:\n");}
