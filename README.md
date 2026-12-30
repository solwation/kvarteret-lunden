# Kvarteret Lunden

En fristående, opersonlig 3D-visning av Kv. Lunden för den som vill utforska området och den modellerade bostaden L1007.

**[Öppna Kvarteret Lunden i 3D](https://solwation.github.io/kvarteret-lunden/)**

En första statisk 3D-visning finns i projektet. Den innehåller området, L1007 och ytterligare befintliga lägenhetsmodeller, trapphus med hissar och ett garage med tomma förråd.

## Omfattning

De målade väggarna har en mycket fin rollerstruktur i närljus, och takmaterialet en något grövre sprutstruktur. Färger och geometri behålls; detaljen tonar bort mellan1,5 och4,5m. Ytorna är konstnärliga antaganden, inte verifierade standardval. Den verifierade takvyn är oförändrad i fast dagsljus; en separat strykljuskontroll visar takmaterialets struktur. `?quality=0` eller `?nopaint` stänger av just denna detalj (#346). [Egna jämförelser, diagnosticerat strykljus och kostnad](docs/verification/346/README.md).


Trapphusen i Hus A, B, C och L får dagsljus från sina egna fönster och entréglas: nära glaset ljusnar väggar, golv och tak utan att fräta ut, djupare in dominerar ett dämpat lampljus, och målade väggar och golv har ett svagt målningskorn, ett slitageband i handhöjd och blankslitna fläckar. Telefonprofilen och renderbudgeten (draw calls, ljus, pass) är oförändrade (#347). [Egna före/efter-bilder och kontroller](docs/verification/347/README.md).

I **Hjälp** kan du slå på **Vindljud** för besöket. Det börjar avstängt och sparas inte. Ett syntetiskt vindsus följer samma fasta bris och byar som träden, med lövprassel nära träd och dovare ljud inomhus; öppna fönster släpper in ett svagt sus med samma vindstyrka. Ljudet använder inga inspelningar eller externa tjänster, och miljödjuren förblir ljudlösa (#336). [Ljudmätningar och den granskade kontrollen](docs/verification/336/README.md). Öppna fönsters sus blir också svagare och dovare bakom modellerade innerväggar, stängda dörrar och bjälklag; själva öppningen och den jämna vindbädden dämpas inte en gång till (#348). [Källurval och ljudmätningar](docs/verification/348/README.md). Samma knapp slår också på ett syntetiskt porlande från Höje å, starkast vid åns fåra och borta på 70 m avstånd, och ett svagt avlägset stadsbrus som följer besökarens lokala klocka (starkast i rusning, nästan borta på natten); inomhus dämpas båda. Tyst när knappen är av; nivåerna är gissningar (#352). [Mätningar](docs/verification/352/README.md).


Trädkronornas lövkort som ses nästan från kanten tonas bort på nära håll, så kronorna inte längre ser strimmiga ut under och bredvid träden. Bara inom 30 m (före mobilens LOD-gräns) och aldrig kronans täta kärna; skuggor, vind, LOD, årstider och draw-antal är oförändrade (#331). [Egna före/efter-bilder under kronan och i parken](docs/verification/331/README.md).

Träden har fått egna arter och former: breda runda lönnar, kupolformade lindar, oregelbundna ekar och smala björkar med hängande kronor, med fler grenar som syns genom kronan och särskilt på vintern, och varje träd lutar och växer lite på sitt eget sätt. Arten är en deterministisk dragning per trädposition (ett antagande, ingen inventering); trädens platser, årstidsfärger, vind, LOD och mobilprofil är publikens egna och draw-antalet oförändrat (#327). [Egna före/efter-bilder sommar och vinter, nära och på avstånd](docs/verification/327/README.md).

Gräsänderna i ån simmar med små simtag och lämnar ett svagt V-kölvatten som slutar vid strandkanten; ibland tippar de med stjärten upp, vilar en stund på stället eller skakar fjädrarna, och lyfter en kort bit om man springer rakt mot dem. Det är passiv miljö utan matning, ljud eller poäng; vattnet och renderbudgeten är i övrigt oförändrade (+1 draw medan kölvatten syns) (#323). [Egna före/efter-bilder och kontroller](docs/verification/323/README.md).

Även i backen vid butiken följer asfaltlagningarna vägens lutning. [Se vägen före och efter rättningen (#382)](docs/verification/382/README.md).

Gatorna har runda gjutjärnslock mitt i körbanan och dagvattengaller i rännstenen längs kantstenen, och gårdens gångar tre små galler; de ligger platt på ytan, fria från lagningar och övergångsställen, och döljs under snön (#319). [Egna jämförelsebilder och kontroller](docs/verification/319/README.md).

Skuggiga norrväggar (Hus L:s tegel och Å-husens tegel, socklar och vita puts, stödmurarna och parktrappan) har diskreta fläckar av mossa och alger lågt ned och lite grönare fogar; söder-, öst- och västsidor, telefonprofilen och renderbudgeten är oförändrade (#320). [Egna jämförelsebilder och kontroller](docs/verification/320/README.md).
På hösten ligger nedfallna löv i höstens färger glest på gräsmattor, grus, gångar, kantsten och gator, tätare under träden och längs kantstenen och fler ju senare på hösten det blir; sommar, vinter och vår är marken fri från löv, och gatans löv vid trottoaren glesnar på samma sätt. Månaden kommer från publikens årstider (`?month=10`); på mobil ritas bara den genomsnittliga lövtonen, utan nya draws (#317). [Egna jämförelsebilder och kontroller](docs/verification/317/README.md).

Under snömånaderna (december–februari) ligger ett tunt snölager på smala uppåtvända ytor: fönsterbleck, takkanter och murkrön, räckenas överliggare, bänkar, loggiaplattor och plåtkanter på Hus L och Å-husen A/B/C, gårdens och busshållplatsens bänkar; väggar och branta ytor får ingen, och övriga månader, ritanrop och telefonens enkla material är oförändrade (#321). [Egna jämförelsebilder och kontroller](docs/verification/321/README.md).

De ljusa putsfasaderna (Hus L:s övre våningar och Å-husens loggior och entrénischer) har en fin putsstruktur och svaga smutsstrimmor under fönsterblecken och vid golven, med samma medelton, öppningar, glas, tak och renderbudget (#311). [Egna jämförelsebilder och kontroller](docs/verification/311/README.md).

Taken har diskreta falsar/papplister och en lugn vädrad matthet längs fallinjen, med oförändrad medelfärg på håll, samma snö och renderbudget; Hus L:s ljusa plåtavtäckning är nu en list längs takkanten så att takpappen syns (#308). [Egna jämförelsebilder och kontroller](docs/verification/308/README.md).

Räcken utomhus (Hus L:s loftgång och takterrasser, loggiorna och garagetakets räcken i kvarteret samt busskurens stål) har en matt, lätt borstad pulverlackerad metallyta med diskret kantljus som dämpas i skymning; färger, geometri, batchar och renderbudget är oförändrade (#309). [Egna jämförelsebilder dag/skymning och kontroller](docs/verification/309/README.md).

Häckarna vid Hus L:s uteplatser har synliga bladklungor med mjuka mörka skrevor, mörkare inre nära marken och en svagt ljusare topp; detaljen tonar bort på håll, och form, färger, snö och renderbudget är oförändrade (#310). [Egna jämförelsebilder sommar/vinter och kontroller](docs/verification/310/README.md).

Gårdens grus och parkens grusgångar har små stenar i varierande ljushet och storlek, mörkare finmaterial emellan och svag ojämnhet i en delad gruskarta, med oförändrad medelfärg på håll, samma snö, gångbarhet och draws (#312). [Egna jämförelsebilder och kontroller](docs/verification/312/README.md).

Bänkarna på gården, under pergolorna och i busskuren har ådring längs varje ribba, en svag väderbiten gråton och ljusare slitna kanter, utan nya ritanrop eller texturer. [Den första versionen](docs/verification/313/README.md) har fått [årsringar, kvistar och små torksprickor från Realism Foundry 3D](docs/verification/383/README.md). Utseendet är uppskattat.

Avståndsdiset har luftperspektiv: lite blåare på mellanavstånd och ljust mot den fasta himmelsfärgen vid full dimma, utan väder eller varm sida mot solen; närområdet under 200 m och renderbudgeten är oförändrade (#314). [Egna jämförelsebilder och kontroller](docs/verification/314/README.md).

Gatorna ser använda ut: svagt mörkare och blankare hjulspår, enstaka smala sprickor (några tätade med svart bitumen), sprickor längs vägkanten, fler och mer verklighetstrogna lagningar och övergångsställets vita fält slitna där hjulen går, med samma vägbredder, kantstenar, gångbarhet och draws (#316). [Egna jämförelsebilder och kontroller](docs/verification/316/README.md).

I kyla (`?month=1`, eller `?temp=` under +8 °C) stiger diskret ljus mjuk ånga från husens takhuvar, skolans skorstenar och de platta takens ventilationsenheter och böjs av vinden; standardscenen är juli och har ingen (#345). [Egna bilder och kontroller](docs/verification/345/README.md).

Trädkronor, buskar, gårdens perenner och vassen vid ån vajar svagt i en fast lätt bris, skuggorna följer med; stammar, klippta häckar, klätterväxter och renderbudget är oförändrade (#315). [Egna bilder och kontroller](docs/verification/315/README.md).

Gräsmattorna har mjuka torrare och frodigare fläckar och små tuvor, och mönstret upprepas mindre på 10–20 m håll; medelfärgen på håll, säsonger och snö är oförändrade (#306). [Egna jämförelsebilder och kontroller](docs/verification/306/README.md).

Fasadernas ogenomskinliga fönsterglas har en lugn himmelsreflex: varje ruta skiftar lite i ljushet och ton och är ljusare upptill. Genomsiktligt glas, karmar, nattfönster och renderbudget är oförändrade (#307). [Egna jämförelsebilder dag/natt och kontroller](docs/verification/307/README.md).

Trädens löv har mjuk lokal färgtoning och diskreta sidonerver i den befintliga lövatlasen; effekten syns främst nära, med oförändrad lövform, säsonger och LOD (#305). [Egna jämförelsebilder och kontroller](docs/verification/305/README.md).

Åvattnet har lågmälda stationära ljuskrusningar nära betraktaren, med gemensam fas över båda fortsättningsskarvarna och full avtoning på avstånd. Befintliga färger, vattennivåer och vinteryta behålls (#303). [Egna jämförelsebilder och shaderkostnad](docs/verification/303/README.md).

Trädens bark har mycket grund ljusrelief och svagt varierad matt yta; björkens mörka märken behåller sin flata form. Effekten syns främst nära stammen, med befintliga färger, löv och fjärr-LOD kvar (#302). [Egna jämförelsebilder och budget](docs/verification/302/README.md).

Hus L:s solpaneler har diskreta cellmellanrum, tunna ledarbanor och lugn glasstruktur. Panelernas form, placering och takgång är kvar (#304). [Egna bilder, källbundna kontroller och exakt kostnad](docs/verification/304/README.md).

Den tvära backen söder om åbron har en längre, mjukt ansluten väg-/gångprofil. Brohöjder, vatten och byggnadsnivåer behålls; den nya lokala profilen är ett antagande (#301). [Kontroller, egna bilder och exakt budget](docs/verification/301/README.md).

En smal trottoar följer Realgymnasiets tegelfasad vid Sankt Lars väg och ansluter vid båda gavlarna; bredd och höjd är uppskattade (#300).

Stenläggningen vid gatuhörnet följer trottoarens sväng och markhöjd, med sammanhängande anslutningar i båda ändar (#299).

Uteplatsernas betongplattor har grunda fogar och mjuka plattkanter som reagerar på ljuset; snöytan och den skyddade portikens plattläggning behålls (#296).

Skärmväggarnas målade brädor har mjukare träådring, grunda fogar och svagt varierad matt yta; färger, ram och placering behålls (#297).

Den lokala vägens asfalt har små stenkorn och svaga färgskiftningar som tonar ned på avstånd; vägens form och vinterutseende är kvar (#294).

Hus L:s tegel har grunda fogar och lågmäld lerstruktur i ljuset, med befintliga färger, förband och öppningar kvar (#293).

Kakel och klinker i kök och våtrum har grunda fogar, mjuka plattkanter och mattare fogytor; befintliga färger och plattmått behålls (#292).

Parkettgolvens enstavs- och trestavsytor har finare böjd träådring och lågmäld mattlacksglans, med befintliga kulörer, plankmått och gångytor kvar (#291).

Gången i hus A/B/C:s trapphus följer de verkliga trappstegens ovansida i stället för en ramp (#290).

Synliga fasta ytor i L1004/L1201 går att mäta även när lägenheternas insida visas sammanslagen på håll (#289).

L1004 och L1201 ritas med färre delar på håll; insidan tonas mjukt bort före fjärrvyn. Nära besökaren, och medan en dörr eller ett fönster är öppet inom 12 meter, visas de rörliga delarna fullt (#288). Befintliga dörrar, fönster och förflyttning behålls.

Åfiskarnas sex befintliga artformer har egna huvud-, fen- och stjärtprofiler, med smal ål, flatare gäddhuvud och djupare braxen (#274). Befintliga färger, storlekar och lokala simrörelser behålls.

Hus L:s långfasad har ett skydd mot att den bakomliggande huskroppen slår igenom vid visning på långt håll (#253).

På det norra gräsfältet finns en liten modellerad fotbollsplan med fasta mål,
åskådarbänkar och fontän som passiv miljö, utan bollar eller spelinteraktioner (#250).

De två hållplatsstolparna vid Sankt Lars väg visar Lund S:t Lars Karpvägen; det avslutade lokala vägarbetets signalvagn och varningsstativ är borttagna (#247).

Nordics bakre parkering, grå grund och trappfötter möter den befintliga ritade grässluttningen; den antagna kontaktformen ändrar inte byggnadens vånings- eller takhöjd (#249).

Skolornas gräsmattor använder samma gräsdetalj, höstfärg och snö som den omgivande marken (#233).

Vägar och gångstråk i utkanten fortsätter bort i dimman; vägarnas kartlagda geometri och gånggränser är bevarade (#230).

Promenadytan i väster når 25 meter längre ut på befintlig mark, med byggnads- och vattenskydd kvar (#232).

Behåll byggnader, omgivning, fast inredning, förflyttning, dörrar och mätverktyg. Ta bort personlig möblering, teckningar, foton, familjereferenser, karaktärer, poäng, leksaker och andra spelinslag. Användarens uttryckliga undantag (#235–238, 2026-11-03) tillåter generiska ankor, utekatter, ekorrar och åfiskar enbart som passiva miljödjur, jämte befintliga ponnyer; det tillåter inte matning, klappning, fångst, klickmål, poäng, ljud eller personliga namn.

Söder om träfotgängarbron ligger en inhägnad hage med två ponnyer (importerad från originalet, #76; skjulet står på jämn mark, #80, och har flyttats tillsammans med vattenhon närmare staketet med bibehållen passage, #102; placeringen är ett antagande). Ponnyerna har rundare hals/mule, smalare hårstrån och sammanhängande ben/hovar i en fortsatt stiliserad form (#269); färger, skala och animationer behålls. De är enbart miljö och går inte att klappa eller interagera med; de betar gräset i hagen (#78), som är en tät låg matta som växer tillbaka på 72 timmar verklig tid och sparas lokalt i webbläsaren (#84), tre skuggträd står i hagen och ponnyerna söker skydd i regn och står synliga inne i skjulet när det är snö (#79/#87; i snömånaderna har ponnyerna varsitt vintertäcke (#103), halm ligger i skjulet och en girlang med varma lampor hänger på framkanten, #92; saknar väder här, testa med `?paddockrain=0.8` och `?month=1`). Lägg till `?nopaddock` i adressen för att stänga av hagen. Ponnyerna rör sig mer levande (#324): man och svans följer den fasta brisen, kroppen lutar lite när de flyttar vikten (vintertäcket följer med), öronen läggs bakåt och svansen slår när en fluga landar på sommaren, och en betande ponny tar små långsamma steg vidare när gräset framför mulen är kort. [Egna före/efter-bilder och kontroller](docs/verification/324/README.md).

I snömånaderna syns korta, mjuka andedräktsplymer vid ponnyernas näsborrar (#340). Den befintliga snösäsongen är en enkel köldproxy; visningen har ingen faktisk temperatur eller vädermotor, och på sommaren är effekten av. Ponnyerna förblir tysta miljödjur utan interaktion. [Egna bilder och kontroller](docs/verification/340/README.md).

När träden och gårdens klängväxt saknar löv vintertid ritas deras tomma lövbatcher inte (#104). Mars och sommar visar dem igen; stammar, vintergröna växter och snö är kvar.

Visningen ska vara statisk och fungera **utan Cloudflare-integration**. Originalets Workers, WebSockets, delade lagring och speltjänster ska inte användas. Eventuell lokal lagring ska ha egna namn och aldrig läsa eller ändra originalets data.

Under uppbyggnaden återanvänds exakta mark- och åsampel i små tillfälliga tabeller (#246). De rensas när terrängens eller parkeringens underlag byts och släpps före den vanliga visningen. Inget sparas mellan besök. Lokala startmätningar finns i verifieringsdokumentationen; tiderna varierar med enhet och webbläsare.

På telefoner frigörs CPU-kopian av trapphusens färdigritade dörrskyltar när bilden har laddats upp till grafiken. Skyltarnas upplösning och de uppdaterbara hissdisplayerna behålls.

Vid Karpvägen visas ett passivt utegym med trästationer, snedbänkar, parallellställning och en svart hinderbana med nät, stubbar och balansbalkar (#234/#243). Grusytan har låg stålkant; sittbänkar, papperskorg och lyktarmaturer hör till miljön. Pressstocken är fast. Placering, storlek och material är bildtolkade antaganden, inte verifierad utrustning på platsen. Redskapen är fast omgivning utan tränings- eller poängfunktion.

Fyra anonyma grå katter väljer varierade mål på gården, vid ån och hundratals meter bort (#245). Ett litet lokalt klockschema ger sammanhängande resor, vila och återkomst, ibland klättring till Hus A:s entrétak eller ett internt nosmöte med små hjärtan. ID-baserad variation ger olika resor utan personliga profiler. Åtta anonyma katter till går fasta klockstyrda slingor, varannan varvning åt motsatt håll, på gräsmattan mellan Hus A och B, i parken norr om Klockhuset, på skolgården i nordväst, vid hästhagen, längs ån väster- och österut, på gräset söder om ån och på södra åstranden (#260); var och en har en egen enfärgad päls. De är passiv omgivning utan namn, ljud eller klickfunktion. Befintliga 32 meter på dator, 18 meter på telefon och animerad närpose inom 7 meter behålls; vintersäsongen döljer dem. Kropp, huvud och mule har sammanhängande neutrala ytor, mindre inbäddade ögon och rundade öron (#268); alla tolv behåller sin enfärgade päls och en sammanslagen draw per katt. Modell, tider och beteenden är visuella antaganden. `?nocats` stänger av katterna. Pälsen har en svag hårriktning och glans, svansen svänger efter vändningar och viftar lite, öronen rycker ibland, och en sittande katt tvättar ansiktet eller flanken, lägger svansen runt tassarna eller ser sig omkring; efter en lång vila sträcker den på sig innan den går vidare (#322). [Egna före/efter-bilder och kontroller](docs/verification/322/README.md).

En regnbågsfärgad luftballong färdas ibland över kvarteret (#239), under 36 av varje 40 minuter med mjuk in-/uttoning. Den följer den lokala klockan och är enbart dekor utan kollision eller interaktion. Höjden 90 meter och ritavståndet är visuella antaganden för den molnfria visningen.

Höje å och dess stränder fortsätter genom terrängkanterna tills dimman döljer dem (#231). Planläget följer OSM; bankmått, fjärrvattennivå och den sista västliga fortsättningen är antaganden. Befintliga brohöjder och navigationsgränser behålls.

Gräsänderna har tydliga hoplagda vingar, mindre ögon och hanens vita halsring (#266).

Fyra anonyma ankor simmar och går vid Höje å som två stabila hona–hane-par (#235/#244). Kropp, hals och huvud har sammanhängande profiler, med låga vikta vingar och tydligare simfötter (#270). Honorna leder, paren kan bilda en tillfällig grupp och röra sig längs ett större åstråk. Ett synligt par kan ibland stanna för en kort näbbpuss med små hjärtan och sedan fortsätta. De är enbart miljö utan ljud eller spelarinteraktion; placering, storlek och beteende är visuella antaganden.

Nära åns stränder flyter klungor av näckrosblad, med vita blommor på sommaren (#282). Bladen är svagt kupade med tunna nerver och blommorna har välvda, överlappande kronblad (#295). De ligger på samma platser vid varje besök, är ren kuliss och ritas bara nära ån; art, antal och storlek är antaganden.

På Höje ås yta driver små bleka fläckar och enstaka löv sakta nedströms, så att det syns åt vilket håll vattnet rinner (#280). De följer den synliga åfåran runt krökar och bropelare, är enbart miljö och ritas bara nära ån. Fart, antal, storlek och färg är visuella antaganden, inte uppmätt flöde. `?nodrift` stänger av dem.

I Höje å syns passiva fiskar och ringar när de går upp till ytan (#238). Rörelsen följer ett fast lokalt seed och besökarens klocka; inget fiske eller klickmål finns. Fiskarna följer visningens egna vatten- och bottenhöjder, ritas inom 45 meter och kan döljas med `?noriverfish`. Antal, arter, storlek och rörelse är visuella antaganden.

Fiskarna i ån simmar i lösa stim som vänder tillsammans (mört/braxen och abborre), står ibland stilla mot strömmen i lä bakom näckrosbladen och vakar då och då vid ytan så att större ringar sprids (#326). Det är passiv miljö utan fiske, matning eller ljud; inga nya draw calls, texturer eller lagring. [Egna före/efter-bilder och kontroller](docs/verification/326/README.md).

Fyra anonyma ekorrar hoppar mellan trädkronor, klättrar och letar på marken vid ån, hagen och en sydlig lund (#237). De är enbart miljö, utan nötter, matning eller interaktion, och döljs vintertid. Den sammanhängande kroppen, smalare ansiktet och böjda svansplymen (#271) behåller samma passiva rörelser och en mesh per djur. Ekorrarna har en fluffigare svans som böljar i en S-form och balanserar hopp och språng, sätter sig på bakbenen och mumsar med framtassarna, gräver ner något mest på hösten och gräver i marken på vårvintern, och stannar upp och spanar med ryckiga huvudrörelser (#325). Det är fortfarande passiv miljö utan föremål, ljud eller interaktion, och varje djur är kvar en draw. [Egna före/efter-bilder och kontroller](docs/verification/325/README.md). Ekorrarna klättrar nu på trädens synliga bark: i en lös spiral uppför den lutande stammen med magen mot barken, ut längs en huvudgren där de sitter och gungar lite med kronan i vinden, springer och hoppar mellan grenar och till grannträd bara där två grenpunkter ligger inom 2,6 m, och kommer ned med huvudet först (#328). Fortfarande passiv miljö, en draw per djur. [Egna före/efter-sekvenser och kontroller](docs/verification/328/README.md).

Nordic Wellness vid Sankt Lars väg har tegelfront med varma bottenfönster, grön glasentré med synlig trappa, grön hall och terrängföljande parkering (#240). Fasadskylten är självritad och innebär inget samarbete; mått och material är visuella antaganden. Den separata mobilbudgetavvikelsen följs i #242.

Sydplatåns mark är lokalt förankrad i tio granskade LM-markpunkter och två byggnadsaproner (#106). Källans 77 markhöjdsvar och attribution är bevarade. RH2000 minus 14,36 m är en relativ modellreferens; horisontell registrering, interpolation och apronmått är antaganden. Punkten mäter mark, inte ådjup eller lägenhetsgolv. Den ritade triangelytan approximerar den mjuka markmodellen.

Uteplatshäckarnas åtta befintliga geometridelar ritas var för sig på datorn (#119). Telefonerna behåller originalets enda batch; lövform, färg, placering och gånghinder är oförändrade.

Takterrassernas fasta räcken delas på datorn per hel terrass och gavel (#118), så delar utanför kameran kan väljas bort. Telefoner behåller sin tidigare sammanslagna geometri; utseende och fysiska mått är oförändrade.

Gårdens 272 pergolalampor ritas i två kompletta grupper (#115), så lampor utanför kameran eller helt bakom ett tätt garagetak kan väljas bort per pergola. Placering, utseende och befintlig lampstyrning behålls.

De tolv befintliga loggiaöppningarna i hus A/B/C går att passera i båda riktningarna (#114). Kollisionen lämnar samma 0,85 m öppning som modellen visar; golv, glas och fasta väggar behålls.

Hållplatsens plattform och taktila yta följer de faktiskt ritade terrängtrianglarna (#113), så gräset hålls under beläggningen. Kartlagda gränser, kantsten och tidigare 4/4,4 cm ytlyft är bevarade.

Sankt Lars vägs södra broanslutning har ett högre vägkrön med separata lägre slänter åt väster och öster (#99), förankrat i elva LM-markpunkter och fem tvärsektioner. Väg-/gångcykelbroarnas datum −3 m, anslutningsramp och interpolation är antaganden; LM-punkterna mäter mark. Södra gångcykelbrons ritade anslutning följer nu den lokala gångmarken.

Skolmuren mitt emot kvarteret slutar österut i en tegelkur med öppet framparti, plant tak, fast bänk och en plattyta mot gatan (#157). Muren och kurväggarna stoppar förflyttning medan entrén är öppen. Mått och placering är visuella antaganden.

HepCat-huset öster om Sankt Lars väg har valmat tak i norr, tegelgavel med nummer 21 i söder och en högre vit mittdel med tvärgående tak (#155). Det svarta falsade taket och fasaddetaljerna är visuella tolkningar; byggnadens befintliga fotavtryck behålls.

Vägbron över Höje å har en upphöjd trottoar och grönt kryssräcke på västsidan, vägräcken och svart plåträcke på östsidan (#153). GC-brons fackverk är grönt. Mått och färger är visuella fototolkningar; befintliga däcknivåer och frihöjder behålls.

Broarnas betong har diskret porstruktur och små skiftningar i mattheten (#298). Båda broarnas geometri och höjder samt granitkantstenens yta behålls; materialvärdena är visuella antaganden.

Fjärrmarken söder om terrängrutnätet följer sommargräsets beräknade medelfärg (#160). En kort ramp möter de små upphöjda kantdelarna vid z 460; rampens 12 m längd är ett visuellt antagande.

Höje ås vatten, stränder och dalbotten följer ett svagt fall nedströms, tolkat från markreferenser. Vattenstånd och djup är fortsatt uppskattningar. Vid broarna har ån en smalare vattenfåra med vass, hängbjörk och pil samt tätare vegetation i fonden (#154). Bredder, arter och placeringar är visuella antaganden; gångvägen under broarna behålls.

Träbrons jordramper har sammanhängande grässidor ner till den ritade återrängen vid båda landfästena (#107). Gånghöjder och vattenpassagen under bron är oförändrade.

Parkens gångstråk, vägarna längs Höje å och de kartlagda kvartersvägarna i väster, norr, öster och söder har fasta lampstolpar som följer terrängen (#95/#96). Placeringar och mått är visuella antaganden; visningen behåller sitt fasta dagsljus.

Modellen är en fristående visualisering och kan innehålla avvikelser. Fast inredning och material i L1007 är ett exempel och utgör inte verifierad standard för samtliga bostäder. Projektet är inte Peabs officiella tjänst.

När du lämnar en plats på mobilen kan visningen frigöra grafikminne för ytor som inte synts på en stund.
När du återvänder läses de in igen från kopior som redan finns på enheten.
[Se minnesmätning och återbesök i mobilprofilen (#385).](docs/verification/385/README.md)

## Koppling till originalet

Original: [solwation/lunden-3d-apartment](https://github.com/solwation/lunden-3d-apartment).

Detta repo har en egen, ren historik för att inte kopiera originalets personliga filer och historik. Det fungerar som en vidareutveckling med originalet som `upstream`; det är inte en GitHub-fork och synkar inte automatiskt.

Förbättringar av byggnader, geometri, fast inredning, rendering och navigation ska löpande bedömas för överföring från originalet. Varje överföring granskas för beroenden, personligt innehåll, spelinslag och nätverksanrop innan den publiceras. Se [rutinen för uppdateringar](docs/upstream.md).

## Lokal start för utvecklare

```sh
git clone https://github.com/solwation/kvarteret-lunden.git
cd kvarteret-lunden
git remote add upstream https://github.com/solwation/lunden-3d-apartment.git
git fetch upstream main
```

Installera och starta visningen:

```sh
npm ci
npm run dev
```

Öppna http://localhost:8157. Bygg för publicering med `npm run build`; de statiska filerna hamnar i `dist/`. Ingen backend, Cloudflare-konfiguration eller driftcredential behövs. Tillfälliga fel vid hämtning av planritningen får ett automatiskt återförsök; permanent fel ger Försök igen. Välkomstkortet visar laddningssteget, sekunder och en förloppsstapel; står ett steg still länge visas ”Det här tar ovanligt lång tid” med Försök igen.

På dator används W A S D/piltangenter för att gå. Shift ger 4,8 m/s utomhus och 3,2 m/s inne; vanlig gång är fortsatt 1,6 m/s (#241). Rikta mittpunkten mot en dörr eller lucka och klicka för att öppna/stänga; E fungerar också. Mittpricken visas utan uppmaning. Skärmläsare får fortfarande namnet på handlingen. Första klicket när musen är fri fångar bara musen. I mätläget väljer klick mätpunkter i stället för att öppna objekt. På mobil används styrreglaget och dragning i vyn, även samtidigt med två fingrar. På mobil och skärmar upp till 960 px visas en liten knapp med vald plats. Knappen öppnar en meny som stängs efter val, vid tryck utanför eller med Escape. Större skärmar har platsknappar. Platsmenyn flyttar besökaren till området, L1007, L1004, L1201, innergården, trapphuset, garaget, hästhagen, parken vid Sankt Lars väg 42, klocktornet, Nordic Wellness eller bilbron, i den ordningen (#211). Tab byter till nästa plats i menyordningen medan besökaren tittar runt med fångad mus, och efter sista platsen börjar det om; Shift+Tab går till föregående. Esc släpper musen så att en plats kan väljas i menyn. Det finns inga sifferkortkommandon för platser (#261). De fyra utsiktsplatserna (`VIEWPOINTS` i `src/main.js`, *guess*-koordinater, höjd från marken; Nordic Wellness står vid gångytans norra kant och tittar mot gymmet öster om Sankt Lars väg (OSM-väg 1136415461), #213; bilbron på brons gångbana vid `deckY`) står på marken och tittar mot målet. På skärmar över 960 px bryts menyraden på två rader i stället för att rulla; under 960 px är den den vanliga rullgardinsknappen, som ryms på 390 px. Hästhagen placerar besökaren utanför grinden, med blicken in mot hagen; ponnyerna står vid ankomsten framför besökaren vid staketet (`Paddock.greet`, #88) och är tydligt i bild på både dator och mobil. L1004 och L1201 har modellerade interiörer. L1201:s val tar besökaren till lägenhetens entréhall på våning 3, innanför dörren från loftgången. Med fri mus, i hjälpdialoger och i textfält fungerar Tab som vanlig fokusnavigering. Mät avstånd väljer två punkter på ytor. Alla mått är ungefärliga modellmått.

På datorn samlas områdets synliga träd och gatlyktor i färre ritningar; detaljerna behålls.

Häckarna vid Hus L:s uteplatser har en lätt bucklig, klippt form med mörkare fot och naturlig tonvariation. Formen är en visuell approximation; gångöppningar och modellens höjd är oförändrade.

Hus A/B:s gemensamma parkdörrar på plan −1 har genomskinligt glas i metallramen. Material och profilsnitt är visuella antaganden; dörrmått och utåtgående rörelse är oförändrade.

I Hus A och B:s källarplan är ytterhörnen hela tegelväggar där loggiorna ligger under marknivå.

Klocktornets fyra urtavlor visar besökarens lokala tid med tydliga visare och timmarkeringar.

Sankt Lars väg 41 har tre våningar ovan sockeln, en lägre tvåvåningsflygel, trapptorn vid 41A och 41B samt valmade plåttak med skorstenar (#151). Mått, färger och fasaddetaljer är visuella modellantaganden.

Sju äldre fyravåningspaviljonger i södra Sankt Lars har samma röda tegelstil, vita sockel, friser och inramade fönster som nr 41 (#164). Husens befintliga kartkonturer, våningsantal och tak behålls; fasaddetaljer och färger är visuella antaganden.

Sadeltakshusens gavlar söder om ån sluter tätt upp till taknocken, så himlen inte längre syns genom öppna trianglar (#158).

Realgymnasiet på Sankt Lars väg 20 har ett gavelhus, en lägre länga med takkupor och trapptorn samt en hög hall (#156). Byggnadens mått och fasaddetaljer är visuella modellantaganden.
Framför byggnaden visas även en antagen parkering med 16 hela rutor samt ett övergångsställe med låg refug, pollare, skyltar och en enfärgad orange flagga (#161). Kontur, kapacitet och placeringar är modellantaganden, inte kartverifierade uppgifter.

Gångbanor och trottoarer ansluter längs körbanornas kanter även i sneda korsningar. Vid södra bro-/parkanslutningen möts de skurna ytorna längs samma trottoarkant, så överlappande asfalt inte bildar ljusa eller mörka triangelflisor (#124). Där följer gånghöjden de faktiskt ritade mark-/gångytorna, med en sammanhängande lokal övergång till omgivningens markfunktion (#135). Kartkopplingen vid Karpvägens mynning har en mjuk avrundning; dess radie är ett visuellt antagande.

På pekskärmar går man genom att sätta tummen var som helst på bildens vänstra del (under hjälpknappen och platsmenyn): spaken hamnar under tummen, följer med om tummen dras förbi kanten och återgår till sin vilande plats i hörnet när tummen lyfts. Höger del av bilden är för att titta. I hjälpdialogen finns **Anpassa touchknappar**: dra Öppna/Stäng och Mät avstånd dit du vill, ändra storlek på dem och spaken (nyp eller reglage) och genomskinlighet eller spegla allt för vänsterhänta. Spara, Avbryt och Återställ standard finns i redigerarens list. Layouten sparas bara på enheten i `localStorage` med nyckeln `kvarteret-lunden.touch-layout`; om lagringen är blockerad gäller den under besöket. Standardlayouten är tumbågen.

Vid automatisk uppdatering sparas plats och blickriktning tillfälligt i flikens egen `sessionStorage` med nyckeln `kvarteret-lunden.update-resume`. Uppgifterna läses och tas bort vid nästa start, godtas i högst fem minuter och berör aldrig originalets lagring.

Om webbläsaren tappar grafiken (WebGL) och får tillbaka den, laddar promenaden om på samma plats och med samma vy. Nyckeln `kvarteret-lunden.gl-reload-at` begränsar automatisk omladdning till en gång per minut. Vid ett andra avbrott inom minuten visas knappen **Ladda om**.

På iPhone och iPad sparar promenaden grafikminne genom att avstå från flersampling på skärmen och i speglarna. Kanter kan därför bli taggigare. Om promenaden startas inom tio minuter efter den automatiska omladdningen används högst en bildpunkt per CSS-pixel och spegelbilden begränsas till 128 × 128 pixlar. Den inställningen gäller tills sidan laddas om. Vid vanlig start är spegelgränsen 512 × 512 på mobil och 1 024 × 1 024 på dator.

Visningen har inga externa nätverksanrop. Three.js ingår i publiceringspaketet.

## Lägg till på hemskärmen

På iPhone/iPad: öppna länken i Safari, välj Dela och Lägg till på hemskärmen. På Android: öppna webbläsarens meny och välj installation eller Lägg till på startskärmen, beroende på webbläsare. Appen har egen grön L-ikon, Apple Touch-ikon och manifest med ikoner för Android. Manifestet anger en beständig startlänk till projektets egen GitHub Pages-adress, utan tillfälliga versionsparametrar. En redan skapad genväg kan behöva tas bort och läggas till igen för att visa den nya ikonen.

## Publicering

Visningen är publicerad på **[solwation.github.io/kvarteret-lunden](https://solwation.github.io/kvarteret-lunden/)** via GitHub Pages. `.github/workflows/pages.yml` kör `npm test` och `npm run test:node` (med full git-historik, eftersom vissa tester jämför mot fastlåsta baslinjecommits), bygger och publicerar automatiskt efter varje push till `main`. En misslyckad kontroll stoppar publiceringen. Publicering ska enbart innehålla de granskade statiska filer som visningen behöver.


En öppen visning kontrollerar nya versioner varje minut och när fliken blir synlig eller nätet återkommer. Efter tio sekunders inaktivitet visas en femsekunders nedräkning. Rörelse och annan inmatning avbryter nedräkningen; hjälp och mätning skjuter upp den. Plats och blickriktning återställs efter omladdningen. På dator klickar man Fortsätt utforska för att fånga musen igen. Om webbläsaren blockerar lagring startar den nya versionen från välkomstvyn. Ingen inloggning behövs. Nätfel låter den befintliga visningen fortsätta. Ändringar som bara berör dokumentation laddar inte om besökaren.

### Återställning efter dubbla Pages-artefakter (#350)

Workflowens enda `publish`-jobb kör npm-installation, tester och bygge till `dist/`,
sedan `actions/upload-pages-artifact@v3` och `actions/deploy-pages@v4`. Efter exempelvis
ett HTTP502 vid deploy kan en job-omkörning lämna två `github-pages`-artefakter i samma
körning. Om loggen säger `Multiple artifacts named "github-pages"` / `Artifact count
is 2`, använd en **ny workflow-körning** i stället för ännu en omkörning av det jobbet.

Publiceringsägaren sparar gammalt run-id och full `headSha`, kontrollerar att `main`
fortfarande pekar på avsedd revision och samordnar med andra pågående publiceringar:
`concurrency: pages` med `cancel-in-progress: true` kan avbryta en annan körning.
Om `main` har gått vidare måste avsedd leverans samordnas; en ny körning får inte
beskrivas som den gamla revisionen eller motivera en återställning av andras ändringar.

I Actions: välj **Publish Kvarteret Lunden → Run workflow → main**. Motsvarande
kommando nedan **startar publicering** och är avsett för publiceringsägaren:

```sh
gh workflow run pages.yml --repo solwation/kvarteret-lunden --ref main
```

Kontrollera nytt run-id, `event: workflow_dispatch` och avsedd full `headSha`.
Läs artefaktmetadata via `gh api repos/solwation/kvarteret-lunden/actions/runs/RUN_ID/artifacts`:
den nya körningen ska ha en `github-pages`-artefakt. Följ tester, bygge, uppladdning
**och faktisk deploy till success**; uppladdning eller köad deploy räcker inte.
Rutinen kräver ingen artefaktradering, workflowändring eller produktändring och ändrar
inte normala leveranskontroller. Den är en anpassning av en verifierad återställning
i källprojektet, inte ett påstående om en inträffad publik incident; se
[proveniens](docs/upstream.md#ny-pages-körning-efter-dubbla-artefakter-350) och
[GitHubs manual-run-guide](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow).

## Verifiering

Normalpackarens befintliga hjälpfunktion normaliserar nu riktningar före bytekonvertering (#256).
Den har inget produktionsanrop i den publika visningen; ändringen aktiverar ingen ny packning
eller synlig renderförändring. [Avgränsning och egna kontroller](docs/verification/256/README.md).

Promenadytan sträcker sig ner till ån, över broarna och bland skolbyggnaderna till klocktornet (`WALK`, `src/farwalk.js`); `tools/farwalk-check.mjs` kontrollerar den. `node tools/riverat-check.mjs` jämför flod- och kollisionsresultat mot baslinjen och mäter kontrollernas kostnad.

`npm test` granskar importkedjan, planunderlaget och frånvaro av privata referenser och originalets tjänster. `npm run test:node` kör alla Nodetester i `tools/*test*.mjs` och `src/*.test.mjs` med `node --test`; filer som startar en webbläsare (importerar playwright) hoppas över och körs för hand (#357). `npm run build` skapar det statiska publiceringspaketet. Kör `CHROME_PATH=/sökväg/till/chrome node tools/browser-check.mjs http://localhost:8157` mot en server för `dist/` för integrationstest i Chromium, inklusive mobil layout, gång, dörranimation, ursprunglig lagring och nätverksanrop. `tools/touchcustom-check.mjs` kontrollerar på samma sätt den egna touchlayouten. `tools/startup-error-check.mjs` kontrollerar laddningsstegen, stoppmeddelandet och felkortet med steg och Försök igen när starten misslyckas.

`node --test tools/seasoncrowntest.mjs` jämför samtliga månader med den frysta public-versionen före #104: exakt samma instansmatriser, färger, objekt och befintliga bounds, med synlighet bara när lövfaktorn är positiv. Se [verifieringen](docs/verification.md#tomma-vinterkronor-104) för World-mätningar.

`CHROME_PATH=… node tools/bridge-ramp-check.mjs http://localhost:8157` mot källservern kontrollerar träbrons sidoytor mot faktisk terrängtriangulering och vatten under bron; `tools/farwalk-check.mjs` går över den åt båda hållen.

Välj minsta tillräckliga kontroller enligt [verifieringspolicyn](docs/verification.md#verifieringspolicy). För arbete med issues, `in-progress`, stängning och `/orkester`, läs [CLAUDE.md](CLAUDE.md) och [orkesterkommandot](.claude/commands/orkester.md). Ärenden för detta projekt skapas här i [kvarteret-lunden](https://github.com/solwation/kvarteret-lunden/issues).

Orkesterarbete samordnas i [#4](https://github.com/solwation/kvarteret-lunden/issues/4). Den första importens historik finns i [originalets #1064](https://github.com/solwation/lunden-3d-apartment/issues/1064).


Finare öppna höjdreferenser för Höje å och ett separat verktyg för att hämta eller återläsa punkterna finns i [importregistret](docs/upstream.md#finare-höjdreferenser-för-höje-å-85). Markdata visar varken uppmätt undervattensbotten eller lägenhetens absoluta golvnivå.

Vägbelysningen kontrolleras med `node --test tools/roadlampstest.mjs`, `node tools/roadlampstest.cjs BASE` och `node tools/roadlamps-check.mjs BASE OUT` (riktig dator-/mobilvisning). Parkbelysningens placering och rendering kontrolleras med `node --test tools/pathlampstest.mjs` och `node tools/pathlampstest.cjs BASE` (PLAYWRIGHT_MODULE, CHROME_PATH och SHOTS kan anges).

Den södra bakgrundsmarken fortsätter nu över GLO-höjdplatån till modellens z460 (#105).
Byggnadsfötter, hage och befintlig beläggning följer samma mark. Höjder och mellanliggande
mark är relativa modellantaganden. Den lokala LM-förfiningen (#106) är levererad;
samtliga tolv södra parkeringskonturer är levererade i #125–#132.
Se [samlad leveransgranskning](docs/verification.md#slutgranskning-av-de-tolv-parkeringsytorna-100)
för källor, civilplan/radkärnor och verifierade begränsningar.

Östcampusets befintliga puts- och listmaterial grupperas efter hela byggnadsbidrag i tre fasta renderingsbatcher på datorn; telefoner behåller den ursprungliga gemensamma batchen (#120). Byggnadernas former och material ändras inte.

Östcampusets mobilgräns gäller hela gruppen, inklusive mark/access och klockinstanser
(#136): 38519 uppmätta trianglar mot en granskad asset-regressionsgräns 40843.
Den bevarar tidigare terrängprecision och ursprunglig absolut marginal; gränsen
är ingen validerad fysisk FPS-budget. Se [verifieringen](docs/verification.md).

Terrängen använder hela befintliga celler i två desktopgrupper (#121); telefonen
behåller sin enda mesh. Höjder, rays och gångstöd är oförändrade. Den uppmätta
exponerade flodvyn kostar ett extra ritanrop; se [verifieringen](docs/verification.md#kompletta-terrängceller-på-dator-121).

Gatulampornas befintliga markglöd tonas nu med scenens dimma (#122), så avlägsna
pooler inte lyser igenom fullt. Närglöd och dag/nattstyrning bevaras; se [verifieringen](docs/verification.md#gatulampornas-markglöd-i-dimma-122).

Mobilen kan konservativt avvisa extra frustumträffar med hela befintliga geometri-
bounds (#123); A/B/C:s enstaka plana entrérutor ritas i ett pass. Tre kontrollerade
mobilvyer behåller pixelparitet med färre anrop, utan nya kvalitets- eller budgetgränser.
Se [verifieringen](docs/verification.md#mobilens-konservativa-frustum-och-plana-glas-123).

Två källbelagda gatufickor vid servicevägen 30633545 har civilplan och sex
geometriskt inpassade rutor vardera (#125), utan påhittad intern körgång.
De ligger utanför gånggränsen; [källor och antaganden](docs/references/parking-125/README.md).

De två husnära fickorna i #126 har åtta respektive tre hela bilrutor. Den grundare
fickan använder ett uttryckligt antaget djup 4,7 m; husfötter och #125:s civilplan
bevaras. Se [rådata och antaganden](docs/references/parking-126/README.md).

Den indragna parkeringsytan i #127 behåller sin exakta L-kontur: sju hela rutor
lämnar en fri servicekorridor. Den smala grannfickan rymmer tre rutor, utan att
tvingas till en antagen kapacitet. [Källor och tolkning](docs/references/parking-127/README.md).

Parkeringen norr om hus 45 (#128) har två rader med hela bilrutor, sex meters
körgång och fria passager för samtliga tre befintliga lokala infartskurvor. Höjdplanet knyts
till LM-referensen och infarten; bankkrön samt hus 41/45:s apron skyddas.
[Källor och antaganden](docs/references/parking-128/README.md).

Den konkava parkeringen vid hus 46 (#129) behåller alla fjorton källhörn. Tre
hela bilrutor får ett gemensamt lokalt plan; den omarkerade kör- och övergångsytan
behåller nivåerna vid huset och den karterade infarten. Antalet är en layoutgissning,
inte en OSM-kapacitet. [Källor och antaganden](docs/references/parking-129/README.md).

Ytorna vid Nattsländegatan och hus 47 (#130) har sex respektive tre hela rutor
med fria karterade körgångar. Höjdplan och layout är uttryckliga antaganden,
inte OSM-kapaciteter. [Rådata och antaganden](docs/references/parking-130/README.md).

Två korta servicevägar har nu sina rätta OSM-identiteter och lägen (#133). De
tidigare stora GC-kurvorna behålls oförändrade som lokala modellanslutningar,
inklusive terrängklippningen. [Källor och tolkning](docs/references/roads-133/README.md).

Den norra serviceinfarten och tre korta grenar (#116) följer nu kompletta
källkoordinater och delade vägnoder. Befintliga hus, hela bilrutor och GC-passager
bevaras. [Primärdata och breddantaganden](docs/references/roads-116/README.md).

Södra tvärvägen och dess smala servicelänk (#117) följer källnoderna. Den smala
vägen behåller 3 m antagen bredd för att lämna hus 45 fritt; råtypen service
skiljs från gångvägar utan att ändra lampornas breddfilter.
[Källor och antaganden](docs/references/roads-117/README.md).

Den sexhörniga parkeringsytan väster om hus 41–43 (#131) behåller sitt indrag
och får tre hela rutor med ett lokalt antaget plan. Faktiska servicekorridorer
och husens skyddade markstöd lämnas fria. [Källor och antaganden](docs/references/parking-131/README.md).

Fyra källbundna inre servicevägar (#134) delar nu rätt noder med den korta
servicevägen vid hus 44. Den separata, 34,83 m långa källanslutningen till det
redan importerade vägnätet är levererad i #138.
[Källor och avgränsning](docs/references/roads-134/README.md).

Den inre serviceslingan är nu källnodsansluten till den befintliga yttre vägen (#138):
I #138 förlängdes 95036048 med 34,83 m till 145221614. #152 bevarar dessa första fyra noder och kompletterar hela den 514,23 m långa serviceringen. Bredd/asfalt är antaganden;
[fryst officiell v6 och attribution](docs/references/parking-130/README.md) återanvänds.

Parkeringen söder om hus 44 (#132) behåller sin exakta konkava åttahörning och får
bara tre hela bilrutor på en lokalt graderad radkärna. Resten är omarkerad kör-/övergångsyta;
alla verkliga servicevägar och den äldre lokala genomfarten lämnas fria.
[Primärkälla och antaganden](docs/references/parking-132/README.md).

Västra servicevägen 145221612 (#148) följer hela den kartlagda 113,32 m-sträckan
mellan tre befintliga väganslutningar. Ytteränden ansluter nu till serviceringen 95036048 (#152);
asfalt och 4,5 m bredd är antaganden. [Källgranskning](docs/upstream.md#västra-servicevägen-145221612-148-2026-10-23).


De befintliga serviceinfarterna 335403605/335403606 vid parkeringsområdet har kontrollerats mot hela kartsträckorna (#149). Bredden 4,5 m är ett antagande; kartans ”paved” för 606 verifierar inte asfalt som material.

Serviceringen 95036048 har också en separat 40,37 m lång gångväg, 199056947, mellan den inre vägen och ringen (#152). Gångvägens bredd 2 m och asfalt är antaganden; den får inga egna gatlampor. Modellens gånggräns utökas inte.

Med `?perf` kan långa bildintervall mätas lokalt och exporteras utan en telemetritjänst; se [diagnostikprotokollet](docs/frame-intervals.md).

## Gemensam orkester

`/orkester` använder den modelloberoende kärnan i
[dirigenten-och-orkestern](https://github.com/solwation/dirigenten-och-orkestern),
versionslåst till **v0.17.1** (`15efb27be2d46d47dc684ac7dd83a42cc43d7ef8`) som Git subtree i `.orchestra/shared`. Vanlig kloning räcker.
Aktuell pin och tidigare importer står i [projektpolicyn](.orchestra/project.md#shared-version-and-maintenance).
Ett uttryckligt `/orkester` startar eller återupptar den här datorns lokala körning
även när andra datorer arbetar i samma köer. Samma lokala körning återanvänds om den
redan finns. Dirigenten väljer startbart ledigt arbete enligt köordning och lokal
kapacitet; andra ägares anspråk och överlämningar behålls.
En ändringsönskan skapar eller uppdaterar motsvarande ärende. När agenten registrerar
eller lägger till ett arbetsärende startas värdens kösession om ingen orkester kör,
även efter avslutad tomgångsvakt; annars återanvänds den aktiva dirigenten.
”Skapa issue” ensam är inte uppskov. Uttryckligt scope, avgränsat uppdrag/pass,
registrera-bara/börja-inte, diskussion, uppskov och stopp går före; ett uttryckligt
avgränsat uppdrag aktiverar inga nya kötimers. Detta sker inom en aktiv agentsession,
inte via en extern daemon. Se
[chattintaget](.orchestra/shared/ORCHESTRA.md#turn-chat-requests-into-work) och
[lokalt intagsläge](.orchestra/project.md#scope-queue-and-ownership).
Vid start eller återupptagning kontrollerar dirigenten nya stabila releaser och
versionstaggar, med högst ett dygns återanvändning av en lyckad kontroll. Nya
stabila uppdateringar importeras automatiskt som lågprioriterat underhåll vid nästa
köval enligt användarens beslut; pågående arbete avbryts inte. Hela ändringen granskas
före import och exakt version/proveniens sparas. Kärnan återupptar oavslutat lokalt
arbete före nya ärenden och behåller befintliga sessions-id:n som giltiga.
Kärnan kräver minsta tillräckliga modellkapacitet och resonemang när val stöds,
korta arbetsuppdrag och motiverad eskalering med bevarat arbete. Samma
resurshushållning gäller när modellvalet är låst; verifieringskraven behålls.
[Projektpolicy](.orchestra/project.md) anger Lundens köer och publiceringskrav samt
projektets hooks per fas (planering till uppföljning);
[Issueflow](.orchestra/shared/ISSUE-WORKFLOW.md) styr gemensamma etiketter och status.
Färdiga, kontrollerade överlämningar använder `integration-ready` med bevarad ägare,
revision och bevis utan aktiv slot. Aktiv integration byter till `in-progress`;
publicering och verifiering krävs fortfarande före stängning.
Andra agentverktyg kan läsa samma filer direkt. Gemensamma förbättringar görs i
kärnans repo och införs här genom en granskad versionsuppdatering.

Träbrons solida jordkanter stoppar gång mot en alltför hög fyllning, medan ramperna
fortsätter vara gångbara i båda riktningar. [Riktad verifiering](docs/verification/248/README.md).

Byggnadernas kantlinjer använder en selektiv beräkningsförbättring från Three.js r187.
Visningen använder fortfarande r170/WebGL; [verifiering och avgränsning](docs/verification/254/README.md).


Fasta blanka ytor i modellerade rum kan nu spegla rummet med en liten, filtrerad
rumsbild (#334). En kubsida tas per bildruta vid behov; sex rum kan återanvändas.
Mobilens lågminnesläge tar bara en rumsbild. `?quality=0` eller `?noprobe` behåller
utseendet utan dessa reflektioner. Färg/finish är modellens befintliga val, inte
verifierad standard för alla bostäder. [Urval, verifiering och begränsningar](docs/verification/334/README.md).

Badrumsspeglarna i besökslägenheterna L1004 och L1201 visar en spegelbild av rummet (#369), och L1007:s
speglar använder samma lösning. Högst en spegel speglar åt gången: den närmaste man tittar på inom 4 m, i
lägenheten och på våningen man står på. När ingen spegel syns ritas ingen extra bild; utomhus aldrig.
Lågminnesläget ritar spegelbilden varannan bildruta. `?nomirror` eller `?quality=0` lämnar speglarna
utan spegelbild. [Verifiering och bilder](docs/verification/369/README.md).
