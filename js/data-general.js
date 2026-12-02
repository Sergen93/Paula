/* Info general: alertas, preparativos, valija, apps, seguridad, escalas */
window.GENERAL = {
  checked: "diciembre de 2026",
  alerts: [
    { id: "a-china", lvl: "alta", t: "China: la entrada sin visa vence el 31/12/2026", d: "Los argentinos entran sin visa por 30 días hasta fin de 2026. Para abril y mayo de 2027 todavía no hay confirmación. Si no la extienden: visa en Australia antes de salir, o achicar China a 10 días con el tránsito sin visa de 240 h.", links: [["Tarjeta de llegada oficial", "https://s.nia.gov.cn/ArrivalCardFillingPhone/"]] },
    { id: "a-keta", lvl: "alta", t: "Corea: K-ETA obligatoria", d: "Con pasaporte argentino necesitás la K-ETA. Pedila al menos 72 h antes del vuelo Pekín-Seúl, solo en el sitio oficial (los sitios intermediarios cobran de más).", links: [["K-ETA oficial", "https://www.k-eta.go.kr"]] },
    { id: "a-tz", lvl: "alta", t: "Tanzania: e-visa y seguro obligatorio", d: "E-visa de 50 USD y, desde octubre de 2026, el seguro de entrada de la NIC (44 USD) aunque tengas otro. Como entrás por Kilimanjaro, ese mismo seguro cubre Zanzíbar.", links: [["e-Visa", "https://visa.immigration.go.tz"], ["Seguro NIC", "https://inbound.nicinsurance.co.tz"]] },
    { id: "a-yf", lvl: "alta", t: "Vacuna de fiebre amarilla", d: "Tanzania la exige si pasaste más de 12 h en tránsito por Etiopía, y algunos oficiales la piden igual. Se da una vez y sirve de por vida; tiene que estar al menos 10 días antes de entrar. Pedí también el certificado internacional (libreta amarilla)." },
    { id: "a-pass", lvl: "media", t: "Pasaporte: vigencia y páginas", d: "Que venza al menos 6 meses después de que termine el viaje y que tenga varias páginas libres: Sudáfrica exige 2 en blanco y varias visas son calcomanías de página entera." },
    { id: "a-jo", lvl: "media", t: "Jordania: Jordan Pass antes de llegar", d: "Incluye la visa y la entrada a Petra. Se compra online antes de aterrizar.", links: [["Jordan Pass", "https://www.jordanpass.jo"]] },
    { id: "a-eg", lvl: "media", t: "Egipto: visa al llegar o e-visa", d: "Llevá dólares en efectivo para la visa en el aeropuerto, o tramitala online antes.", links: [["e-Visa oficial", "https://visa2egypt.gov.eg"]] },
    { id: "a-na", lvl: "media", t: "Namibia: visa a la llegada", d: "Las reglas cambiaron en 2025. Según la info más reciente, con pasaporte argentino se saca al llegar a Windhoek. Confirmalo antes de volar." },
    { id: "a-etias", lvl: "info", t: "Europa: ETIAS todavía no funciona", d: "No hace falta tramitar nada para Schengen por ahora. En el primer ingreso te van a tomar huellas y foto (sistema EES).", links: [["ETIAS oficial", "https://travel-europe.europa.eu/etias_en"]] },
    { id: "a-high", lvl: "info", t: "Temporada alta en África", d: "Julio es pico para Kilimanjaro, safaris, Namibia y Kruger (vacaciones escolares sudafricanas). Conviene reservar ya." }
  ],
  prep: [
    { g: "Ya mismo (diciembre)", items: [
      ["p-pass", "Revisar pasaporte: vigencia hasta 6 meses después del viaje y páginas libres."],
      ["p-clinic", "Turno en una clínica de vacunación para viajeros: fiebre amarilla, hepatitis A y B, fiebre tifoidea, antitetánica; consultar rabia y malaria."],
      ["p-ins", "Seguro de viaje para todos los países, con evacuación médica, trekking en altura (Kili, 5.895 m) y buceo si vas a bucear."],
      ["p-china", "Seguir la noticia de la visa china; si no la extienden, tramitarla en Australia antes de salir."],
      ["p-africa", "Reservar lo de temporada alta: Kili o safari, Namibia y Kruger."],
      ["p-cards", "Tarjeta sin comisión por compras en el exterior y otra de respaldo. Avisar al banco del viaje."],
      ["p-idp", "Permiso internacional de conducir si vas a manejar en Sudáfrica o Namibia (se saca en el país que emitió tu licencia; en Queensland lo emite el RACQ)."]
    ] },
    { g: "Enero y febrero", items: [
      ["p-europe", "Reservar entradas de Europa: Sagrada Família, Park Güell, Louvre, Torre Eiffel, Reichstag, Coliseo, Vaticano y Acrópolis."],
      ["p-jopass", "Comprar el Jordan Pass."],
      ["p-apps", "Descargar apps y mapas offline (ver lista)."],
      ["p-esim", "Resolver el celu: eSIM regional o global, y que no se corte tu línea de Australia si la necesitás para códigos del banco."],
      ["p-copies", "Fotos del pasaporte, seguro y tarjetas en la nube y en papel."],
      ["p-share", "Compartir este sitio y el itinerario con tu familia y amigos."]
    ] },
    { g: "Durante el viaje", items: [
      ["p-eg", "Egipto: e-visa o dólares en efectivo para la visa."],
      ["p-cn", "China: Alipay y WeChat con tarjeta, eSIM internacional y tarjeta de llegada online."],
      ["p-kr", "Corea: K-ETA aprobada (72 h antes como mínimo)."],
      ["p-jp", "Japón: Visit Japan Web completo antes de aterrizar."],
      ["p-tz", "Tanzania: e-visa y seguro NIC (llevá el QR)."],
      ["p-na", "Namibia: confirmar visa a la llegada y tener efectivo."],
      ["p-yf", "Llevar la libreta amarilla a mano desde Sudáfrica."]
    ] }
  ],
  packing: [
    { g: "Documentos", items: [
      ["k-pass", "Pasaporte (más fotocopias y foto en la nube)"], ["k-yf", "Certificado de fiebre amarilla"], ["k-ins", "Póliza del seguro (PDF y app)"],
      ["k-lic", "Licencia y permiso internacional de conducir"], ["k-cards", "2 tarjetas guardadas en lugares distintos"], ["k-usd", "Dólares nuevos en billetes chicos (visas y propinas)"],
      ["k-photo", "4 fotos tipo carnet por si alguna visa las pide"], ["k-print", "Reservas impresas (migraciones a veces las pide)"]
    ] },
    { g: "Ropa en capas (de invierno europeo a calor egipcio)", items: [
      ["k-down", "Campera de pluma compactable"], ["k-rain", "Campera impermeable rompevientos"], ["k-thermal", "Térmica (remera y calza)"], ["k-fleece", "Buzo o polar"],
      ["k-long", "Remeras de manga larga holgadas"], ["k-pants", "2 pantalones largos livianos"], ["k-skirt", "Pollera o vestido largo"], ["k-scarf", "Pañuelo grande o pashmina (mezquitas, sol y frío)"],
      ["k-summer", "Ropa fresca para Egipto, Japón y Zanzíbar"], ["k-swim", "Malla (Mar Muerto, Mar Rojo, Zanzíbar)"], ["k-safari", "Ropa de safari en colores neutros"],
      ["k-beanie", "Gorro de lana y guantes"], ["k-shoes", "Zapatillas cómodas"], ["k-sandals", "Sandalias y ojotas para duchas"], ["k-boots", "Botas de trekking (Petra, Kili)"], ["k-sun", "Anteojos de sol y sombrero"]
    ] },
    { g: "Salud", items: [
      ["k-meds", "Medicación personal y receta en inglés"], ["k-pain", "Analgésicos y antifebriles"], ["k-gut", "Antidiarreico y sales de rehidratación"], ["k-allergy", "Antihistamínico"],
      ["k-blister", "Curitas y parches para ampollas"], ["k-deet", "Repelente con DEET"], ["k-spf", "Protector solar FPS 50 y labial con FPS"],
      ["k-period", "Productos menstruales (no se consigue lo mismo en todos lados)"], ["k-gel", "Alcohol en gel y toallitas húmedas"], ["k-tissues", "Pañuelitos (baños sin papel en China, Egipto y Marruecos)"], ["k-sleep", "Tapones y antifaz"]
    ] },
    { g: "Tecnología", items: [
      ["k-phone", "Celu y funda"], ["k-charger", "Cargador y cable extra"], ["k-power", "Power bank (en el equipaje de mano)"], ["k-adapter", "Adaptador universal (el tipo M de Sudáfrica, compralo allá)"],
      ["k-ear", "Auriculares"], ["k-head", "Linterna frontal (campamentos y Kili)"], ["k-tag", "Localizador (AirTag o similar) en la valija"]
    ] },
    { g: "Seguridad", items: [
      ["k-alarm", "Alarma personal"], ["k-door", "Traba de puerta portátil"], ["k-lock", "Candado para lockers"], ["k-belt", "Riñonera o cinturón de dinero"],
      ["k-bag", "Bolso cruzado con cierre"], ["k-decoy", "Billetera 'señuelo' con poca plata"], ["k-ring", "Anillo tipo alianza (opcional)"]
    ] },
    { g: "Varios", items: [
      ["k-bottle", "Botella con filtro"], ["k-towel", "Toalla de microfibra"], ["k-cubes", "Organizadores de valija"], ["k-laundry", "Bolsa para ropa sucia y jabón de viaje"],
      ["k-dry", "Bolsa estanca (barcos y playa)"], ["k-pen", "Lapicera (formularios de migraciones)"], ["k-mate", "Mate y yerba (agua caliente fácil en China y Japón)"], ["k-journal", "Cuaderno de viaje"]
    ] }
  ],
  apps: [
    ["Google Maps", "Descargá los mapas offline de cada ciudad (no sirve en China ni para caminar en Corea)."],
    ["Google Traductor", "Bajá los idiomas offline; la cámara traduce carteles y menús."],
    ["WhatsApp", "Para todo; en China necesitás eSIM internacional."],
    ["Uber y Bolt", "Europa, Sudáfrica, Egipto, Tanzania."],
    ["Cabify / FreeNow", "España, Francia, Italia, Grecia."],
    ["BiTaksi", "Estambul."],
    ["Careem", "Jordania, Egipto y Dubái."],
    ["Alipay y WeChat", "Pagar en China (vinculá la tarjeta antes)."],
    ["Trip.com", "Trenes y hoteles en China."],
    ["Apple Maps o Amap", "Mapas en China."],
    ["Naver Map, KakaoMap y Papago", "Corea."],
    ["Visit Japan Web, Suica, GO y Safety tips", "Japón."],
    ["Booking, Hostelworld y Airbnb", "Alojamiento."],
    ["XE o Wise", "Tipos de cambio y pagos."],
    ["App de tu seguro", "Con el teléfono de asistencia a mano."],
    ["Smartraveller", "Alertas de viaje del gobierno australiano."]
  ],
  safety: [
    { g: "Antes de cada destino", items: [
      "Compartí el itinerario (este sitio) y acordá check-ins con alguien de confianza.",
      "Mirá las alertas de Smartraveller y de la Cancillería argentina.",
      "Guardá la dirección del alojamiento en el idioma local (captura de pantalla)."
    ] },
    { g: "Alojamiento", items: [
      "Leé reseñas recientes de mujeres solas; priorizá recepción 24 h.",
      "Dormis femeninos o habitación privada.",
      "No digas tu número de habitación en voz alta; usá la traba de puerta.",
      "Si algo no te cierra, cambiá. Tu plata vale menos que tu tranquilidad."
    ] },
    { g: "Llegadas", items: [
      "Tratá de llegar de día; si llegás de noche, traslado reservado.",
      "Solo filas oficiales de taxi o apps. Compartí el viaje en vivo.",
      "Tené efectivo local chico para el primer traslado."
    ] },
    { g: "En la calle", items: [
      "Caminá con seguridad aunque no sepas dónde vas; mirá el mapa adentro de un local.",
      "Si te siguen, entrá a un lugar con gente o a un hotel.",
      "Está bien ser 'maleducada' si alguien no respeta tu no.",
      "Celu guardado cerca de calles y puertas del metro (arrebatos)."
    ] },
    { g: "De noche", items: [
      "Cuidá tu vaso y no aceptes tragos que no viste servir.",
      "Acordá cómo volvés antes de salir y separá plata para el taxi.",
      "Avisale a alguien cuando llegás."
    ] },
    { g: "Plata y documentos", items: [
      "Dividí la plata en 2 o 3 lugares; billetera señuelo con poco.",
      "Pagá siempre en moneda local: rechazá la conversión en el datáfono o cajero.",
      "Cajeros dentro de bancos o shoppings, de día."
    ] }
  ],
  sos: [
    { t: "Me robaron o perdí el pasaporte", steps: [
      "Hacé la denuncia en la policía y pedí una copia.",
      "Contactá al consulado argentino más cercano: pueden darte un documento de viaje de emergencia.",
      "Avisale a tu seguro.",
      "Si tenés visa australiana vinculada al pasaporte, cargá los datos del pasaporte nuevo en ImmiAccount antes de volver a Australia."
    ] },
    { t: "Me robaron la tarjeta o el celu", steps: [
      "Bloqueá la tarjeta desde la app o llamando al banco; usá la de respaldo.",
      "Borrá el celu a distancia y cambiá contraseñas (mail y banco primero).",
      "Pedí la denuncia policial para el seguro."
    ] },
    { t: "Me enfermé o me lastimé", steps: [
      "Llamá primero a la asistencia de tu seguro: te dicen adónde ir y garantizan el pago.",
      "Para cosas leves, farmacia (en muchos países el farmacéutico atiende consultas).",
      "En emergencia real, llamá al número local (lo tenés arriba)."
    ] },
    { t: "Me acosaron o agredieron", steps: [
      "Andá a un lugar seguro con gente y pedí ayuda.",
      "Llamá a la policía local o a la policía turística.",
      "Contactá al consulado: te acompañan y te asesoran.",
      "No es tu culpa. Contáselo a alguien de confianza."
    ] },
    { t: "Sismo u otro desastre", steps: [
      "Seguí las instrucciones locales (en Japón, la app Safety tips avisa en español).",
      "Alejate de vidrios y estructuras; en la costa, a zonas altas.",
      "Avisá que estás bien a tu familia."
    ] }
  ],
  consular: [
    ["Emergencias consulares (Cancillería argentina): teléfono de guardia en cada país", "https://www.cancilleria.gob.ar/es/emergencia-consular"],
    ["Smartraveller (gobierno de Australia)", "https://www.smartraveller.gov.au/destinations"]
  ],
  money: [
    "Pagá siempre en la moneda local y rechazá la 'conversión dinámica' del cajero o posnet: es más cara.",
    "Una tarjeta sin comisión por compras en el exterior (por ejemplo Wise) más una de respaldo.",
    "Efectivo: lo vas a necesitar en Berlín, Marruecos, Egipto, Tanzania y la Namibia rural.",
    "Dólares nuevos y en billetes chicos para visas, propinas de safari y emergencias.",
    "El dirham marroquí es moneda cerrada: no lo saques del país.",
    "En China, Alipay o WeChat con tarjeta vinculada; el efectivo se acepta, pero muchos no tienen cambio."
  ],
  health: [
    "Clínica de vacunación para viajeros 6 a 8 semanas antes de salir.",
    "Malaria: riesgo en Tanzania, Zanzíbar y bajo en Kruger en invierno. Profilaxis según indicación médica.",
    "Agua: embotellada en Turquía, Jordania, Marruecos, Egipto, China, Etiopía y Tanzania.",
    "Altura: el Kilimanjaro (5.895 m) requiere aclimatación; tu seguro tiene que cubrir trekking en altura.",
    "Calor: Egipto a fines de abril supera los 35 °C en Luxor y Asuán.",
    "Medicamentos: Japón y Emiratos prohíben algunos remedios comunes; viajá con receta en inglés."
  ],
  escalas: {
    belgrado: { n: "Belgrado", cc: "RS", t: ["Escala de Air Serbia. Si es corta, quedate en el aeropuerto.", "Si tenés más de 6 h y querés salir, chequeá antes los requisitos de entrada con tu pasaporte. Lo más lindo: la fortaleza de Kalemegdan."] },
    rumania: { n: "Rumania", cc: "RO", t: ["Rumania es Schengen desde 2025: si cambiás de avión con valija o en vuelos separados, pasás migraciones Schengen.", "Llevá a mano tu reserva del vuelo a Jordania."] },
    turquia: { n: "Turquía", cc: "TR", t: ["Si es una conexión con la misma aerolínea, quedate en tránsito.", "El aeropuerto de Estambul es enorme: calculá 30 a 45 min caminando entre puertas."] },
    espana: { n: "España", cc: "ES", t: ["Si son vuelos separados, pasás migraciones Schengen y volvés a despachar.", "Llevá a mano tu reserva del vuelo a Egipto."] },
    chengdu: { n: "Chengdu", cc: "CN", t: ["¿Es escala o te quedás? Si te quedás, mirá la parte de Chengdu en la guía de China.", "Si es escala con entrada a China, ya necesitás la tarjeta de llegada online."] },
    dubai: { n: "Dubái", cc: "AE", t: ["Escala con Emirates. Si tenés más de 6 a 8 h, podés salir: Burj Khalifa, Dubai Mall y el Dubái antiguo (abra por el arroyo, zoco del oro y de especias).", "En junio hace más de 40 °C.", "El metro tiene vagón para mujeres y niños, y hay taxis de techo rosa manejados por mujeres.", "Leyes estrictas: nada de drogas (incluye algunos medicamentos sin receta) y cuidado con las muestras de afecto en público."] },
    johannesburgo: { n: "Johannesburgo", cc: "ZA", t: ["Conexiones el 18/06 y el 22/06 en el aeropuerto OR Tambo: quedate adentro.", "Mucha gente envuelve la valija en film por robos de equipaje despachado.", "No dejes que 'ayudantes' te lleven el carrito."] },
    adis: { n: "Adís Abeba", cc: "ET", t: ["Escala con Ethiopian Airlines. Si es corta, quedate en el aeropuerto.", "Fiebre amarilla: si la escala pasa de 12 h, Tanzania te pide el certificado (y a veces lo piden igual)."] }
  },
  glosario: [
    ["coger", "agarrar (tranqui, es inocente)"], ["vale", "dale"], ["guay / mola", "copado"], ["móvil", "celu"], ["piso", "depto"],
    ["currar", "laburar"], ["tío / tía", "chabón / mina"], ["zumo", "jugo"], ["patatas", "papas"], ["melocotón", "durazno"],
    ["fresas", "frutillas"], ["gafas", "anteojos"], ["bocadillo", "sánguche"], ["caña", "chop chico"], ["vosotros", "ustedes"], ["¡venga!", "¡dale! / ¡chau!"]
  ]
};
