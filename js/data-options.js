/* Opciones de plan para que Paula elija cómo hacer cada parte del viaje.
   dates: fechas que se aplican al elegir la opción (parada: [desde, hasta]). */
window.OPTIONS = {
  "bcn-bio": {
    stops: ["barcelona", "bilbao"], q: "¿Cómo repartís Barcelona y Bilbao?",
    note: "Tu vuelo a París sale de Bilbao el 26 de febrero. Elegir una opción ajusta las fechas de las dos paradas.",
    opts: [
      { k: "a", n: "Más Barcelona", tag: "Recomendado", d: "Dos noches en Barcelona para el jet lag y Gaudí, y una noche en Bilbao antes de volar a París.",
        pros: ["Sagrada Família y Park Güell sin correr", "Llegás descansada a París"], cons: ["Bilbao queda express"],
        plan: [["23 y 24 feb", "Barcelona tranqui: Gótico, Born y atardecer en los Bunkers"], ["25 feb", "Mañana de Gaudí y vuelo a Bilbao a la tarde (1 h 10)"], ["25 y 26 feb", "Pintxos en el Casco Viejo y el Guggenheim antes del vuelo"]],
        dates: { barcelona: ["2027-02-23", "2027-02-25"], bilbao: ["2027-02-25", "2027-02-26"] } },
      { k: "b", n: "Más País Vasco", d: "Una noche en Barcelona y dos en el País Vasco, con un día en San Sebastián.",
        pros: ["Los mejores pintxos de España", "Menos turistas y súper seguro"], cons: ["Barcelona muy corta y con jet lag"],
        plan: [["23 feb", "Barcelona: paseo corto y a dormir temprano"], ["24 feb", "Vuelo o tren a Bilbao"], ["25 feb", "Día en San Sebastián (1 h 15 en bus)"], ["26 feb", "Guggenheim y vuelo a París"]],
        dates: { barcelona: ["2027-02-23", "2027-02-24"], bilbao: ["2027-02-24", "2027-02-26"] } },
      { k: "c", n: "Por tierra, sin apuro", tag: "Económico", d: "Mismo reparto que 'Más Barcelona', pero en bus ALSA o en tren (unas 6 a 8 h).",
        pros: ["Más barato", "Paisaje y nada de aeropuertos"], cons: ["Se te va medio día viajando"],
        dates: { barcelona: ["2027-02-23", "2027-02-25"], bilbao: ["2027-02-25", "2027-02-26"] } }
    ]
  },
  paris: {
    stops: ["paris"], q: "¿Qué escapada de un día hacés desde París?",
    opts: [
      { k: "a", n: "Versalles", tag: "Clásico", d: "El palacio y los jardines, a 40 min en tren.", pros: ["Fácil y cerca"], cons: ["Mucha gente; cerrado los lunes"] },
      { k: "b", n: "Reims y el champagne", d: "45 min en tren rápido: catedral gótica y visita a una bodega de champagne.", pros: ["Distinto y muy rico"], cons: ["Reservá la bodega antes"] },
      { k: "c", n: "Brujas", d: "Ciudad medieval de cuento en Bélgica, vía Bruselas (unas 2 h 30 por trayecto).", pros: ["Otro país en un día", "Chocolates y canales"], cons: ["Día largo"] },
      { k: "d", n: "Nada: más París", d: "Usá ese día para barrios, museos chicos y cafés.", pros: ["Cero trenes"], cons: [] }
    ]
  },
  berlin: {
    stops: ["berlin"], q: "¿Hacés una escapada desde Berlín?",
    opts: [
      { k: "a", n: "Potsdam", tag: "Medio día", d: "Palacios y parques de Sanssouci, a unos 30 a 40 min en tren regional (zona C del boleto).", pros: ["Cerca y fácil", "Lindo aunque haga frío"], cons: ["En invierno algunos palacios abren menos días"] },
      { k: "b", n: "Dresde", d: "Ciudad barroca a orillas del Elba, reconstruida después de la guerra, a unas 2 h en tren.", pros: ["Arquitectura impresionante", "Otra cara de Alemania"], cons: ["Día largo"] },
      { k: "c", n: "Nada: más Berlín", tag: "Sin trenes", d: "Usá el día para la Isla de los Museos, mercados y barrios como Kreuzberg o Prenzlauer Berg.", pros: ["Berlín tiene para semanas"], cons: [] }
    ]
  },
  roma: {
    stops: ["roma"], q: "¿Cómo aprovechás tus 8 noches en Italia?",
    note: "Tu vuelo a Atenas sale de Roma el 16 de marzo: si te vas unos días, volvé la última noche.",
    opts: [
      { k: "a", n: "Roma a fondo", d: "Todo en Roma, con calma: Vaticano, ruinas, barrios y un día en Tivoli.",
        pros: ["Sin valijas ni trenes", "Tiempo para las joyitas"], cons: ["Te perdés Florencia o Pompeya"],
        plan: [["Días 1 a 3", "Coliseo y Foro, Vaticano, centro histórico"], ["Días 4 a 6", "Trastevere, Testaccio, Aventino, Villa Borghese"], ["Día 7", "Tivoli (Villa d'Este)"], ["Día 8", "Lo que te quedó pendiente"]] },
      { k: "b", n: "Roma + Florencia", tag: "Popular", d: "Cinco noches en Roma, dos en Florencia (1 h 30 en tren rápido) y la última otra vez en Roma.",
        pros: ["El David, los Uffizi y la Toscana"], cons: ["Cambiás de alojamiento", "Reservá Uffizi y David antes"],
        plan: [["Días 1 a 5", "Roma"], ["Días 6 y 7", "Florencia (y Pisa o Siena de pasada)"], ["Día 8", "Vuelta a Roma para volar"]] },
      { k: "c", n: "Roma + Nápoles y Pompeya", d: "Cinco noches en Roma, dos en Nápoles con Pompeya, y la última en Roma.",
        pros: ["La mejor pizza del mundo", "Pompeya y el Vesubio"], cons: ["Nápoles es caótica: más atención con tus cosas"],
        plan: [["Días 1 a 5", "Roma"], ["Días 6 y 7", "Nápoles y Pompeya (o Costa Amalfitana si el tiempo ayuda)"], ["Día 8", "Vuelta a Roma"]] }
    ]
  },
  atenas: {
    stops: ["atenas"], q: "¿Qué escapada sumás desde Atenas?",
    opts: [
      { k: "a", n: "Mar: Cabo Sunión", tag: "Fácil", d: "Media tarde al Templo de Poseidón, con atardecer sobre el Egeo.", pros: ["Medio día", "Atardecer inolvidable"], cons: ["Bastante turístico"] },
      { k: "b", n: "Historia: Delfos", d: "Día completo al santuario de Apolo, en la montaña.", pros: ["Paisaje espectacular", "Menos gente"], cons: ["Unas 2 h 30 por trayecto"] },
      { k: "c", n: "Isla: Hidra o Egina", d: "Ferry desde el Pireo para tu día de isla griega.", pros: ["Probás las islas sin cambiar de hotel"], cons: ["En marzo hay menos ferries y lugares cerrados"] }
    ]
  },
  estambul: {
    stops: ["estambul"], q: "¿Sumás Capadocia?",
    opts: [
      { k: "a", n: "Solo Estambul", d: "Las 7 noches en la ciudad, con un día en las Islas de los Príncipes.", pros: ["Tiempo para los dos lados de la ciudad", "Sin vuelos extra"], cons: ["Te perdés los globos"] },
      { k: "b", n: "Estambul + Capadocia", tag: "Imperdible para muchos", d: "Cinco noches en Estambul y dos en Capadocia (vuelo de 1 h 20 a Kayseri o Nevşehir).",
        pros: ["Globos al amanecer", "Dormir en un hotel cueva"], cons: ["Vuelos y traslados extra", "Si hay viento no salen los globos: dejá 2 mañanas"],
        plan: [["Días 1 a 4", "Estambul"], ["Días 5 y 6", "Capadocia: globo, Göreme y valles"], ["Día 7", "Vuelta a Estambul"]] }
    ]
  },
  jordania: {
    stops: ["jordania"], q: "¿Cómo recorrés Jordania?",
    opts: [
      { k: "a", n: "Clásico en bus", tag: "Económico", d: "Amán, Petra, Wadi Rum y Mar Muerto con buses JETT y traslados del campamento.", pros: ["Barato y fácil"], cons: ["Menos flexible; el Mar Muerto queda a trasmano"] },
      { k: "b", n: "Con chofer", tag: "Cómodo sola", d: "Un chofer por día que arma tu hotel, para el circuito completo.", pros: ["Seguro y cómodo", "Parás donde quieras (Madaba, castillo de Kerak)"], cons: ["Más caro: compartilo con gente del hostel"] },
      { k: "c", n: "Con naturaleza", d: "El clásico más una noche en Dana (Feynan Ecolodge) con caminatas guiadas.", pros: ["Paisajes y silencio", "Pocas personas"], cons: ["Más traslados"] }
    ]
  },
  marruecos: {
    stops: ["marruecos"], q: "¿Qué ruta hacés en Marruecos?",
    note: "Depende de en qué ciudad aterrizás y desde dónde salís el 14 de abril.",
    opts: [
      { k: "a", n: "Gran vuelta", tag: "Recomendado", d: "Marrakech, tres días de desierto que terminan en Fez, Fez y Chefchaouen.",
        pros: ["Lo mejor del país en 10 días"], cons: ["Mucho movimiento y muchas horas de ruta"],
        plan: [["Días 1 a 3", "Marrakech"], ["Días 4 a 6", "Sahara: Aït Benhaddou, Dadès y Merzouga"], ["Días 7 y 8", "Fez"], ["Días 9 y 10", "Chefchaouen y salida por Tánger o Fez"]] },
      { k: "b", n: "Norte y desierto", d: "Ideal si llegás a Casablanca, Tánger o Fez: Chefchaouen, Fez, desierto y Marrakech al final.",
        pros: ["Sin volver sobre tus pasos"], cons: ["Terminás en Marrakech: tu vuelo tiene que salir de ahí"],
        plan: [["Días 1 y 2", "Chefchaouen"], ["Días 3 a 5", "Fez"], ["Días 6 a 8", "Desierto desde Fez"], ["Días 9 y 10", "Marrakech"]] },
      { k: "c", n: "Marrakech relajado", d: "Menos traslados: Marrakech, una noche en el Atlas y la costa de Essaouira.",
        pros: ["Más riad y hammam", "Costa tranquila"], cons: ["Sin Sahara ni Fez"],
        plan: [["Días 1 a 4", "Marrakech"], ["Día 5", "Imlil (Atlas)"], ["Días 6 a 8", "Essaouira"], ["Días 9 y 10", "Marrakech"]] }
    ]
  },
  egipto: {
    stops: ["egipto"], q: "¿Cómo armás tus dos semanas en Egipto?",
    opts: [
      { k: "a", n: "Clásico con crucero", tag: "Cómodo sola", d: "El Cairo, vuelo a Asuán, crucero de 3 o 4 noches a Luxor y cierre en el Mar Rojo.",
        pros: ["Guías y traslados incluidos", "Menos acoso: te mueve un grupo"], cons: ["Menos libertad", "Más caro"],
        plan: [["Días 1 a 4", "El Cairo y Guiza"], ["Días 5 a 8", "Crucero Asuán-Luxor con Abu Simbel"], ["Días 9 y 10", "Luxor"], ["Días 11 a 14", "Hurghada o Dahab"]] },
      { k: "b", n: "Mochilera con tren y felucca", tag: "Económico", d: "Tren cama a Asuán, dos noches en felucca por el Nilo, Luxor y Dahab.",
        pros: ["Barato y auténtico", "Dahab: snorkel y relax"], cons: ["Más logística y regateo", "Elegí felucca con buenas reseñas"] },
      { k: "c", n: "Pirámides + Mar Rojo largo", d: "El Cairo, Luxor y seis días en Dahab o Sharm con curso de buceo.",
        pros: ["Te llevás la certificación de buceo", "Más descanso"], cons: ["Sin Asuán ni Abu Simbel"] }
    ]
  },
  china: {
    stops: ["china"], q: "¿Qué China hacés?",
    note: "Si la entrada sin visa no se extiende a 2027, mirá la opción 3.",
    opts: [
      { k: "a", n: "Chengdu, Xi'an y Pekín", tag: "Como lo tenés", d: "Pandas y hot pot en Chengdu, Guerreros de Terracota en Xi'an y una semana larga en Pekín.",
        pros: ["Tres Chinas muy distintas", "Todo en tren bala"], cons: ["Cuidado con el feriado del 1 al 5 de mayo"],
        plan: [["Días 1 a 5", "Chengdu"], ["Días 6 a 9", "Xi'an (vuelo o tren)"], ["Días 10 a 21", "Pekín, Muralla y alrededores"]] },
      { k: "b", n: "Pekín, Xi'an y Shanghái", d: "Chengdu solo como escala; recorrés las tres grandes en tren y volvés a Pekín para volar.",
        pros: ["Las ciudades más icónicas"], cons: ["Te perdés los pandas"],
        plan: [["Días 1 a 7", "Pekín"], ["Días 8 a 11", "Xi'an"], ["Días 12 a 19", "Shanghái"], ["Días 20 y 21", "Tren a Pekín y vuelo"]] },
      { k: "c", n: "Plan B: 10 días sin visa", tag: "Si no hay exención", d: "Tránsito sin visa de 240 h (llegás de Egipto y salís a Corea): Chengdu y Pekín en 10 días, y los días que sobran se suman a Corea o Japón.",
        pros: ["No necesitás visa"], cons: ["Hay que cambiar vuelos", "Verificá antes que tu pasaporte y los aeropuertos califiquen"] }
    ]
  },
  corea: {
    stops: ["corea"], q: "¿Solo Seúl o sumás Busan?",
    opts: [
      { k: "a", n: "Seúl entero", d: "Ocho noches en Seúl con excursiones de un día (DMZ, Suwon).", pros: ["Sin cambiar de hotel"], cons: ["Te perdés la costa"] },
      { k: "b", n: "Seúl + Busan", tag: "Popular", d: "Cinco noches en Seúl, dos en Busan (2 h 30 en tren KTX) y una última en Seúl para volar desde Gimpo.",
        pros: ["Playa, templo sobre el mar y mercado de pescado"], cons: ["Dos trenes de 2 h 30"] }
    ]
  },
  japon: {
    stops: ["japon"], q: "¿Qué ruta hacés en Japón?",
    note: "Entrás por Osaka (KIX) y salís por Tokio (NRT).",
    opts: [
      { k: "a", n: "Clásico", tag: "Recomendado", d: "Osaka con Nara, Kioto, Hiroshima y Miyajima, Hakone con onsen y Tokio.",
        pros: ["Lo esencial de Japón"], cons: ["Ritmo bastante movido"],
        plan: [["Días 1 a 4", "Osaka y Nara"], ["Días 5 a 9", "Kioto"], ["Días 10 y 11", "Hiroshima y Miyajima"], ["Días 12 y 13", "Hakone"], ["Días 14 a 21", "Tokio"]] },
      { k: "b", n: "Con los Alpes japoneses", d: "Cambiás Hiroshima por Kanazawa, Takayama y el pueblo de Shirakawa-go.",
        pros: ["Pueblos tradicionales y montañas", "Menos turistas"], cons: ["Más trenes y buses"],
        plan: [["Días 1 a 3", "Osaka"], ["Días 4 a 8", "Kioto"], ["Días 9 y 10", "Kanazawa"], ["Días 11 y 12", "Takayama y Shirakawa-go"], ["Días 13 a 21", "Tokio"]] },
      { k: "c", n: "Lento y con onsen", d: "Base larga en Kioto, tres noches de ryokan en Hakone y Tokio.",
        pros: ["Menos valijas", "Ryokan de verdad"], cons: ["Sin Hiroshima"],
        plan: [["Días 1 a 3", "Osaka"], ["Días 4 a 10", "Kioto (Uji, Kurama, Nara)"], ["Días 11 a 13", "Hakone"], ["Días 14 a 21", "Tokio"]] }
    ]
  },
  kruger: {
    stops: ["kruger"], q: "¿Cómo hacés el safari?",
    opts: [
      { k: "a", n: "Tour guiado desde Hazyview", tag: "Recomendado sola", d: "Cuatro días con safaris en vehículo abierto y la Ruta Panorámica.", pros: ["No manejás", "Conocés gente", "Precio cerrado"], cons: ["Horarios fijos"] },
      { k: "b", n: "Campamentos de SANParks con auto", d: "Alquilás auto en el aeropuerto y dormís dentro del parque, sumando safaris guiados al amanecer y de noche.", pros: ["Libertad total", "Despertarte adentro del parque"], cons: ["Manejar sola recién llegada", "Reservar bungalows con tiempo"] },
      { k: "c", n: "Reserva privada", tag: "Darse un gusto", d: "Tres noches en un lodge de Sabi Sand o Timbavati con todo incluido.", pros: ["Avistamientos increíbles y caminatas"], cons: ["Caro"] }
    ]
  },
  "za-sur": {
    stops: ["ruta-jardin", "ciudad-del-cabo"], q: "¿Cómo hacés la Ruta Jardín y cuántos días le das a Ciudad del Cabo?",
    note: "Llegás a Gqeberha el 22 de junio y volás desde Ciudad del Cabo el 2 de julio. Elegir ajusta las fechas.",
    opts: [
      { k: "a", n: "En auto: 6 días de ruta + 4 en el Cabo", tag: "Más flexible", d: "Manejás de Gqeberha a Ciudad del Cabo parando donde quieras.",
        pros: ["Addo, Tsitsikamma y Hermanus a tu ritmo"], cons: ["Se maneja por la izquierda y solo de día"],
        dates: { "ruta-jardin": ["2027-06-22", "2027-06-28"], "ciudad-del-cabo": ["2027-06-28", "2027-07-02"] } },
      { k: "b", n: "Baz Bus: 6 + 4", tag: "Sin manejar", d: "El bus 'hop-on hop-off' te busca en cada hostel a lo largo de la costa.",
        pros: ["No manejás", "Conocés otros viajeros"], cons: ["Horarios del bus; menos desvíos"],
        dates: { "ruta-jardin": ["2027-06-22", "2027-06-28"], "ciudad-del-cabo": ["2027-06-28", "2027-07-02"] } },
      { k: "c", n: "Más Ciudad del Cabo", d: "Dos días en Addo y volás de Gqeberha a Ciudad del Cabo: ocho noches con excursiones al Cabo, los viñedos y Hermanus.",
        pros: ["Menos traslados", "Base fija en una ciudad hermosa"], cons: ["Te perdés Tsitsikamma y Knysna"],
        dates: { "ruta-jardin": ["2027-06-22", "2027-06-24"], "ciudad-del-cabo": ["2027-06-24", "2027-07-02"] } }
    ]
  },
  namibia: {
    stops: ["namibia"], q: "¿Cómo recorrés Namibia?",
    opts: [
      { k: "a", n: "Tour en grupo con camping", tag: "Económico", d: "Unos 10 días con operadores como Wild Dog Safaris o Chameleon Safaris.", pros: ["Precio razonable", "Seguro y social"], cons: ["Noches heladas en carpa: bolsa de dormir buena"] },
      { k: "b", n: "Tour con lodges", tag: "Cómodo", d: "El mismo circuito durmiendo en lodges.", pros: ["Cama, ducha caliente y calefacción"], cons: ["Más caro"] },
      { k: "c", n: "Manejás vos (4x4)", d: "Con carpa en el techo o lodges, por tu cuenta.", pros: ["Libertad total"], cons: ["Ripio peligroso, zonas sin señal y cansador sola"] }
    ]
  },
  tanzania: {
    stops: ["tanzania"], q: "¿Kilimanjaro o safari?",
    opts: [
      { k: "a", n: "Kili por Lemosho (8 días)", tag: "Mejor aclimatación", d: "Llegás el 13, subís del 14 al 21 y volás a Zanzíbar el 22.", pros: ["Más chances de llegar a la cumbre", "Ruta linda y con menos gente"], cons: ["Sin día de descanso", "Necesita preparación física"] },
      { k: "b", n: "Kili por Machame (7 días) + descanso", d: "Subís del 14 al 20 y el 21 descansás o vas a las cascadas de Materuni.", pros: ["Un día de colchón"], cons: ["Ruta más concurrida"] },
      { k: "c", n: "Safari en el norte", tag: "Sin altura", d: "Serengeti, Ngorongoro y Tarangire en 4 o 5 días, más cascadas y aguas termales.", pros: ["La Gran Migración en julio", "Menos exigente"], cons: ["Te quedás con las ganas del Kili"] },
      { k: "d", n: "Un poco de todo", d: "Safari corto (Tarangire y Ngorongoro) más una caminata de un día en el Kili.", pros: ["Animales y montaña"], cons: ["No llegás a la cumbre"] }
    ]
  },
  zanzibar: {
    stops: ["zanzibar"], q: "¿Qué parte de Zanzíbar?",
    note: "Tu fecha de salida todavía no está: cambiala en tu ruta cuando la sepas.",
    opts: [
      { k: "a", n: "Stone Town + Norte", tag: "Recomendado", d: "Dos noches en Stone Town y el resto en Nungwi o Kendwa.", pros: ["Playas para nadar todo el día", "Atardeceres"], cons: ["Más turístico"] },
      { k: "b", n: "Stone Town + Este", d: "Dos noches en Stone Town y el resto en Paje o Jambiani.", pros: ["Kitesurf y onda mochilera"], cons: ["Con marea baja el mar se va lejos"] },
      { k: "c", n: "Modo descanso", tag: "Cierre de lujo", d: "Todo en un hotel tranquilo de Matemwe o Michamvi, con un día en Stone Town.", pros: ["Descanso total después de cinco meses"], cons: ["Menos vida local"] }
    ]
  }
};
