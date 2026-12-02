/* Frases útiles: [en castellano, en el idioma local, cómo se pronuncia] */
window.PHRASES = {
  ca: { n: "Catalán (Barcelona)", tts: "ca-ES", tr: "ca", ai: "catalán", note: "Todos hablan castellano, pero un 'gràcies' cae muy bien.", items: [
    ["Hola / Buen día", "Hola / Bon dia", "O-la / bon DI-a"], ["Gracias", "Gràcies / Merci", "GRA-si-es / mer-SÍ"], ["Por favor", "Si us plau", "si us PLAU"],
    ["Chau", "Adéu", "a-DÉU"], ["La cuenta, por favor", "El compte, si us plau", "el KOM-te, si us PLAU"] ] },
  eu: { n: "Euskera (País Vasco)", tts: "eu-ES", tr: "eu", ai: "euskera", note: "En Bilbao se habla castellano; el euskera aparece en carteles y saludos.", items: [
    ["Hola", "Kaixo", "KAI-sho"], ["Buen día", "Egun on", "e-GUN on"], ["Gracias", "Eskerrik asko", "es-KE-rrik AS-ko"], ["Chau", "Agur", "a-GUR"], ["¡Salud!", "Topa!", "TO-pa"] ] },
  fr: { n: "Francés", tts: "fr-FR", tr: "fr", ai: "francés", note: "Saludá siempre con 'bonjour' al entrar a un negocio: es casi obligatorio. La 'j' francesa suena como nuestra 'll' porteña.", items: [
    ["Hola / Buen día", "Bonjour", "bon-YUR"], ["Buenas noches (saludo)", "Bonsoir", "bon-SUAR"], ["Gracias", "Merci", "mer-SÍ"], ["Por favor", "S'il vous plaît", "sil vu PLÉ"],
    ["Perdón / Disculpe", "Excusez-moi", "ex-kü-ZÉ-mua"], ["No, gracias", "Non, merci", "non, mer-SÍ"], ["¿Cuánto cuesta?", "C'est combien ?", "se kom-BIÉN"],
    ["¿Dónde está el baño?", "Où sont les toilettes ?", "u son le tua-LÉT"], ["La cuenta, por favor", "L'addition, s'il vous plaît", "la-di-SIÓN, sil vu PLÉ"],
    ["Una jarra de agua (gratis)", "Une carafe d'eau, s'il vous plaît", "ün ka-RAF do, sil vu PLÉ"], ["¿Habla inglés?", "Vous parlez anglais ?", "vu par-LÉ an-GLÉ"],
    ["¡Ayuda!", "Au secours !", "o se-KUR"], ["¡Déjeme en paz!", "Laissez-moi tranquille !", "le-SÉ mua tran-KÍL"], ["¡Llamen a la policía!", "Appelez la police !", "a-pe-LÉ la po-LÍS"],
    ["Necesito un médico", "J'ai besoin d'un médecin", "ye be-SUÁN dan med-SÁN"], ["¡Riquísimo!", "C'est délicieux !", "se de-li-SIÓ"] ] },
  de: { n: "Alemán", tts: "de-DE", tr: "de", ai: "alemán", note: "En Berlín casi todo el mundo habla inglés, pero saludar en alemán suma.", items: [
    ["Hola", "Hallo / Guten Tag", "JA-lo / GU-ten tak"], ["Gracias", "Danke schön", "DAN-ke shön"], ["Por favor", "Bitte", "BI-te"], ["Perdón", "Entschuldigung", "ent-SHUL-di-gung"],
    ["No, gracias", "Nein, danke", "nain, DAN-ke"], ["¿Cuánto cuesta?", "Wie viel kostet das?", "vi fil KOS-tet das"], ["¿Dónde está el baño?", "Wo ist die Toilette?", "vo ist di toa-LE-te"],
    ["La cuenta, por favor", "Die Rechnung, bitte", "di REJ-nung, BI-te"], ["¿Puedo pagar con tarjeta?", "Kann ich mit Karte zahlen?", "kan ij mit KAR-te TSA-len"],
    ["¿Habla inglés?", "Sprechen Sie Englisch?", "SHPRE-jen zi ENG-lish"], ["¡Ayuda!", "Hilfe!", "JIL-fe"], ["¡Déjeme en paz!", "Lassen Sie mich in Ruhe!", "LA-sen zi mij in RU-e"],
    ["¡Llamen a la policía!", "Rufen Sie die Polizei!", "RU-fen zi di po-li-TSAI"], ["Necesito un médico", "Ich brauche einen Arzt", "ij BRAU-je AI-nen artst"],
    ["Está bien así (propina)", "Stimmt so", "shtimt so"], ["¡Salud!", "Prost!", "prost"] ] },
  it: { n: "Italiano", tts: "it-IT", tr: "it", ai: "italiano", note: "Con castellano y gestos te entienden bastante, ¡pero intentalo!", items: [
    ["Hola / Buen día", "Ciao / Buongiorno", "CHAO / buon-YOR-no"], ["Gracias", "Grazie", "GRA-tsie"], ["Por favor", "Per favore", "per fa-VO-re"], ["Perdón", "Scusi", "SKU-si"],
    ["Permiso (para pasar)", "Permesso", "per-ME-so"], ["No, gracias", "No, grazie", "no, GRA-tsie"], ["¿Cuánto cuesta?", "Quanto costa?", "KUAN-to KOS-ta"],
    ["¿Dónde está el baño?", "Dov'è il bagno?", "do-VE il BA-ño"], ["La cuenta, por favor", "Il conto, per favore", "il KON-to, per fa-VO-re"], ["¿Habla inglés?", "Parla inglese?", "PAR-la in-GLE-se"],
    ["¡Ayuda!", "Aiuto!", "a-YU-to"], ["¡Déjeme en paz!", "Mi lasci in pace!", "mi LA-shi in PA-che"], ["¡Llamen a la policía!", "Chiami la polizia!", "KIA-mi la po-li-TSÍ-a"],
    ["Necesito un médico", "Ho bisogno di un medico", "o bi-SO-ño di un MÉ-di-ko"], ["Agua sin gas", "Acqua naturale", "A-kua na-tu-RA-le"], ["¡Riquísimo!", "Buonissimo!", "buo-NÍ-si-mo"] ] },
  el: { n: "Griego", tts: "el-GR", tr: "el", ai: "griego", note: "Ojo: 'ne' significa SÍ y 'óji' significa NO.", items: [
    ["Hola", "Γεια σας", "YA sas"], ["Buen día", "Καλημέρα", "ka-li-MÉ-ra"], ["Gracias", "Ευχαριστώ", "ef-ja-ris-TÓ"], ["Por favor / De nada", "Παρακαλώ", "pa-ra-ka-LÓ"],
    ["Sí", "Ναι", "ne"], ["No", "Όχι", "Ó-ji"], ["Perdón", "Συγγνώμη", "sig-NÓ-mi"], ["¿Cuánto cuesta?", "Πόσο κάνει;", "PÓ-so KÁ-ni"],
    ["¿Dónde está el baño?", "Πού είναι η τουαλέτα;", "pu Í-ne i tua-LÉ-ta"], ["La cuenta, por favor", "Τον λογαριασμό, παρακαλώ", "ton lo-ga-rias-MÓ, pa-ra-ka-LÓ"],
    ["¿Habla inglés?", "Μιλάτε αγγλικά;", "mi-LÁ-te an-gli-KÁ"], ["¡Ayuda!", "Βοήθεια!", "vo-Í-thia"], ["¡Déjeme en paz!", "Αφήστε με ήσυχη!", "a-FÍS-te me Í-si-ji"],
    ["¡Llamen a la policía!", "Καλέστε την αστυνομία!", "ka-LÉS-te tin as-ti-no-MÍ-a"], ["Necesito un médico", "Χρειάζομαι γιατρό", "jri-Á-zo-me ya-TRÓ"], ["¡Salud!", "Γεια μας!", "YA mas"] ] },
  tr: { n: "Turco", tts: "tr-TR", tr: "tr", ai: "turco", note: "'Teşekkürler' es largo pero los turcos lo agradecen muchísimo.", items: [
    ["Hola", "Merhaba", "MER-ja-ba"], ["Gracias", "Teşekkürler", "te-shek-kür-LER"], ["Por favor", "Lütfen", "LÜT-fen"], ["Perdón", "Affedersiniz", "a-fe-DER-si-niz"],
    ["Sí / No", "Evet / Hayır", "e-VET / JA-yır"], ["No, gracias", "Hayır, teşekkürler", "JA-yır, te-shek-kür-LER"], ["¿Cuánto cuesta?", "Bu ne kadar?", "bu NE ka-dar"],
    ["Muy caro", "Çok pahalı", "chok pa-ja-LÍ"], ["¿Dónde está el baño?", "Tuvalet nerede?", "tu-va-LET NE-re-de"], ["La cuenta, por favor", "Hesap, lütfen", "je-SAP, LÜT-fen"],
    ["¿Habla inglés?", "İngilizce biliyor musunuz?", "in-gi-LIZ-ye bi-li-YOR mu-su-nuz"], ["¡Ayuda!", "İmdat!", "im-DAT"], ["¡Déjeme en paz!", "Beni rahat bırakın!", "be-NÍ ra-JAT bı-ra-KIN"],
    ["¡Llamen a la policía!", "Polis çağırın!", "po-LÍS cha-ı-RIN"], ["Necesito un médico", "Doktora ihtiyacım var", "dok-to-RA ij-ti-ya-YIM var"], ["¡Qué lindo!", "Çok güzel!", "chok gü-ZEL"] ] },
  "ar-jo": { n: "Árabe de Jordania", tts: "ar-SA", tr: "ar", ai: "árabe levantino (Jordania)", note: "En turismo se habla mucho inglés. 'Shukran' y una sonrisa resuelven casi todo.", items: [
    ["Hola", "مرحبا", "MAR-ja-ba"], ["Saludo formal", "السلام عليكم", "as-sa-LAM a-LEI-kum"], ["Gracias", "شكراً", "SHU-kran"], ["Por favor / Disculpe", "لو سمحت", "law sa-MAJT"],
    ["No, gracias", "لا، شكراً", "la, SHU-kran"], ["¿Cuánto cuesta?", "قديش؟", "a-DEISH"], ["Muy caro", "غالي كتير", "GHA-li ktir"], ["¿Dónde está el baño?", "وين الحمام؟", "wein el-jam-MAM"],
    ["La cuenta, por favor", "الحساب لو سمحت", "el-ji-SAB, law sa-MAJT"], ["¿Hablás inglés?", "بتحكي إنجليزي؟", "bteh-KI in-gli-ZI"], ["¡Ayuda!", "ساعدوني!", "sa-'i-DU-ni"],
    ["¡Dejame en paz!", "خليني بحالي!", "jal-LI-ni b-JA-li"], ["¡Llamen a la policía!", "اتصلوا بالشرطة!", "it-TA-sa-lu bish-SHUR-ta"], ["Necesito un médico", "بدي دكتور", "BID-di dok-TOR"],
    ["Agua", "مي", "mai"], ["Si Dios quiere", "إن شاء الله", "in-sha-AL-lah"] ] },
  "ar-ma": { n: "Dariya (árabe de Marruecos)", tts: "ar-SA", tr: "ar", ai: "dariya, el árabe marroquí", note: "Además del dariya, el francés se usa muchísimo: 'bonjour' y 'merci' funcionan en todos lados.", items: [
    ["Hola", "سلام", "sa-LAM"], ["Gracias", "شكرا", "SHU-kran"], ["Por favor", "عافاك", "'a-FAK"], ["No, gracias", "لا، شكرا", "la, SHU-kran"],
    ["¿Cuánto cuesta?", "بشحال؟", "bsh-JAL"], ["Muy caro", "غالي بزاف", "GHA-li bez-ZAF"], ["¿Dónde está el baño?", "فين كاين الطواليت؟", "fin KAIN tua-LIT"],
    ["La cuenta, por favor", "الحساب عافاك", "l-ji-SAB, 'a-FAK"], ["Basta, no me interesa", "صافي، ما بغيتش", "SA-fi, ma bghit-SH"], ["¡Andate! (firme)", "سير فحالك!", "sir f-JA-lek"],
    ["¡Ayuda!", "عتقوني!", "'at-QU-ni"], ["¡Llamen a la policía!", "عيطو للبوليس!", "'ai-TU l-bo-LIS"], ["Necesito un médico", "خصني طبيب", "khas-SNI tbib"],
    ["Agua", "الما", "l-MA"], ["¡Riquísimo!", "بنين", "bnin"] ] },
  "ar-eg": { n: "Árabe de Egipto", tts: "ar-EG", tr: "ar", ai: "árabe egipcio", note: "'Khalas' (basta, ya está) es tu palabra mágica con los vendedores.", items: [
    ["Hola", "أهلاً", "AH-lan"], ["Gracias", "شكراً", "SHU-kran"], ["Por favor (a un hombre)", "من فضلك", "min FAD-lak"], ["No, gracias", "لا شكراً", "la' SHU-kran"],
    ["Basta / Ya está", "خلاص", "kha-LAS"], ["¿Cuánto cuesta?", "بكام؟", "bi-KAM"], ["Muy caro", "غالي أوي", "GHA-li A-wi"], ["¿Dónde está el baño?", "فين الحمام؟", "fein el-jam-MAM"],
    ["La cuenta, por favor", "الحساب لو سمحت", "el-ji-SAB, law sa-MAJT"], ["¿Hablás inglés?", "بتتكلم إنجليزي؟", "bi-tit-KAL-lim in-gi-LI-zi"], ["¡Ayuda!", "الحقوني!", "el-ja-'U-ni"],
    ["¡Dejame en paz!", "سيبني في حالي!", "SIB-ni fi JA-li"], ["¡Llamen a la policía!", "اطلبوا البوليس!", "ot-LO-bu el-bo-LIS"], ["Necesito un médico", "محتاجة دكتور", "mej-TA-ga dok-TOR"],
    ["Agua", "مية", "MAI-ya"], ["¡Qué lindo!", "حلو أوي", "JE-lu A-wi"] ] },
  zh: { n: "Chino mandarín", tts: "zh-CN", tr: "zh-CN", ai: "chino mandarín (caracteres simplificados)", note: "Mostrá el texto en chino: los tonos son difíciles y con la pantalla no fallás.", items: [
    ["Hola", "你好", "ni JAO · nǐ hǎo"], ["Gracias", "谢谢", "SHIE-shie · xièxie"], ["Disculpe", "不好意思", "bu jao I-si · bù hǎoyìsi"], ["No, gracias", "不用了，谢谢", "bu IONG le, SHIE-shie"],
    ["¿Cuánto cuesta?", "多少钱？", "DUO-shao CHIÉN · duōshao qián"], ["Muy caro", "太贵了", "tai GUEI le · tài guì le"], ["¿Dónde está el baño?", "洗手间在哪里？", "SHI-shou-chien tsai NA-li"],
    ["La cuenta", "买单", "MAI-dan · mǎidān"], ["Sin picante, por favor", "不要辣", "bu IAO la · bú yào là"], ["Un poquito picante", "微辣", "uei LA · wēi là"],
    ["¿Habla inglés?", "你会说英语吗？", "ni juei shuo ING-iü ma"], ["¡Ayuda!", "救命！", "chiu-MING · jiùmìng"], ["¡No me toque!", "别碰我！", "bie PENG uo · bié pèng wǒ"],
    ["¡Llamen a la policía!", "请报警！", "ching bao-CHING · qǐng bàojǐng"], ["Necesito un médico", "我需要医生", "uo shü-IAO i-SHENG"], ["Agua caliente (¡para el mate!)", "热水", "re SHUEI · rè shuǐ"], ["¡Riquísimo!", "好吃！", "jao-CHI · hǎochī"] ] },
  ko: { n: "Coreano", tts: "ko-KR", tr: "ko", ai: "coreano", note: "Para traducir coreano, Papago anda mejor que Google.", items: [
    ["Hola", "안녕하세요", "an-nyong-ja-SE-io"], ["Gracias", "감사합니다", "kam-sa-jam-NI-da"], ["Por favor, deme...", "주세요", "chu-SE-io"], ["Disculpe (para llamar al mozo)", "저기요", "cho-GI-io"],
    ["Perdón", "죄송합니다", "chue-song-jam-NI-da"], ["Está bien / No, gracias", "괜찮아요", "kuen-cha-NA-io"], ["¿Cuánto cuesta?", "얼마예요?", "OL-ma-ie-io"],
    ["¿Dónde está el baño?", "화장실 어디예요?", "jua-chang-SHIL o-di-ie-io"], ["La cuenta, por favor", "계산해 주세요", "ke-san-je chu-SE-io"], ["Sin picante, por favor", "안 맵게 해 주세요", "an MEP-ke je chu-SE-io"],
    ["¿Habla inglés?", "영어 하세요?", "iong-o ja-SE-io"], ["¡Ayuda!", "도와주세요!", "to-ua-chu-SE-io"], ["¡Basta, no haga eso!", "하지 마세요!", "ja-chi ma-SE-io"],
    ["¡Llamen a la policía!", "경찰 불러 주세요!", "kiong-CHAL bul-lo chu-SE-io"], ["Necesito un médico", "의사가 필요해요", "ui-sa-ga pi-rio-JE-io"], ["¡Riquísimo!", "맛있어요!", "ma-shi-SO-io"] ] },
  ja: { n: "Japonés", tts: "ja-JP", tr: "ja", ai: "japonés", note: "'Sumimasen' sirve para todo: perdón, disculpe, gracias por la molestia.", items: [
    ["Hola", "こんにちは", "kon-ni-chi-UA"], ["Gracias", "ありがとうございます", "a-ri-ga-TOO go-sai-mas"], ["Disculpe / Perdón", "すみません", "su-mi-ma-SEN"], ["Por favor", "お願いします", "o-ne-gai-shi-mas"],
    ["No, gracias / Estoy bien", "大丈夫です", "dai-YOO-bu des"], ["¿Cuánto cuesta?", "いくらですか？", "i-KU-ra des ka"], ["¿Dónde está el baño?", "トイレはどこですか？", "TOI-re ua DO-ko des ka"],
    ["La cuenta, por favor", "お会計お願いします", "o-kai-KEI o-ne-gai-shi-mas"], ["¿Habla inglés?", "英語を話せますか？", "EI-go o ja-na-se-MAS ka"], ["¡Ayuda!", "助けて！", "ta-SU-ke-te"],
    ["¡Basta!", "やめてください！", "ia-ME-te ku-da-sai"], ["¡Es un acosador! (en el tren)", "痴漢です！", "CHI-kan des"], ["¡Llamen a la policía!", "警察を呼んでください！", "kei-SA-tsu o ION-de ku-da-sai"],
    ["Necesito un médico", "医者が必要です", "I-sha ga ji-tsu-IOO des"], ["Antes de comer", "いただきます", "i-ta-da-ki-MAS"], ["¡Riquísimo!", "おいしい！", "oi-SHII"] ] },
  za: { n: "Sudáfrica y Namibia (inglés local)", tts: "en-ZA", tr: "en", ai: "inglés (con giros sudafricanos)", note: "El inglés alcanza para todo. Estas palabras te van a sacar sonrisas.", items: [
    ["Hola (zulú)", "Sawubona", "sa-wu-BO-na"], ["Hola (xhosa, Ciudad del Cabo)", "Molo", "MO-lo"], ["Gracias (zulú)", "Ngiyabonga", "ngi-ia-BON-ga"], ["Gracias (xhosa)", "Enkosi", "en-KO-si"],
    ["Gracias (afrikáans, también en Namibia)", "Dankie", "DAN-ki"], ["¿Cómo va? (jerga)", "Howzit?", "jau-ZIT"], ["¡Genial!", "Lekker!", "LE-ker"],
    ["Semáforo", "Robot", "RO-bot"], ["Asado", "Braai", "brai"], ["'Ahora ahora' (pronto)", "Now now", "nau nau"] ] },
  sw: { n: "Suajili", tts: "sw-KE", tr: "sw", ai: "suajili", note: "'Pole pole' (despacio) es el mantra del Kilimanjaro.", items: [
    ["Hola", "Jambo / Habari", "YAM-bo / ja-BA-ri"], ["¿Todo bien? (y te responden 'Poa')", "Mambo?", "MAM-bo"], ["Gracias (muchas)", "Asante (sana)", "a-SAN-te (SA-na)"], ["Por favor", "Tafadhali", "ta-fa-DZA-li"],
    ["Perdón", "Samahani", "sa-ma-JA-ni"], ["No, gracias", "Hapana, asante", "ja-PA-na, a-SAN-te"], ["¿Cuánto cuesta?", "Bei gani?", "bei GA-ni"], ["Muy caro", "Ghali sana", "GA-li SA-na"],
    ["¿Dónde está el baño?", "Choo kiko wapi?", "CHO-o KI-ko UA-pi"], ["La cuenta, por favor", "Naomba bili", "na-OM-ba BI-li"], ["¡Ayuda!", "Nisaidie!", "ni-sa-i-DI-e"],
    ["¡Dejame!", "Niache!", "ni-A-che"], ["¡Llamen a la policía!", "Ita polisi!", "I-ta po-LI-si"], ["Necesito un médico", "Nahitaji daktari", "na-ji-TA-yi dak-TA-ri"],
    ["Despacio", "Pole pole", "PO-le PO-le"], ["Sin problemas", "Hakuna matata", "ja-KU-na ma-TA-ta"], ["Bienvenida", "Karibu", "ka-RI-bu"] ] }
};
