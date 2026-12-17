# Fonts consultades

Data de consulta d'aquesta passada: **15 de desembre de 2026**.

Jerarquia aplicada: bases de la convocatòria, legislació oficial, documentació de l'Ajuntament, apunts lliurats, guies públiques i bibliografia. Els apunts no es tracten com a font normativa.

## 1. Documents del repositori

| Fitxer | Què és | Ús |
| --- | --- | --- |
| `source-documents/Bases.pdf` | Bases específiques de l'expedient 2026/000036705. Decret 9884/2026, de 6 d'agost. CSV `IV762WZMNUETLP4JDVNXI5HHCQ`. 29 pàgines. | Font principal de la plaça, les funcions, el temari i la prova teòrica. |
| `source-documents/BGRALS-ple-2022-04-07.pdf` | PDF descarregat el 15/12/2026 des de [mataro.cat](https://www.mataro.cat/ca/lajuntament/oferta-docupacio-publica/bases-generals-de-seleccio-i-altres-normes-propies/bases_processos_selectius.pdf/@@download). Capçalera: Ple de 7 d'abril de 2022, BOPB de 28 d'abril de 2022. | Puntuació de la teòrica (10) i de la pràctica (20), temari general de l'annex 3, nombre de temes del C1. |
| Onze fitxers `.odt` de `source-documents/` | Apunts d'estudi, no bases. | Material de partida dels temes 1 a 9 i 11, amb les correspondències d'`ERRATA.md`. |

Els originals no s'han modificat. El text se n'ha extret amb `pdftotext` i `odfpy` cap a fitxers temporals de treball, fora del repositori.

## 2. Què diuen les bases sobre la plaça C1-04

- Una plaça de tècnic especialista de la plantilla de personal funcionari.
- Codi identificador 48. Subgrup C1. Annex C1-04. Servei de Manteniment.
- Missió: donar suport tècnic operatiu a la unitat d'adscripció.
- Funcions: incidències i ordres de treball, contacte amb tercers, visites i informes d'equipaments i espai públic, inventari, suport al seguiment d'obres i serveis externalitzats, vehicle municipal, prevenció de riscos, i altres funcions de la competència professional que encomanin els caps.
- Titulació: Batxillerat, FPII o CFGS.
- Català: nivell C1, amb prova apte o no apte si no s'acredita. L'excepció de nivell B2 és només de l'annex C1-02.

## 3. Proves, segons els textos llegits

**Teòrica** (bases específiques, apartat 8.1.3): màxim 10, mínim 5, eliminatòria. Per al C1, 20 preguntes i 2 de reserva. En blanc o amb més d'una resposta: no es tenen en compte. Cada error descompta una quarta part del valor d'un encert.

```
Q = (A − E/4) × P / N
```

N hi és definit com a «nombre de preguntes totals». Les bases no diuen si aquest total inclou les dues de reserva ni com se substitueix una pregunta anul·lada. Les BGRALS consultades tampoc no regulen les preguntes de reserva. El criteri de l'aplicació (N = 20, i les de reserva només substitueixen) està explicat a `ERRATA.md` i a la pantalla de la prova. No és una regla escrita amb aquestes paraules.

No hi ha durada de la prova teòrica en els textos consultats.

**Pràctica:** les bases específiques remeten a l'apartat 8.5.1.5 de les BGRALS. Aquest apartat valora les proves pràctiques sobre 20 punts i en descriu el gènere (supòsit escrit, prova sobre el terreny, treball o projecte, o la formulació que concreti l'òrgan). No fixen nombre de supòsits ni temps. El mínim de la meitat, aplicat a 20, dona 10. Aquesta xifra és una lectura conjunta dels dos textos, no una frase única de les bases específiques.

**Psicològica:** màxim 6, no eliminatòria.

Fase d'oposició fins a 36 punts. Fase de concurs fins a 18. La suma 10 + 20 + 6 coincideix amb el màxim de 36.

## 4. Temari oficial

El temari general dels temes 1 a 11 és el de la base 17 per al subgrup C1, exclosos els annexos C1-02 i C1-03. El text coincideix amb l'annex 3 de les BGRALS per a les places A1, A2 i C1, llevat dels enunciats que l'annex 3 reserva a A1 o a A1/A2.

El temari específic dels temes 12 a 40 és el de l'annex C1-04, copiat de manera literal a `datasets/syllabus.json`.

Les BGRALS, apartat 8.5.1.5.1, fixen 40 temes per al grup C1 en l'accés lliure, amb remissió al Reial decret 896/1991, de 7 de juny. El reial decret no s'ha llegit sencer en aquesta sessió; se'n registra la cita que fan les bases generals.

La contractació administrativa de l'annex 3 de les BGRALS va etiquetada A1 i A2. No forma part del C1.

## 5. Font normativa contrastada en aquesta sessió

| Referència | Què se n'ha comprovat | Estat |
| --- | --- | --- |
| [BOE-A-2024-3099](https://www.boe.es/eli/es/ref/2024/02/15/(1)) | Reforma de l'article 49 de la Constitució, de 15 de febrer de 2024. Publicada al BOE núm. 43, de 17 de febrer de 2024. Entra en vigor el dia de la publicació. | Consultada el 15/12/2026. |
| [BOE-A-1978-31229](https://www.boe.es/eli/es/c/1978/12/27/(1)/con), text consolidat, darrera actualització publicada el 20/05/2026 | Articles 1 a 165, 167 i 168, disposicions addicional primera i segona i transitòries primera, segona i quarta. Quatre reformes: 1992 (article 13.2), 2011 (article 135), 2024 (article 49) i 2026 (article 69.3). | Rellegeit el 16/12/2026 sobre el consolidat. |
| Constitució, edició en català del codi electrònic del BOE | Oberta en part el 16/12/2026: articles 1 a 6. La resta no s'ha confrontat article per article. | Parcial. |
| Llei 6/2020, d'11 de novembre | El peu de signatura de `Bases.pdf` la cita com a norma de la signatura electrònica del document. No se n'ha llegit l'articulat. Serveix per detectar que els apunts del tema 8 encara parteixen de la Llei 59/2003. | Parcial. |
| Pàgina de bases generals de Mataró | Existeixen dos PDF diferents: les bases ordinàries i les bases d'estabilització. La modificació del Ple d'1 de desembre de 2022 localitzada a l'ordre del dia municipal correspon a les bases d'estabilització. | Pendent de verificar si les bases ordinàries també es van modificar aquell dia. |
| [ROM de Mataró](https://www.mataro.cat/ca/lajuntament/organitzacio/documents/rom.pdf) | Text de 98 articles. Diligència: BOPB 10 de març de 2017, entrada en vigor 3 d'abril de 2017. Articles usats a les tres lliçons del tema 3. | Consultat el 16/12/2026. |
| [CIDO, ROM de Mataró](https://cido.diba.cat/normativa_local/33996/reglament-organic-municipal-ajuntament-de-mataro) | Darrera aprovació definitiva el 10/03/2017. Etiqueta de vigent. Cap modificació posterior a la fitxa. | Consultat el 16/12/2026. |
| [Llei 7/1985 consolidada](https://www.boe.es/eli/es/l/1985/04/02/7/con) | Articles 19 a 27. Darrera actualització publicada el 03/10/2026. | Consultada el 16/12/2026. |
| [Decret legislatiu 2/2003, consolidat al BOE](https://www.boe.es/buscar/act.php?id=DOGC-f-2003-90008) | Articles 48 a 68. Darrera actualització publicada el 13/07/2026. El BOE adverteix que la consolidació autonòmica és informativa. | Consultat el 16/12/2026. El portal jurídic no ha retornat l'articulat. |
| [STC 111/2016](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2016-6839) | Dos incisos nuls de l'article 26.2 de la Llei 7/1985. | Consultada el 16/12/2026. |
| [Llei orgànica 6/2006 consolidada](https://www.boe.es/eli/es/lo/2006/07/19/6/con) | Títol preliminar, institucions principals i articles 110 a 116 i 173. Darrera actualització publicada el 28/12/2022. | Consultada el 16/12/2026. |
| [STC 31/2010](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2010-11409) | Fall: preàmbul, «y preferente», article 76.4, «con carácter exclusivo», incís de l'article 111, i interpretació dels articles 110 i 112. | Consultada el 16/12/2026. |
| [Tractat de la Unió Europea, CELEX 12016M/TXT](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:12016M/TXT) | Articles 13 a 19. Versió consolidada del DOUE C 202 de 2016. | Consultat el 16/12/2026. |
| [Tractat de funcionament, CELEX 12016E/TXT](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:12016E/TXT) | Articles 235, 236, 238, 252 a 256, 267, 285 a 294. Mateixa versió consolidada. | Consultat el 16/12/2026. |
| [Llei 39/2015 consolidada](https://www.boe.es/eli/es/l/2015/10/01/39/con) | Articles 1 a 15, 21 a 25, 29 a 33, 40 a 44, 54 a 62, 66, 68, 70 a 96. Darrera actualització publicada el 06/11/2024. L'article 3.b continua dient «menores incapacitados». | Consultada el 16/12/2026. |
| [Codi civil consolidat](https://www.boe.es/eli/es/rd/1889/07/24/(1)/con) | Articles 2.1, 29, 30, 240, 246, 247, 249 i 250. Darrera actualització publicada el 03/01/2025. L'article 2.1: les lleis entren en vigor als vint dies de la publicació completa al BOE, si no disposen una altra cosa. | Consultat el 16/12/2026. |
| [Constitució, codi electrònic del BOE en català](https://www.boe.es/biblioteca_juridica/codigos/codigo.php?id=158&lang=ca&modo=1&tipo=C) | Referència BOE-A-1978-31229-CA. Actualització indicada: 20 de maig de 2026. S'ha llegit el català dels articles 1 a 6. L'article 1.1 diu «Estat social i democràtic de Dret». No s'ha confrontat article per article tot el text. | Consultada el 16/12/2026. Parcial. |
| [Decisió (UE) 2023/2061](https://eur-lex.europa.eu/eli/dec/2023/2061) | Article 3: mandat 2024-2029. Espanya, 61 escons. La llista d'estats suma 720. Són 27 estats en aquesta llista. No és el cens de comissaris ni el sostre de l'article 14 del Tractat. | Consultada el 16/12/2026. |
| [INE, taula 2861, municipi 08121](https://www.ine.es/jaxiT3/Datos.htm?t=2861) | Mataró, xifra definitiva: 131.683 habitants a 1 de gener de 2025 i 132.768 a 1 de gener de 2026. | Consultada el 16/12/2026. |
| [Reial decret 1117/2025](https://www.boe.es/eli/es/rd/2025/12/03/1117) | Xifres del padró a 1 de gener de 2025, amb efectes des del 31 de desembre de 2025. El detall municipal es publica a l'INE, no a l'annex del decret. | Consultat el 16/12/2026. |
| [Reial decret 1089/2026](https://www.boe.es/eli/es/rd/2026/12/02/1089) | Xifres a 1 de gener de 2026, amb efectes des del 31 de desembre de 2026. El 16 de desembre de 2026 aquests efectes encara no han començat. | Consultat el 16/12/2026. |
| [STC 111/2016, BOE-A-2016-6839](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2016-6839) | El fall confirma els dos incisos nuls de l'article 26.2. El mateix fall també declara altres nul·litats, com l'incís de l'article 97 del text refós de règim local. | Rellegeit el 16/12/2026. |
| [STC 31/2010, traducció anglesa no oficial del Tribunal Constitucional](https://www.tribunalconstitucional.es/ResolucionesTraducidas/31-2010,%20of%20June%2028.pdf) | Fonament 59: l'article 110.1 no és inconstitucional. L'exclusiva no sempre cobreix la matèria sencera. Fonament 61: l'article 112, entès com a potestat reglamentària d'organització interna i d'ordenació funcional de la competència executiva, no és contrari a la Constitució. No inclou una potestat reglamentària general de desplegament de la llei estatal. | Consultada el 16/12/2026. La traducció és no oficial. |
| [Llei 29/2010, BOE-A-2010-13843](https://www.boe.es/eli/es-ct/l/2010/08/03/29/con) | Consolidat castellà. Darrera modificació 13/03/2020. Articles 1 a 24 i disposició addicional primera. El portal jurídic no ha retornat el cos català. El PDF del Parlament és el text de 2010, no el consolidat. | Consultada el 16/12/2026. |
| [Decret 76/2020, DOGC 8195](https://dogc.gencat.cat/ca/document-del-dogc/?documentId=879889) | Articles 1 a 3 llegits en una còpia catalana del decret. L'article 2 s'aplica a la Generalitat, no a l'Ajuntament de Mataró. | Consultat el 16/12/2026. |
| [Reial decret 203/2021](https://www.boe.es/eli/es/rd/2021/03/30/203/con) | Articles 1 i 2. Desplega les lleis 39/2015 i 40/2015. Els preceptes reservats a l'àmbit estatal no es prediquen de l'Ajuntament. | Consultat el 16/12/2026. |
| [Llei 19/2014, BOE-A-2015-470](https://www.boe.es/eli/es-ct/l/2014/12/29/19/con) | Consolidat castellà. Actualització publicada el 13/07/2026. Articles 1 a 8, 13 i 18 a 39, en els preceptes citats a les lliçons. Inclou els ens locals. | Consultada el 16/12/2026. |
| [Llei 19/2013, BOE-A-2013-12887](https://www.boe.es/eli/es/l/2013/12/09/19/con) | Article 2.1.a, article 15 i article 16. Actualització publicada el 09/07/2022. L'article 15 no es copia damunt de l'article 23 català. | Consultada el 16/12/2026. |
| [Reglament (UE) 2016/679](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679) | DOUE L 119, de 4 de maig de 2016. Considerant 26 i article 4. No s'han transcrit les bases jurídiques. | Consultat el 16/12/2026. |
| [Llei orgànica 3/2018, BOE-A-2018-16673](https://www.boe.es/eli/es/lo/2018/12/05/3/con) | Articles 1 i 2. Actualització publicada el 27/12/2025. La resta, inclosa la videovigilància, no s'ha llegida. | Consultada el 16/12/2026. |
| [Reial decret legislatiu 5/2015, BOE-A-2015-11719](https://www.boe.es/eli/es/rdlg/2015/10/30/5/con) | Text refós de l'Estatut bàsic de l'empleat públic. En vigor des de l'1/11/2015. Darrera actualització publicada el 25/11/2026, en vigor des del 26/11/2026: Reial decret llei 42/2026, article 49. Articles llegits: 1 a 31, 52 a 68, 70, 75 a 79 i disposició final quarta. El llibre segon del Reial decret llei 6/2023 és de l'Administració de l'Estat. No llegits: llei catalana de funció pública, conveni, catàleg de faltes, Llei 31/1995, Llei 40/2015 i quanties de la llei de pressupostos. | Consultat el 16/12/2026. |
| [Reial decret legislatiu 2/2004, BOE-A-2004-4214](https://www.boe.es/eli/es/rdlg/2004/03/05/2/con) | Text refós de la Llei reguladora de les hisendes locals. En vigor des del 10/03/2004. Darrera actualització publicada el 07/10/2026, amb efectes per a l'IBI des del 08/10/2026. Articles llegits del pressupost: 162 a 194, en els preceptes citats. L'article 165.1 encara cita la Llei 18/2001. L'article 174 encara cita el text refós de contractes de 2000. | Consultat el 16/12/2026. |
| [Reial decret 500/1990, BOE-A-1990-9664](https://www.boe.es/eli/es/rd/1990/04/20/500/con) | Desenvolupa el pressupost local. Articles 1, 9 i 52 a 60. El peu del consolidat informatiu indica actualització el 27/03/2026. | Consultat el 16/12/2026. |
| [Ordre EHA/3565/2008, BOE-A-2008-19916](https://www.boe.es/eli/es/o/2008/12/03/eha3565/con) | Estructura dels pressupostos locals. Articles 1 a 9, capítols de despesa i ingrés, article 21 i articles 60 a 63. Modificada per l'Ordre HAP/419/2014, aplicable als pressupostos de 2015 i següents. El peu del consolidat informatiu indica actualització el 19/12/2025. | Consultada el 16/12/2026. |
| [Llei 17/2015, BOE-A-2015-9676](https://www.boe.es/eli/es-ct/l/2015/07/21/17/con) | Igualtat efectiva de dones i homes. Text català consolidat amb vigència indicada des del 18/03/2023. Darrera actualització del BOE publicada el 17/03/2023, en vigor des del 18/03/2023. Entrada en vigor originària: 12/08/2015. Articles 1 a 17. La disposició transitòria primera s'ha llegit al castellà del BOE. L'article 7.1.a és vigent des de l'01/01/2022. L'article 35.4 és derogat. L'article 2.a encara cita el text refós de contractes de 2011 i l'article 4.1 encara cita la Llei 30/1992. | Consultada el 16/12/2026. |

## 6. Fonts territorials · 16/12/2026

S’han contrastat els enunciats 13–18 amb l’annex C1-04 de `source-documents/Bases.pdf`, pàgines 21–22. L’índex territorial és [datasets/territori/fonts.json](datasets/territori/fonts.json): organisme, URL, consulta, actualització, format, llicència, cobertura, camps, verificació i límits. Un valor nul indica que no s’ha acreditat la dada, no que la llicència sigui lliure. S’hi distingeixen instantànies, pàgines, mostres i consultes sense resultat.

- **MUN, RIU, PMU i ID.** [Presentació de la ciutat](https://www.mataro.cat/ca/la-ciutat/sobre-mataro), [Sant Simó](https://www.mataro.cat/sites/re-natura/la-riera-de-sant-simo), [estudi ambiental del pla de mobilitat](https://www.mataro.cat/ca/temes/urbanisme/imatges-i-documents/20191010_eae_mataro.pdf) i [Idescat 081213](https://api.idescat.cat/emex/v1/dades.json?id=081213). Lectura del context, els límits i els eixos. El cens anual de 2026 (t195/f321, 24/11/2026) no és la sèrie padronal. Superfície 2026 provisional (f271, 04/05/2026).
- **BAR.** Ajuntament de Mataró. Servei en Sistemes d’Informació i Telecomunicacions. [Geoportal](https://mapes.mataro.cat/), límit dels barris; data HTTP del ZIP 04/05/2023, actualització efectiva no indicada. Transformació de coordenades, sense generalitzar els límits. [Condicions generals de reutilització](https://www.mataro.cat/transparencia/llicencia-de-reutilitzacio-de-la-informacio-publica); prevalen les específiques. El catàleg del [nomenclàtor](https://serveisweb.mataro.cat/GeoMat/Nomenclator/) s’ha localitzat i s’ha comprovat el contenidor MDB, no se n’han llegit totes les fitxes.
- **VIA i EQU.** Ajuntament de Mataró, [Dades obertes](https://apex.mataro.org/dadesobertes), DS_CARRER01 i DS_EQUIP01, 16/12/2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). CSV amb WKT i servei REST JSON. S’han normalitzat noms i geometries, s’han seleccionat categories d’equipaments i s’han deduplicat coincidències dels camps importats. Les associacions espacials són càlculs propis i les incidències són fictícies. No s’utilitzen serveis de mapes en temps d’estudi.

**Reproducció.** Des de l’arrel, en un entorn Python aïllat, instal·la `python -m pip install -r scripts/requirements-territori.txt`. Executa `python scripts/territori.py` i `python -B scripts/test_territori.py`. Per defecte no hi ha xarxa: es verifiquen les empremtes de `source-documents/territori/manifest.json` i es reconstrueix `datasets/territori/atles.json` a partir dels originals. `python scripts/territori.py --descarrega` permet recuperar-los de les URL del manifest; si l’empremta canvia, s’atura. Per adoptar una nova versió cal revisar en una còpia separada les dates i condicions, comparar registres i tornar a verificar les preguntes, coordenades i associacions abans de substituir la instantània. Els originals no formen part de la interfície.

## 7. Fonts tècniques · 16/12/2026

Lectures dirigides. Cada lliçó i pregunta en concreta les seccions. Les guies i manuals tècnics no s’equiparen a normes obligatòries.

- **14.** [NIST, unitats SI](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes), [OpenStax, College Physics 2e](https://openstax.org/books/college-physics-2e/pages/20-1-current), [All About Circuits](https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/) i [Electrical Installation Guide](https://www.electrical-installation.org/enwiki/Definition_of_Power_Factor). Magnituds, prefixos, circuits i potència.
- **15 i 17.** [RD 842/2002, REBT](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099), consolidat amb darrera actualització publicada el 03/09/2025: arts. 18–20, ITC-BT-01, 03, 05, 18–24 i 28, entre altres apartats indicats a les lliçons. [RD 614/2001](https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881), risc elèctric, i [RD 171/2004](https://www.boe.es/buscar/act.php?id=BOE-A-2004-1848), coordinació. La lectura del consolidat no substitueix les disposicions publicades.
- **16.** [INSST, Iluminación en el puesto de trabajo](https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413), [RD 486/1997](https://www.boe.es/buscar/act.php?id=BOE-A-1997-8669), [DB-SUA](https://www.codigotecnico.org/pdf/Documentos/SUA/DBSUA.pdf), [DB-HE](https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf), REBT, [RD 1890/2008](https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634), [Generalitat, llum artificial](https://mediambient.gencat.cat/ca/05_ambits_dactuacio/atmosfera/contaminacio_luminica/installacions-llum-artificial/) i [EIA, consum](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php).
- **18.** [RD 346/2011](https://www.boe.es/buscar/act.php?id=BOE-A-2011-5834), àmbit de les infraestructures comunes de telecomunicacions. [FOA](https://www.thefoa.org/tech/ref/premises/overview.html), [Cisco](https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html), [IBM](https://www.ibm.com/think/topics/network-topology) i RFC 1034, 1812, 2131, 3550 i 4188. Materials, components, topologies i serveis de xarxa.

## Tema 19. Escomeses (16/12/2026)

- Ministeri d’Habitatge i Agenda Urbana, [DB HS de salubritat](https://www.codigotecnico.org/pdf/Documentos/HS/DBHS.pdf), document de 14/06/2022. Secció HS 4, apartats 3.1, 3.2.1.1 i 3.2.1.2.1: esquema de subministrament, mínims de l’escomesa i ubicació de la clau general. El consolidat del portal tècnic indica que no té valor jurídic propi. No se n’infereix qui repara el ramal a Mataró.
- Aigües de Mataró, [Reglament del servei d’abastament](https://oficinavirtual.aiguesmataro.com/api/doc/F2104/reglament-abas), text d’1/10/2008: articles 4.e (claus i límits), 29 (execució, reparacions i possible repercussió) i 39 (instal·lacions interiors i mesura en façana). S’estudia la redacció del document, sense convertir la remissió de 1975 en una indicació tècnica actual.
- Ajuntament de Mataró, [comunicat de 4/12/2026](https://www.mataro.cat/ca/actualitat/noticies/2026/aigues-de-mataro-actualitza-el-reglament-del-servei-daigua-per-donar-resposta-als-nous-reptes-socials-i-ambientals). Aprovació inicial al Ple del dia anterior; resta contrastar l’aprovació definitiva i l’entrada en vigor abans d’actualitzar el criteri local.

## 8. Pendents documentals anteriors

Queden sense obrir: les lleis orgàniques a què remeten els articles 54, 55.2, 57.5, 68, 81, 92, 107, 116, 122 i 165 de la Constitució; la decisió sobre el nombre de comissaris; l'augment d'advocats generals; l'Estatut del Tribunal de Justícia; el text castellà oficial dels fonaments 59 i 61 més enllà de la traducció anglesa no oficial; la resta de la Constitució en català, article per article; el PDF del ROM en aquesta passada, per tornar a comprovar l'article 71.3.d; la Llei 40/2015 article per article; els reials decrets dels esquemes nacionals d'interoperabilitat i de seguretat; la Llei 6/2020; el catàleg de serveis del Consorci AOC; l'ordre o seu electrònica municipal; el decret del Govern que aprova el marc d'interoperabilitat; la llei catalana de funció pública i el conveni del personal de Mataró; la resta del Reglament (UE) 2016/679 i de la Llei orgànica 3/2018; el pressupost i les bases d'execució de l'Ajuntament de Mataró; la Llei orgànica 2/2012 sencera; la Llei de contractes del sector públic; la Llei 5/2008; el pla i el conveni d'igualtat de Mataró; el calendari anual d'inhàbils; la Llei 4/2010, article 38; la correspondència de l'article 54 de la Llei 8/1987; el RITE, el RIPCI, la resta del CTE i de prevenció i el trànsit. El 16 de desembre de 2026 la xifra de padró amb efectes ja iniciats és la de 131.683 habitants a 1 de gener de 2025. La de 132.768 no té efectes fins al 31 de desembre de 2026. Les preguntes del padró i de la composició del Parlament s'han corregit de manera puntual i conserven l'identificador.
