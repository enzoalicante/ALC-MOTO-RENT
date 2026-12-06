/* =========================================================
   ALC MOTO RENT - CONFIGURACIÓN
   >>> Cambia aquí tu número de teléfono / WhatsApp <<<
   phone: prefijo de país + número, SIN "+" y SIN espacios.
          Ejemplo España: "34612345678"
   ========================================================= */
const CONFIG = {
  phone: "34628527035",
  phoneDisplay: "+34 628 52 70 35",
  whatsappMessage: {
    es: "Hola ALC Moto Rent, me gustaría alquilar la Honda CB500X.\nFecha: \nDuración: \nEntrega a domicilio o recogida en Gran Alacant: ",
    en: "Hi ALC Moto Rent, I would like to rent the Honda CB500X.\nDate: \nDuration: \nHome delivery or pick-up in Gran Alacant: ",
    fr: "Bonjour ALC Moto Rent, je voudrais louer la Honda CB500X.\nDate : \nDurée : \nLivraison ou retrait à Gran Alacant : "
  },
  interestedIn: { es: "Modalidad:", en: "Option:", fr: "Formule :" },

  /* Redes sociales: pega aquí el enlace completo de cada perfil.
     Si una queda vacía (""), su icono no se muestra. */
  social: {
    tiktok: "",      // ej. "https://www.tiktok.com/@tu_usuario"
    instagram: "",   // ej. "https://www.instagram.com/tu_usuario"
    facebook: ""     // ej. "https://www.facebook.com/tu_pagina"
  }
};

/* =========================================================
   TEXTOS EN INGLÉS
   El español está directamente en index.html.
   La clave (ej. "hero.title") es el atributo data-i18n.
   ========================================================= */
const EN = {
  "nav.bike": "The bike",
  "nav.included": "Included",
  "nav.delivery": "Delivery",
  "nav.how": "How to book",
  "nav.routes": "Routes",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",

  "hero.eyebrow": "Gran Alacant · Alicante · 7 days a week",
  "hero.title": 'Rent the <span class="neon">Honda CB500X</span> by the hour or by the day',
  "hero.lead": "Full riding gear for two, panniers and top case. <strong>Everything is handled remotely in our mobile app</strong>: when you arrive the bike is ready, a quick check of the vehicle's condition and off you go to enjoy it! Pick it up in Gran Alacant or we bring it wherever you want.",
  "hero.ctaWa": "Book on WhatsApp",
  "hero.ctaCall": "Call",
  "hero.b1": "Certified gear for 2",
  "hero.b2": "Everything in the app",
  "hero.b3": "Delivery or pick-up in Gran Alacant",
  "flow.1": "WhatsApp",
  "flow.2": "Book & pay in the app",
  "flow.3": "Pick-up in Gran Alacant, or home delivery wherever you want",
  "flow.4": "Quick vehicle check and enjoy!",
  "call.label": "WhatsApp & calls",
  "call.sub": "Available 7/7 · Fast replies",
  "hero.b4": "Available 7/7",
  "hero.b5": "Insurance included",
  "hero.b6": "No deposit",
  "nodep.stamp": "No deposit",
  "nodep.title": "No deposit",
  "nodep.text": "We do not block any amount on your card: rent with no deposit and no worries.",
  "nodep.pill": "No deposit · Insurance included · Gear for 2",
  "plan.nodep": "No deposit",
  "faq.q9": "Do I have to leave a deposit?",
  "faq.a9": "No. At ALC Moto Rent you rent with no deposit: we do not ask for a deposit or block money on your card.",

  "bike.tag": "Available",
  "bike.eyebrow": "The bike",
  "bike.text": "A comfortable, easy-to-ride adventure bike, perfect for the city and for exploring the Costa Blanca as a couple. It comes ready to travel: side panniers and top case fitted, with plenty of room for your things.",
  "bike.s1": "Twin cylinder",
  "bike.s2": "A2 licence",
  "bike.s3": "Fuel tank",
  "bike.s4": "Panniers + top case",
  "bike.s5": "Avg. consumption /100 km",
  "bike.s6": "Approx. range",
  "ticker.label": "Routes from Alicante",
  "ticker.salinas": "Santa Pola salt flats",
  "ticker.baleares": "Balearic Islands",
  "ticker.more": "and much more",
  "bike.cta": "Check availability",

  "inc.eyebrow": "All included",
  "inc.title": "You just have to get on",
  "inc.text": "No hidden extras: the price includes everything you need to ride.",
  "inc.f1.t": "Gear for 2",
  "inc.f1.p": "2 helmets, 2 jackets and 2 pairs of gloves for you and your passenger. All certified and cleaned regularly.",
  "inc.f2.t": "Panniers & top case",
  "inc.f2.p": "Large storage capacity for luggage, shopping or a beach day.",
  "inc.f3.t": "Everything in the app",
  "inc.f3.p": "Booking, insurance and payment done remotely from your phone. When you pick up the bike, everything is ready: no paperwork, no waiting.",
  "inc.f4.t": "Delivery & pick-up",
  "inc.f4.p": "We bring the bike by van wherever you want and collect it when you are done.",
  "inc.f5.t": "Available 7/7",
  "inc.f5.p": "Every day of the week, weekends and holidays included.",
  "inc.f6.t": "Insurance included",
  "inc.f6.p": "Insurance included in the rental, with several cover options to suit your needs and your budget.",

  "media.eyebrow": "On the road",
  "media.title": "Rent. Explore. Enjoy.",

  "del.eyebrow": "Delivery service",
  "del.title": "We bring it, or you pick it up",
  "del.text": "Hotel, apartment, airport or your home: our vans deliver the bike and the gear, and we pick it up when you finish. Prefer to come to us? Pick the bike up directly in Gran Alacant.",
  "del.pickup": "Pick-up in Gran Alacant",
  "del.spain.t": "Touring Spain? We bring it to you",
  "del.spain.p": "Delivery available anywhere in Spain for your motorbike trip. Tailor-made quote depending on destination and dates.",
  "del.spain.btn": "Get a quote",
  "del.airport": "Airport",
  "del.hotel": "Hotel",
  "del.home": "Your home",
  "del.train": "Train station",

  "prices.eyebrow": "Rental",
  "prices.title": "As long as you like",
  "prices.text": "A few hours, a day or your whole stay. Tell us when and for how long and we will send you the price right away.",
  "plan.ask": "Ask us",
  "plan.equip": "Gear for 2",
  "plan.app": "Managed in the app",
  "plan.ins": "Insurance to suit you",
  "plan.btn": "Get a price",
  "plan1.title": "Hourly",
  "plan1.l1": "Ideal for a quick ride",
  "plan2.badge": "Most popular",
  "plan2.title": "Daily",
  "plan2.l1": "A full day on the road",
  "plan3.title": "Multi-day",
  "plan3.l1": "Special multi-day price",
  "plan3.l2": "Perfect for holidays",
  "plan3.l3": "Panniers and top case for touring",

  "how.eyebrow": "How to book",
  "how.title": "All from your phone, then ride",
  "app.title": "100% remote, in the app",
  "app.text": "Booking, insurance and payment are handled in our mobile app, wherever you are. When you arrive the bike is ready and waiting: a quick check of the vehicle's condition and enjoy the ride!",
  "how.s1.title": "Message us on WhatsApp",
  "how.s1.text": "Tell us when and for how long you would like to rent the bike. We confirm availability and price within minutes.",
  "how.s2.title": "Everything remote, in the app",
  "how.s2.text": "We send you the link to our app: book, choose your insurance and pay from your phone. No paperwork at handover.",
  "how.s3.title": "Ready when you arrive",
  "how.s3.text": "The bike is waiting for you, prepared with gear for 2, panniers and top case. Pick it up in Gran Alacant or we bring it wherever you want.",
  "how.s4.title": "Check and enjoy!",
  "how.s4.text": "A quick check of the vehicle's condition in a few minutes and the bike is yours. Enjoy the Costa Blanca!",

  "routes.eyebrow": "Routes",
  "routes.title": "Ideas for your ride",
  "routes.text": "Sea, mountains, historic villages and nature: from Gran Alacant it is all within reach. Pick what you fancy:",
  "routes.short": "Short ride",
  "routes.half": "Half day",
  "routes.full": "Full day",
  "routes.multi": "Several days",
  "rf.all": "All",
  "rf.costa": "Coast & beaches",
  "rf.cultura": "Culture & villages",
  "rf.natura": "Nature & bends",
  "rf.escapada": "Getaways",
  "rc.costa": "Coast",
  "rc.cultura": "Culture",
  "rc.natura": "Nature",
  "rc.escapada": "Getaway",
  "routes.r1": "Flamingos, pink salt flats, a lighthouse and beaches minutes from Gran Alacant.",
  "routes.elche": "The Palm Grove, a UNESCO World Heritage Site, the Huerto del Cura garden and the Basilica of Santa María, 20 minutes from Gran Alacant.",
  "routes.t.stb": "Santa Bárbara Castle",
  "routes.stb": "Ride up to the castle on Mount Benacantil, with views over the whole bay of Alicante, then stroll through the Santa Cruz quarter and the Explanada.",
  "routes.t.tab": "Tabarca Island",
  "routes.tab": "Leave the bike at Santa Pola harbour and take the boat to the small walled island: crystal-clear coves, a marine reserve and fish caldero.",
  "routes.torre": "The pink lagoon, the seafront promenade and the coves of Orihuela Costa, along the southern coast road.",
  "routes.ori": "The cathedral, the Santo Domingo college and an old town full of churches and palaces, at the foot of the sierra.",
  "routes.nov": "The Sanctuary of La Magdalena, a modernist church inspired by Gaudí, next to La Mola castle and the Modernist House Museum.",
  "routes.t.can": "Canelobre Caves",
  "routes.can": "A winding road through the Cabeçó d'Or range to a cave with one of the highest natural vaults in Spain.",
  "routes.r2": "Colourful houses by the sea, the Valor Chocolate Museum and the coast road to Benidorm.",
  "routes.algar": "Waterfalls and turquoise pools in Callosa d'en Sarrià. Bring a swimsuit in summer and combine it with nearby Guadalest.",
  "routes.r3": "Mountain bends up to a village perched on the rock, with its castle and turquoise reservoir.",
  "routes.altea": "Altea's white old town and its blue-domed church, and the Peñón de Ifach rock in Calpe.",
  "routes.rates": "A biker favourite: bends between Parcent and Tàrbena with sea views, and the Vall de Laguart right next to it.",
  "routes.r4": "Mountain passes, the home of turrón nougat and Alcoy's old town between bridges. The Font Roja natural park is close by.",
  "routes.vil": "Two medieval castles above their villages and the Treasure of Villena, Bronze Age gold jewellery, in the local museum.",
  "routes.boc": "A medieval village hanging over the rock, with the Covetes dels Moros cave dwellings and a bullring carved into the stone.",
  "routes.t.den": "Dénia · Xàbia",
  "routes.r5": "Dénia's castle and the Montgó, Cape San Antonio and the coves of Xàbia (Jávea).",
  "routes.r6": "Take the bike on the ferry from Dénia and discover Ibiza or Mallorca on two wheels.",

  "faq.eyebrow": "FAQ",
  "faq.title": "Questions?",
  "faq.q1": "Which licence do I need?",
  "faq.a1": "The Honda CB500X requires an A2 or A motorcycle licence. A car licence (B) is not enough.",
  "faq.q2": "Which documents should I bring?",
  "faq.a2": "Your valid motorcycle licence and ID card or passport. We explain all the conditions on WhatsApp before you book.",
  "faq.q3": "What gear is included?",
  "faq.a3": "Gear for 2 people: 2 helmets, 2 jackets and 2 pairs of gloves. All the gear is certified and cleaned regularly. The bike comes with side panniers and a top case.",
  "faq.q4": "Can you deliver the bike?",
  "faq.a4": "Yes. Our vans deliver and collect the bike wherever you want in the Gran Alacant and Alicante area. If you prefer, you can also pick it up directly in Gran Alacant.",
  "faq.q8": "How do I book and pay?",
  "faq.a8": "All from your phone, remotely. After chatting on WhatsApp we send you the link to our app, where you book, choose your insurance and pay in a few minutes. No paperwork when you pick up the bike.",
  "faq.q5": "How long does the pick-up take?",
  "faq.a5": "Just a few minutes. Since everything is handled beforehand in the app, the bike is ready when you arrive: a quick check of the vehicle's condition and you can enjoy it.",
  "faq.q7": "Is insurance included?",
  "faq.a7": "Yes, insurance is included in the rental. We also offer several insurance options so you can choose the cover that best fits your needs and your budget. We explain them on WhatsApp.",
  "faq.q6": "How do I book?",
  "faq.a6": "Message us on WhatsApp and tell us when and for how long you want the bike. We reply fast, 7 days a week.",

  "contact.eyebrow": "Contact",
  "contact.title": "Your Costa Blanca adventure starts here",
  "contact.text": "Message us on WhatsApp and tell us when and for how long you would like to rent the bike. We reply right away and you finish the booking and payment from your phone.",
  "contact.wa": "Message on WhatsApp",
  "contact.call": "Call",
  "contact.phone": "Phone / WhatsApp",
  "contact.hours": "Opening hours",
  "contact.hoursVal": "7 days a week",
  "contact.where": "Area",

  "footer.rights": "All rights reserved.",
  "footer.slogan": "Rent. Explore. Enjoy."
};

/* =========================================================
   TEXTES EN FRANÇAIS (même principe que l'anglais)
   ========================================================= */
const FR = {
  "nav.bike": "La moto",
  "nav.included": "Inclus",
  "nav.delivery": "Livraison",
  "nav.how": "Réserver",
  "nav.routes": "Itinéraires",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  "hero.eyebrow": "Gran Alacant · Alicante · 7j/7",
  "hero.title": "Louez la <span class=\"neon\">Honda CB500X</span> à l'heure ou à la journée",
  "hero.lead": "Équipement complet pour deux, valises et top case. <strong>Tout se gère à distance depuis notre application mobile</strong> : à votre arrivée la moto est prête, inspection rapide de l'état du véhicule et vous pouvez en profiter ! Retrait à Gran Alacant ou livraison où vous voulez.",
  "hero.ctaWa": "Réserver sur WhatsApp",
  "hero.ctaCall": "Appeler",
  "hero.b1": "Équipement homologué pour 2",
  "hero.b2": "Tout depuis l'appli",
  "hero.b3": "Livraison ou retrait à Gran Alacant",
  "flow.1": "WhatsApp",
  "flow.2": "Réservation et paiement dans l'appli",
  "flow.3": "Retrait à Gran Alacant, ou livraison où vous voulez",
  "flow.4": "Inspection rapide du véhicule et profitez !",
  "call.label": "WhatsApp et appels",
  "call.sub": "Disponible 7j/7 · Réponse rapide",
  "hero.b4": "Disponible 7j/7",
  "hero.b5": "Assurance incluse",
  "hero.b6": "Sans caution",
  "nodep.stamp": "Sans caution",
  "nodep.title": "Sans caution",
  "nodep.text": "Aucun montant bloqué sur votre carte : louez sans dépôt de garantie et sans souci.",
  "nodep.pill": "Sans caution · Assurance incluse · Équipement pour 2",
  "plan.nodep": "Sans caution",
  "faq.q9": "Faut-il laisser une caution ?",
  "faq.a9": "Non. Chez ALC Moto Rent, vous louez sans caution : aucun dépôt demandé et rien de bloqué sur votre carte.",
  "bike.tag": "Disponible",
  "bike.eyebrow": "La moto",
  "bike.text": "Un trail confortable et facile à prendre en main, parfait pour la ville et pour parcourir la Costa Blanca à deux. Elle est prête à voyager : valises latérales et top case montés, avec beaucoup de place pour vos affaires.",
  "bike.s1": "Bicylindre",
  "bike.s2": "Permis A2",
  "bike.s3": "Réservoir",
  "bike.s4": "Valises + top case",
  "bike.s5": "Conso. moyenne /100 km",
  "bike.s6": "Autonomie approx.",
  "ticker.label": "Itinéraires depuis Alicante",
  "ticker.salinas": "Salines de Santa Pola",
  "ticker.baleares": "Baléares",
  "ticker.more": "et bien plus",
  "bike.cta": "Vérifier la disponibilité",
  "inc.eyebrow": "Tout compris",
  "inc.title": "Vous n'avez plus qu'à monter",
  "inc.text": "Aucun supplément caché : le prix comprend tout ce qu'il faut pour rouler.",
  "inc.f1.t": "Équipement pour 2",
  "inc.f1.p": "2 casques, 2 blousons et 2 paires de gants pour vous et votre passager. Tout est homologué et nettoyé régulièrement.",
  "inc.f2.t": "Valises et top case",
  "inc.f2.p": "Grande capacité de chargement pour les bagages, les courses ou une journée à la plage.",
  "inc.f3.t": "Tout depuis l'appli",
  "inc.f3.p": "Réservation, assurance et paiement à distance depuis votre mobile. Au moment du retrait, tout est prêt : ni paperasse ni attente.",
  "inc.f4.t": "Livraison et reprise",
  "inc.f4.p": "Nous livrons la moto en fourgon où vous voulez et la récupérons à la fin.",
  "inc.f5.t": "Disponible 7j/7",
  "inc.f5.p": "Tous les jours de la semaine, week-ends et jours fériés compris.",
  "inc.f6.t": "Assurance incluse",
  "inc.f6.p": "Assurance incluse dans la location, avec plusieurs formules selon la couverture souhaitée et votre budget.",
  "media.eyebrow": "Sur la route",
  "media.title": "Louez. Explorez. Profitez.",
  "del.eyebrow": "Livraison",
  "del.title": "On vous la livre ou vous venez la chercher",
  "del.text": "Hôtel, appartement, aéroport ou chez vous : nos fourgons vous livrent la moto et l'équipement, et nous la récupérons à la fin. Vous préférez venir ? Retirez la moto directement à Gran Alacant.",
  "del.pickup": "Retrait à Gran Alacant",
  "del.airport": "Aéroport",
  "del.hotel": "Hôtel",
  "del.home": "À domicile",
  "del.train": "Gare",
  "del.spain.t": "Un voyage en Espagne ? On vous l'apporte",
  "del.spain.p": "Livraison possible partout en Espagne pour votre voyage à moto. Devis sur mesure selon la destination et les dates.",
  "del.spain.btn": "Demander un devis",
  "prices.eyebrow": "Location",
  "prices.title": "Le temps que vous voulez",
  "prices.text": "Quelques heures, une journée ou tout votre séjour. Dites-nous quand et combien de temps, et nous vous envoyons le prix tout de suite.",
  "plan.ask": "Nous consulter",
  "plan.equip": "Équipement pour 2",
  "plan.app": "Gestion depuis l'appli",
  "plan.ins": "Assurance sur mesure",
  "plan.btn": "Demander le prix",
  "plan1.title": "À l'heure",
  "plan1.l1": "Idéal pour une escapade",
  "plan2.badge": "Le plus demandé",
  "plan2.title": "À la journée",
  "plan2.l1": "Une journée entière de route",
  "plan3.title": "Plusieurs jours",
  "plan3.l1": "Prix spécial plusieurs jours",
  "plan3.l2": "Parfait pour les vacances",
  "plan3.l3": "Valises et top case pour voyager",
  "how.eyebrow": "Réserver",
  "how.title": "Tout depuis votre mobile, et en route",
  "app.title": "100 % à distance dans l'appli",
  "app.text": "Réservation, assurance et paiement se gèrent dans notre application mobile, où que vous soyez. À votre arrivée, la moto vous attend prête : inspection rapide de l'état du véhicule et profitez !",
  "how.s1.title": "Écrivez-nous sur WhatsApp",
  "how.s1.text": "Dites-nous quand et pour combien de temps vous souhaitez louer la moto. Nous confirmons la disponibilité et le prix en quelques minutes.",
  "how.s2.title": "Tout à distance dans l'appli",
  "how.s2.text": "Nous vous envoyons le lien de notre application : vous réservez, choisissez votre assurance et payez depuis votre mobile. Aucune paperasse à la remise.",
  "how.s3.title": "Tout est prêt à votre arrivée",
  "how.s3.text": "La moto vous attend, préparée avec l'équipement pour 2, les valises et le top case. Retrait à Gran Alacant ou livraison où vous voulez.",
  "how.s4.title": "Inspection et profitez !",
  "how.s4.text": "Inspection rapide de l'état du véhicule en quelques minutes et la moto est à vous. Profitez de la Costa Blanca !",
  "routes.eyebrow": "Itinéraires",
  "routes.title": "Des idées de balades",
  "routes.text": "Mer, montagne, villages chargés d'histoire et nature : depuis Gran Alacant, tout est à portée de main. Choisissez ce qui vous tente :",
  "routes.short": "Courte balade",
  "routes.half": "Demi-journée",
  "routes.full": "Journée",
  "routes.multi": "Plusieurs jours",
  "rf.all": "Toutes",
  "rf.costa": "Côte et plages",
  "rf.cultura": "Culture et villages",
  "rf.natura": "Nature et virages",
  "rf.escapada": "Escapades",
  "rc.costa": "Côte",
  "rc.cultura": "Culture",
  "rc.natura": "Nature",
  "rc.escapada": "Escapade",
  "routes.r1": "Flamants roses, salines roses, phare et plages à quelques minutes de Gran Alacant.",
  "routes.elche": "La Palmeraie, classée au patrimoine mondial de l'UNESCO, le jardin du Huerto del Cura et la basilique Santa María, à 20 minutes de Gran Alacant.",
  "routes.t.stb": "Château de Santa Bárbara",
  "routes.stb": "Montez à moto jusqu'au château du mont Benacantil, avec vue sur toute la baie d'Alicante, puis flânez dans le quartier de Santa Cruz et sur l'Explanada.",
  "routes.t.tab": "Île de Tabarca",
  "routes.tab": "Laissez la moto au port de Santa Pola et prenez le bateau pour cette petite île fortifiée : criques cristallines, réserve marine et caldero de poisson.",
  "routes.torre": "La lagune rose, le front de mer et les criques d'Orihuela Costa, par la route du littoral sud.",
  "routes.ori": "La cathédrale, le collège de Santo Domingo et une vieille ville pleine d'églises et de palais, au pied de la sierra.",
  "routes.nov": "Le sanctuaire de la Magdalena, église moderniste inspirée de Gaudí, à côté du château de la Mola et de la Maison-musée moderniste.",
  "routes.t.can": "Grottes du Canelobre",
  "routes.can": "Une route sinueuse dans la sierra du Cabeçó d'Or jusqu'à une grotte dotée de l'une des plus hautes voûtes naturelles d'Espagne.",
  "routes.r2": "Les maisons colorées face à la mer, le musée du chocolat Valor et la route côtière jusqu'à Benidorm.",
  "routes.algar": "Cascades et bassins d'eau turquoise à Callosa d'en Sarrià. Prenez votre maillot en été et combinez avec Guadalest, tout proche.",
  "routes.r3": "Des virages de montagne jusqu'à un village perché sur le rocher, avec son château et son lac turquoise.",
  "routes.altea": "La vieille ville blanche d'Altea et son église aux coupoles bleues, et le rocher d'Ifach à Calpe.",
  "routes.rates": "Un des cols préférés des motards : des virages entre Parcent et Tàrbena avec vue sur la mer, et la Vall de Laguart juste à côté.",
  "routes.r4": "Des cols de montagne, le berceau du turrón et la vieille ville d'Alcoy entre ses ponts. Le parc naturel de la Font Roja est tout près.",
  "routes.vil": "Deux châteaux médiévaux dominant leurs villages et le Trésor de Villena, des bijoux en or de l'âge du bronze, dans son musée.",
  "routes.boc": "Un village médiéval suspendu au-dessus du rocher, avec les Covetes dels Moros et des arènes creusées dans la pierre.",
  "routes.t.den": "Dénia · Jávea",
  "routes.r5": "Le château et le Montgó à Dénia, le cap San Antonio et les criques de Jávea.",
  "routes.r6": "Embarquez la moto sur le ferry à Dénia et découvrez Ibiza ou Majorque sur deux roues.",
  "faq.eyebrow": "Questions fréquentes",
  "faq.title": "Des questions ?",
  "faq.q1": "Quel permis faut-il ?",
  "faq.a1": "La Honda CB500X se conduit avec un permis A2 ou A. Le permis voiture (B) ne suffit pas.",
  "faq.q2": "Quels documents apporter ?",
  "faq.a2": "Votre permis moto en cours de validité et votre carte d'identité ou passeport. Nous vous expliquons toutes les conditions sur WhatsApp avant la réservation.",
  "faq.q3": "Quel équipement est inclus ?",
  "faq.a3": "L'équipement pour 2 personnes : 2 casques, 2 blousons et 2 paires de gants. Tout l'équipement est homologué et nettoyé régulièrement. La moto a des valises latérales et un top case.",
  "faq.q4": "Pouvez-vous livrer la moto ?",
  "faq.a4": "Oui. Avec nos fourgons, nous livrons et récupérons la moto où vous voulez dans la zone de Gran Alacant et Alicante. Si vous préférez, vous pouvez aussi la retirer directement à Gran Alacant.",
  "faq.q8": "Comment réserver et payer ?",
  "faq.a8": "Tout depuis votre mobile, à distance. Après un échange sur WhatsApp, nous vous envoyons le lien de notre application, où vous réservez, choisissez votre assurance et payez en quelques minutes. Aucune paperasse au retrait de la moto.",
  "faq.q5": "Combien de temps prend le retrait de la moto ?",
  "faq.a5": "Quelques minutes seulement. Comme tout est réglé à l'avance dans l'appli, la moto est prête à votre arrivée : inspection rapide de l'état du véhicule et vous pouvez en profiter.",
  "faq.q7": "L'assurance est-elle incluse ?",
  "faq.a7": "Oui, l'assurance est incluse dans la location. Nous proposons aussi plusieurs formules pour que vous choisissiez la couverture qui correspond le mieux à vos besoins et à votre budget. Nous vous les expliquons sur WhatsApp.",
  "faq.q6": "Comment réserver ?",
  "faq.a6": "Écrivez-nous sur WhatsApp et dites-nous quand et pour combien de temps vous voulez la moto. Nous répondons vite, 7 jours sur 7.",
  "contact.eyebrow": "Contact",
  "contact.title": "Votre aventure sur la Costa Blanca commence ici",
  "contact.text": "Écrivez-nous sur WhatsApp et dites-nous quand et pour combien de temps vous aimeriez louer la moto. Nous répondons tout de suite et vous finalisez la réservation et le paiement depuis votre mobile.",
  "contact.wa": "Écrire sur WhatsApp",
  "contact.call": "Appeler",
  "contact.phone": "Téléphone / WhatsApp",
  "contact.hours": "Horaires",
  "contact.hoursVal": "7 jours sur 7",
  "contact.where": "Zone",
  "footer.rights": "Tous droits réservés.",
  "footer.slogan": "Louez. Explorez. Profitez."
};

const META_FR = {
  title: "ALC Moto Rent | Location Honda CB500X à Gran Alacant et Alicante",
  description: "Louez une Honda CB500X 2022 à l'heure ou à la journée à Gran Alacant et Alicante. Équipement pour 2, valises et top case. Tout se gère à distance dans notre application. Retrait à Gran Alacant ou livraison où vous voulez, 7j/7."
};

const META_EN = {
  title: "ALC Moto Rent | Honda CB500X rental in Gran Alacant and Alicante",
  description: "Rent a Honda CB500X 2022 by the hour or by the day in Gran Alacant and Alicante. Gear for 2, panniers and top case. Everything handled remotely in our app. Pick-up in Gran Alacant or delivery wherever you want, 7 days a week."
};

/* =========================================================
   LÓGICA (no hace falta tocar nada debajo)
   ========================================================= */
(function () {
  const root = document.documentElement;
  root.classList.add("js");

  const i18nEls = document.querySelectorAll("[data-i18n]");
  i18nEls.forEach(function (el) { el.dataset.es = el.innerHTML; });
  const metaDesc = document.querySelector('meta[name="description"]');
  const META_ES = { title: document.title, description: metaDesc ? metaDesc.content : "" };

  function waLink(lang, extra) {
    let msg = CONFIG.whatsappMessage[lang];
    if (extra) msg += "\n" + CONFIG.interestedIn[lang] + " " + extra;
    return "https://wa.me/" + CONFIG.phone + "?text=" + encodeURIComponent(msg);
  }

  function updateLinks(lang) {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = waLink(lang, a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("[data-tel]").forEach(function (a) { a.href = "tel:+" + CONFIG.phone; });
    document.querySelectorAll("[data-phone]").forEach(function (el) { el.textContent = CONFIG.phoneDisplay; });
    document.querySelectorAll("[data-social]").forEach(function (a) {
      const url = (CONFIG.social || {})[a.dataset.social];
      const li = a.parentElement;
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; li.hidden = false; }
      else { li.hidden = true; }
    });
    const social = document.querySelector(".social");
    if (social) social.hidden = !social.querySelector("li:not([hidden])");
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "fr") lang = "es";
    const dict = lang === "en" ? EN : (lang === "fr" ? FR : null);
    root.lang = lang;
    i18nEls.forEach(function (el) {
      const key = el.dataset.i18n;
      el.innerHTML = (dict && dict[key] !== undefined) ? dict[key] : el.dataset.es;
    });
    const meta = lang === "en" ? META_EN : (lang === "fr" ? META_FR : META_ES);
    document.title = meta.title;
    if (metaDesc) metaDesc.content = meta.description;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    updateLinks(lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  // Idioma inicial: ?lang=en en la URL > idioma guardado > idioma del navegador
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const param = new URLSearchParams(location.search).get("lang");
  const browser = (navigator.language || "es").toLowerCase();
  const browserLang = (browser.indexOf("es") === 0 || browser.indexOf("ca") === 0) ? "es" : (browser.indexOf("fr") === 0 ? "fr" : "en");
  setLang(param || saved || browserLang);

  // Menú móvil
  const header = document.querySelector(".site-header");
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  function closeMenu() {
    menu.classList.remove("open");
    header.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", function () {
    const open = menu.classList.toggle("open");
    header.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });

  // Cabecera con fondo al hacer scroll
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Animación de aparición
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Rutas: filtros
  const chips = document.querySelectorAll(".route-filters .chip");
  chips.forEach(function (b) {
    b.addEventListener("click", function () {
      const f = b.dataset.filter;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      document.querySelectorAll(".route[data-cat]").forEach(function (r) {
        const show = f === "all" || r.dataset.cat === f;
        r.hidden = !show;
        if (show) r.classList.add("visible");
      });
    });
  });

  // Vídeos: se reproducen sin sonido cuando están a la vista
  const vids = document.querySelectorAll(".media-video video");
  if ("IntersectionObserver" in window) {
    const vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { const pr = e.target.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else e.target.pause();
      });
    }, { threshold: 0.5 });
    vids.forEach(function (v) { vio.observe(v); });
  }
  document.querySelectorAll(".vid-sound").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const v = btn.parentElement.querySelector("video");
      const turnOn = v.muted;
      document.querySelectorAll(".vid-sound").forEach(function (b) {
        b.parentElement.querySelector("video").muted = true;
        b.setAttribute("aria-pressed", "false");
        b.querySelector("use").setAttribute("href", "#i-mute");
      });
      if (turnOn) {
        v.muted = false; v.play();
        btn.setAttribute("aria-pressed", "true");
        btn.querySelector("use").setAttribute("href", "#i-vol");
      }
    });
  });

  // Flechas del carrusel de vídeos y fotos
  const strip = document.querySelector(".media-strip");
  document.querySelectorAll(".media-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      strip.scrollBy({ left: Number(b.dataset.dir) * strip.clientWidth * 0.8, behavior: "smooth" });
    });
  });

  // Galería: ver foto en grande
  const lb = document.getElementById("lightbox");
  if (lb) {
    const lbImg = lb.querySelector("img");
    document.querySelectorAll(".gal-item").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        lbImg.src = a.getAttribute("href");
        lbImg.alt = a.querySelector("img").alt;
        lb.hidden = false;
      });
    });
    function closeLb() { lb.hidden = true; lbImg.src = ""; }
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  // Año del pie de página
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
