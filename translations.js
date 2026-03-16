/* ============================================================
   TRANSLATIONS.JS — Bilingual FR / EN dictionary
   Dr. François Nguilla Kooh — Portfolio Website
   ============================================================ */

const translations = {
  fr: {
    /* ---- NAV ---- */
    nav_home:        "Accueil",
    nav_about:       "À propos",
    nav_expertise:   "Expertise",
    nav_publications:"Publications",
    nav_media:       "Médias & Reconnaissance",
    nav_leadership:  "Leadership",
    nav_gallery:     "Galerie",
    nav_news:        "Actualités & Réflexions",
    nav_contact:     "Contact",

    /* ---- HERO ---- */
    hero_title:      "Dr. François Nguilla Kooh",
    hero_subtitle1:  "RSI & RSSI",
    hero_subtitle2:  "Executive MBA – Risk Management",
    hero_subtitle3:  "Cybersécurité – Intelligence Économique",
    hero_typed:      ["Expert Cybersécurité", "Intelligence Économique", "Infrastructures Ferroviaires", "Stratège & Conférencier"],
    hero_btn1:       "Voir les Publications",
    hero_btn2:       "Me Contacter",

    /* ---- ABOUT ---- */
    about_section_title: "À propos",
    about_title:     "Dr. François Nguilla Kooh",
    about_subtitle:  "RSI | RSSI | Executive MBA | Docteur en Sciences",
    about_p1:        "Dr. François Nguilla Kooh est un expert reconnu en cybersécurité, intelligence économique et management des risques. Fort d'un Executive MBA spécialisé en gestion des risques et d'un doctorat en sciences, il allie vision stratégique et expertise opérationnelle au service des organisations.",
    about_p2:        "Auteur et co-auteur de travaux de référence sur la souveraineté ferroviaire et la sécurité des systèmes critiques, il intervient régulièrement comme conférencier et expert auprès d'institutions internationales et d'entreprises du CAC40.",
    about_conviction1: "Le transport ferroviaire comme enjeu majeur de souveraineté et de développement durable.",
    about_conviction2: "La cybersécurité comme levier de croissance, d'opportunités et de confiance dans les affaires.",
    about_conv_label: "Convictions fondatrices",
    about_card1:     "Cybersécurité",
    about_card2:     "Intelligence Économique",
    about_card3:     "Risk Management",
    about_card4:     "Infrastructures Stratégiques",

    /* ---- EXPERTISE ---- */
    expertise_section_title: "Expertise",
    exp1_title: "Gouvernance Cybersécurité",
    exp1_desc:  "Mise en place de politiques de sécurité, conformité NIS2, ISO 27001 et gestion des risques cyber à l'échelle de l'entreprise.",
    exp2_title: "Intelligence Économique",
    exp2_desc:  "Veille stratégique, protection du patrimoine informationnel et influence dans les environnements compétitifs globaux.",
    exp3_title: "Risk Management",
    exp3_desc:  "Identification, évaluation et traitement des risques opérationnels, systémiques et cyber pour les organisations critiques.",
    exp4_title: "Infrastructures Ferroviaires",
    exp4_desc:  "Sécurité et résilience des systèmes ferroviaires intelligents, convergence IT/OT et protection des infrastructures critiques.",
    exp5_title: "IA & Cybersécurité",
    exp5_desc:  "Intégration de l'intelligence artificielle dans les stratégies de défense cyber et détection avancée des menaces.",
    exp6_title: "Convergence IT & OT",
    exp6_desc:  "Architecture de sécurité unifiée pour les environnements industriels et technologiques hybrides.",
    exp7_title: "Zero Trust Security",
    exp7_desc:  "Conception et déploiement d'architectures Zero Trust pour les organisations publiques et privées.",
    exp8_title: "Souveraineté & Infrastructures",
    exp8_desc:  "Protection des infrastructures critiques nationales et stratégies de souveraineté numérique et physique.",

    /* ---- PUBLICATIONS ---- */
    pub_section_title: "Publications",
    pub_title:    "Railway, an Instrument of Sovereignty and Power",
    pub_subtitle: "Co-auteur — Le Ferroviaire, Instrument de Puissance",
    pub_desc:     "Le transport ferroviaire apporte une contribution incomparable à la vie des populations et au développement des pays. Cet ouvrage explore la géopolitique, les batailles juridiques, l'innovation technologique, l'intelligence artificielle, la cybersécurité et la résilience des infrastructures ferroviaires face aux risques systémiques.",
    pub_topic1:   "Géopolitique des infrastructures ferroviaires",
    pub_topic2:   "Innovation technologique",
    pub_topic3:   "Intelligence artificielle",
    pub_topic4:   "Cybersécurité",
    pub_topic5:   "Architecture Zero Trust",
    pub_topic6:   "Convergence IT et OT",
    pub_btn_publisher: "Éditeur",
    pub_btn_amazon:    "Amazon",
    pub_btn_fnac:      "Fnac",
    pub_key_topics:    "Thèmes clés",

    /* ---- NEWS ---- */
    news_section_title: "Actualités & Réflexions",
    news_card1_tag:  "LinkedIn",
    news_card1_date: "Décembre 2023",
    news_card1_title:"Recommandé par MEDEF International",
    news_card1_desc: "Le newsletter de décembre 2023 du MEDEF International recommande l'ouvrage « Railway, an Instrument of Sovereignty and Power » dans sa sélection de références stratégiques pour les décideurs économiques.",
    news_card1_btn:  "Lire le post LinkedIn",
    news_card2_tag:  "LinkedIn",
    news_card2_date: "2024",
    news_card2_title:"Annonce de Publication — Version Anglaise",
    news_card2_desc: "Présentation officielle de la version anglaise de l'ouvrage et partage des retours de lecteurs issus d'institutions académiques et professionnelles à l'échelle internationale.",
    news_card2_btn:  "Voir le post LinkedIn",

    /* ---- MEDIA ---- */
    media_section_title: "Médias & Reconnaissance",
    media_p1_caption: "Échanges et réflexions partagés avec l'Ambassadeur de la République du Cameroun au Sénégal, au Mali, en Mauritanie et en Gambie.",
    media_p2_caption: "Récipiendaire de la Médaille de la Jeunesse, des Sports et de l'Engagement Associatif, reconnaissant l'engagement pour l'intérêt public.",
    media_p3_caption: "Reconnaissance par le CSE de la SNCF où l'auteur a dédicacé des exemplaires de son ouvrage aux lauréats sélectionnés.",
    media_p4_caption: "Présence et interventions lors d'événements stratégiques et institutionnels de haut niveau.",

    /* ---- LEADERSHIP ---- */
    leadership_section_title: "Leadership",
    leadership_title:  "Leadership au-delà du Corporate",
    leadership_subtitle: "Président de Club de Taekwondo",
    leadership_p1:   "En parallèle de ses responsabilités professionnelles, Dr. Nguilla Kooh s'engage activement dans le développement communautaire et la formation des jeunes leaders à travers la direction d'un club de taekwondo.",
    leadership_p2:   "Récipiendaire de la Médaille du Dirigeant Bénévole, il incarne les valeurs de discipline, de persévérance et d'engagement citoyen qui sont au cœur de sa vision du leadership.",
    leadership_card1_title: "Engagement Communautaire",
    leadership_card1_desc:  "Implication active dans le tissu social local et développement des liens intergénérationnels.",
    leadership_card2_title: "Développement des Jeunes",
    leadership_card2_desc:  "Formation à la discipline, aux valeurs sportives et au dépassement de soi.",
    leadership_card3_title: "Leadership Citoyen",
    leadership_card3_desc:  "Exemple de l'engagement associatif comme complément indispensable à l'excellence professionnelle.",
    leadership_btn:  "Voir la récompense",

    /* ---- TESTIMONIALS ---- */
    test_section_title: "Témoignages",
    test1_text:  "\"Un expert rare qui sait conjuguer vision stratégique, maîtrise technique et pédagogie. Ses analyses sur la cybersécurité ferroviaire sont une référence incontournable.\"",
    test1_name:  "Directeur Général, Groupe Ferroviaire International",
    test2_text:  "\"L'ouvrage de Dr. Nguilla Kooh offre une perspective unique sur les enjeux de souveraineté liés aux infrastructures critiques. Une lecture essentielle pour tout décideur.\"",
    test2_name:  "Chercheur Senior, Institut de Géopolitique",
    test3_text:  "\"Sa capacité à relier cybersécurité, intelligence économique et enjeux géopolitiques est exceptionnelle. Un intervenant qui marque les esprits.\"",
    test3_name:  "Responsable Sécurité, CAC40",

    /* ---- CONTACT ---- */
    contact_section_title: "Contact",
    contact_title:   "Entrer en Contact",
    contact_subtitle:"Pour toute demande de conférence, d'expertise ou de collaboration.",
    contact_phone:   "Téléphone",
    contact_whatsapp:"WhatsApp",
    contact_email:   "Email",
    contact_linkedin:"LinkedIn",

    /* ---- FOOTER ---- */
    footer_nav_title:    "Navigation",
    footer_social_title: "Réseaux",
    footer_copyright:    "© Dr. François Nguilla Kooh – Tous droits réservés. Design by",
    footer_tagline:      "Expert en Cybersécurité & Intelligence Économique"
  },

  en: {
    /* ---- NAV ---- */
    nav_home:        "Home",
    nav_about:       "About",
    nav_expertise:   "Expertise",
    nav_publications:"Publications",
    nav_media:       "Media & Recognition",
    nav_leadership:  "Leadership",
    nav_gallery:     "Gallery",
    nav_news:        "News & Reflections",
    nav_contact:     "Contact",

    /* ---- HERO ---- */
    hero_title:      "Dr. François Nguilla Kooh",
    hero_subtitle1:  "RSI & CISO",
    hero_subtitle2:  "Executive MBA – Risk Management",
    hero_subtitle3:  "Cybersecurity – Economic Intelligence",
    hero_typed:      ["Cybersecurity Expert", "Economic Intelligence", "Railway Infrastructure", "Strategist & Speaker"],
    hero_btn1:       "View Publications",
    hero_btn2:       "Contact Me",

    /* ---- ABOUT ---- */
    about_section_title: "About",
    about_title:     "Dr. François Nguilla Kooh",
    about_subtitle:  "RSI | CISO | Executive MBA | PhD in Sciences",
    about_p1:        "Dr. François Nguilla Kooh is a recognised expert in cybersecurity, economic intelligence and risk management. Holding an Executive MBA specialised in risk management and a PhD in sciences, he combines strategic vision with operational expertise in service of organisations.",
    about_p2:        "Author and co-author of landmark works on railway sovereignty and critical systems security, he regularly speaks as an expert at international institutions and CAC40 companies.",
    about_conviction1: "Railway transport as a major issue of sovereignty and sustainable development.",
    about_conviction2: "Cybersecurity as a lever for growth, opportunity and trust in business.",
    about_conv_label: "Founding Convictions",
    about_card1:     "Cybersecurity",
    about_card2:     "Economic Intelligence",
    about_card3:     "Risk Management",
    about_card4:     "Strategic Infrastructure",

    /* ---- EXPERTISE ---- */
    expertise_section_title: "Expertise",
    exp1_title: "Cybersecurity Governance",
    exp1_desc:  "Security policy implementation, NIS2 & ISO 27001 compliance, and enterprise-wide cyber risk management.",
    exp2_title: "Economic Intelligence",
    exp2_desc:  "Strategic monitoring, protection of informational assets and influence in global competitive environments.",
    exp3_title: "Risk Management",
    exp3_desc:  "Identification, assessment and treatment of operational, systemic and cyber risks for critical organisations.",
    exp4_title: "Railway Infrastructure",
    exp4_desc:  "Security and resilience of smart rail systems, IT/OT convergence and critical infrastructure protection.",
    exp5_title: "AI & Cybersecurity",
    exp5_desc:  "Integration of artificial intelligence into cyber defence strategies and advanced threat detection.",
    exp6_title: "IT & OT Convergence",
    exp6_desc:  "Unified security architecture for hybrid industrial and technological environments.",
    exp7_title: "Zero Trust Security",
    exp7_desc:  "Design and deployment of Zero Trust architectures for public and private organisations.",
    exp8_title: "Sovereignty & Infrastructure",
    exp8_desc:  "Protection of national critical infrastructure and strategies for digital and physical sovereignty.",

    /* ---- PUBLICATIONS ---- */
    pub_section_title: "Publications",
    pub_title:    "Railway, an Instrument of Sovereignty and Power",
    pub_subtitle: "Co-author — Le Ferroviaire, Instrument de Puissance",
    pub_desc:     "Rail transport makes an incomparable contribution to the lives of populations and the development of countries. The book explores geopolitics, legal battles, technological innovation, artificial intelligence, cybersecurity, and the resilience of railway infrastructures in the face of systemic risks.",
    pub_topic1:   "Geopolitics of railway infrastructure",
    pub_topic2:   "Technological innovation",
    pub_topic3:   "Artificial intelligence",
    pub_topic4:   "Cybersecurity",
    pub_topic5:   "Zero Trust architecture",
    pub_topic6:   "IT and OT convergence",
    pub_btn_publisher: "Publisher",
    pub_btn_amazon:    "Amazon",
    pub_btn_fnac:      "Fnac",
    pub_key_topics:    "Key Topics",

    /* ---- NEWS ---- */
    news_section_title: "News & Reflections",
    news_card1_tag:  "LinkedIn",
    news_card1_date: "December 2023",
    news_card1_title:"Recommended by MEDEF International",
    news_card1_desc: "The December 2023 newsletter of MEDEF International recommends the book 'Railway, an Instrument of Sovereignty and Power' in its strategic references selection for economic decision-makers.",
    news_card1_btn:  "Read the LinkedIn Post",
    news_card2_tag:  "LinkedIn",
    news_card2_date: "2024",
    news_card2_title:"Publication Announcement — English Edition",
    news_card2_desc: "Official presentation of the English edition and sharing of feedback from readers at academic and professional institutions internationally.",
    news_card2_btn:  "View LinkedIn Post",

    /* ---- MEDIA ---- */
    media_section_title: "Media & Recognition",
    media_p1_caption: "Discussion and reflections shared with the Ambassador of the Republic of Cameroon to Senegal, Mali, Mauritania, and The Gambia.",
    media_p2_caption: "Recipient of the Medal of Youth, Sports and Associative Engagement recognising commitment to the public interest.",
    media_p3_caption: "Recognition by SNCF CSE where the author signed copies of his book for selected winners.",
    media_p4_caption: "Attendance and interventions at high-level strategic and institutional events.",

    /* ---- LEADERSHIP ---- */
    leadership_section_title: "Leadership",
    leadership_title:  "Leadership Beyond the Corporate World",
    leadership_subtitle: "President of a Taekwondo Club",
    leadership_p1:   "Alongside his professional responsibilities, Dr. Nguilla Kooh actively engages in community development and the formation of young leaders through the direction of a taekwondo club.",
    leadership_p2:   "Recipient of the Volunteer Leader Medal, he embodies the values of discipline, perseverance and civic engagement that are at the heart of his vision of leadership.",
    leadership_card1_title: "Community Engagement",
    leadership_card1_desc:  "Active involvement in the local social fabric and development of intergenerational connections.",
    leadership_card2_title: "Youth Development",
    leadership_card2_desc:  "Training in discipline, sporting values and surpassing oneself.",
    leadership_card3_title: "Civic Leadership",
    leadership_card3_desc:  "A model of associative commitment as an indispensable complement to professional excellence.",
    leadership_btn:  "View the Award",

    /* ---- TESTIMONIALS ---- */
    test_section_title: "Testimonials",
    test1_text:  "\"A rare expert who combines strategic vision, technical mastery and pedagogy. His analyses on railway cybersecurity are an essential reference.\"",
    test1_name:  "CEO, International Railway Group",
    test2_text:  "\"Dr. Nguilla Kooh's work offers a unique perspective on sovereignty challenges related to critical infrastructure. Essential reading for any decision-maker.\"",
    test2_name:  "Senior Researcher, Institute of Geopolitics",
    test3_text:  "\"His ability to connect cybersecurity, economic intelligence and geopolitical issues is exceptional. A speaker who leaves a lasting impression.\"",
    test3_name:  "Security Director, CAC40",

    /* ---- CONTACT ---- */
    contact_section_title: "Contact",
    contact_title:   "Get in Touch",
    contact_subtitle:"For any conference, expertise or collaboration request.",
    contact_phone:   "Phone",
    contact_whatsapp:"WhatsApp",
    contact_email:   "Email",
    contact_linkedin:"LinkedIn",

    /* ---- FOOTER ---- */
    footer_nav_title:    "Navigation",
    footer_social_title: "Social",
    footer_copyright:    "© Dr. François Nguilla Kooh – All rights reserved. Design by",
    footer_tagline:      "Cybersecurity & Economic Intelligence Expert"
  }
};
