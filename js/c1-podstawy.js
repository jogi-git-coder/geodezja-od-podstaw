/* Dział 1: Podstawy */
(()=>{const Q=(q,o,a,e)=>({q,o,a,e});const G='<sup>g</sup>',CC='<sup>cc</sup>';
GEO.SEC.push({id:'podstawy',t:'Podstawy',d:'Zawód, kształt Ziemi, układy odniesienia, kąty, azymut, błędy i wyrównanie',long:'Fundament całej reszty. Bez swobody w gradach, azymutach i teorii błędów każda kolejna lekcja będzie trudniejsza. Ten dział wyjaśnia też, do jakiej powierzchni odnosimy pomiary i dlaczego „wysokość” ma w geodezji kilka znaczeń.'});

GEO.lesson({id:'wstep',sec:'podstawy',t:'Czym zajmuje się geodeta',min:25,lv:'podstawowy',
lead:'Geodezja to jednocześnie nauka o kształcie Ziemi i rzemiosło precyzyjnego mierzenia. Ta lekcja pokazuje, z czego składa się zawód, jakie są jego działy i co trzeba umieć, żeby pracować samodzielnie.',
goals:['wymienić działy geodezji i powiedzieć, czym się zajmują','opisać typowe zlecenia geodety i kto je zamawia','wiedzieć, czym różni się geodeta uprawniony od pracownika firmy geodezyjnej','przeliczać podstawowe jednostki: grady, ary, hektary'],
body:`<h3>Dwie twarze geodezji</h3>
<p>Słowo pochodzi z greckiego <i>geodaisia</i> — „dzielenie ziemi”. Pierwsi geodeci w Egipcie odtwarzali granice pól po wylewach Nilu. Do dziś geodezja ma dwie strony:</p>
<ul><li><b>naukową</b> — wyznacza kształt i rozmiary Ziemi, jej pole grawitacyjne i ruchy (płyt tektonicznych, biegunów), definiuje układy współrzędnych, w których działa GPS i każda mapa;</li>
<li><b>techniczną</b> — mierzy teren, budynki, sieci i granice, przenosi projekty na grunt, prowadzi ewidencję nieruchomości i tworzy mapy.</li></ul>
<p>Większość geodetów w Polsce pracuje w tej drugiej części. Ale bez pierwszej nie byłoby układu PL-2000 ani poprawek do pomiarów GNSS.</p>
<h3>Działy geodezji</h3>
<table class="tx"><thead><tr><th>Dział</th><th>Czym się zajmuje</th><th>Przykład pracy</th></tr></thead><tbody>
<tr><td>Geodezja wyższa</td><td>kształt Ziemi, układy odniesienia, grawimetria, geodezja satelitarna</td><td>wyznaczenie modelu quasigeoidy, utrzymanie sieci stacji GNSS</td></tr>
<tr><td>Geodezja szczegółowa (ogólna)</td><td>pomiary sytuacyjne i wysokościowe, osnowy, obliczenia</td><td>pomiar działki do mapy do celów projektowych</td></tr>
<tr><td>Geodezja inżynieryjna</td><td>obsługa budów, tyczenie, pomiary przemieszczeń</td><td>wytyczenie osi mostu, monitoring osiadań budynku</td></tr>
<tr><td>Kataster i gospodarka nieruchomościami</td><td>ewidencja gruntów i budynków, granice, podziały</td><td>podział działki, wznowienie znaków granicznych</td></tr>
<tr><td>Fotogrametria i teledetekcja</td><td>pomiar ze zdjęć i skanowania</td><td>ortofotomapa z nalotu dronem, chmura punktów LiDAR</td></tr>
<tr><td>Kartografia i GIS</td><td>redakcja map, bazy danych przestrzennych</td><td>mapa topograficzna, analiza w systemie GIS</td></tr>
<tr><td>Geodezja rolna</td><td>scalenia i wymiana gruntów, urządzanie terenów rolnych</td><td>projekt scalenia gruntów wsi</td></tr></tbody></table>
<h3>Typowe zlecenia</h3>
<p>Tak wygląda codzienność firmy geodezyjnej. Każde z tych zleceń ma w kursie osobną lekcję lub symulację.</p>
<ul><li><b>Mapa do celów projektowych</b> — dla architekta przed projektem domu. Zamawia inwestor.</li>
<li><b>Wytyczenie budynku</b> — przeniesienie projektu na grunt przed wykopem, wpis do dziennika budowy.</li>
<li><b>Geodezyjna inwentaryzacja powykonawcza</b> — pomiar tego, co zbudowano, potrzebny do zakończenia budowy.</li>
<li><b>Podział nieruchomości</b> — np. wydzielenie działki dla dziecka. Kończy się decyzją wójta.</li>
<li><b>Wznowienie znaków granicznych</b> — „gdzie jest moja granica?”, z udziałem sąsiadów.</li>
<li><b>Inwentaryzacja sieci uzbrojenia terenu</b> — wodociąg, gaz, prąd: przed zasypaniem wykopu.</li>
<li><b>Obsługa budowy</b> — drogi, hali, osiedla: tyczenie, kontrola, obliczenia objętości mas ziemnych.</li></ul>
<h3>Kto jest kim</h3>
<p>Prace geodezyjne może wykonywać każda firma, ale <b>samodzielne funkcje</b> — np. kierowanie pracami i podpisywanie dokumentów przekazywanych do ośrodka dokumentacji — wymagają <b>uprawnień zawodowych</b> nadawanych przez Głównego Geodetę Kraju po praktyce i egzaminie. Dlatego w firmie zwykle pracuje kilku pomiarowych i jeden lub dwóch geodetów uprawnionych. Uprawnienia omawia lekcja <a href="#uprawnienia">Uprawnienia zawodowe</a>.</p>
<p>Po drugiej stronie stoi <b>administracja geodezyjna</b>: starosta (w praktyce wydział geodezji i powiatowy ośrodek dokumentacji, potocznie ODGiK lub PODGiK), marszałek województwa, wojewoda z inspektorem nadzoru i Główny Geodeta Kraju. Każdą pracę zgłasza się w ośrodku, a jej wyniki są tam sprawdzane i przyjmowane do państwowego zasobu.</p>
<div class="box"><h4>Czego wymaga ten zawód</h4><ul><li><b>matematyka</b>: trygonometria, geometria analityczna, macierze, statystyka;</li><li><b>fizyka</b>: optyka, rozchodzenie się fal, grawitacja;</li><li><b>informatyka</b>: programy obliczeniowe, CAD, GIS, bazy danych, formaty plików;</li><li><b>prawo</b>: prawo geodezyjne, gospodarka nieruchomościami, prawo budowlane, kodeks cywilny;</li><li><b>teren</b>: praca w każdą pogodę, obsługa instrumentów, organizacja dnia;</li><li><b>ludzie</b>: rozmowa ze stronami sporu o granicę, z kierownikiem budowy, z urzędnikiem.</li></ul></div>
<h3>Jednostki, których używamy</h3>
<table class="tx"><tbody><tr><td>kąt</td><td>grad (g): pełny kąt = 400<sup>g</sup>; 1<sup>g</sup> = 100<sup>c</sup> = 10 000<sup>cc</sup></td></tr><tr><td>długość</td><td>metr, wyniki zwykle do 0,01 m (1 cm), w osnowach i inżynierii do 0,001 m</td></tr><tr><td>pole</td><td>1 ar = 100 m², 1 hektar = 100 arów = 10 000 m²; w ewidencji pole podaje się w hektarach z 4 miejscami po przecinku (czyli z dokładnością do 1 m²)</td></tr><tr><td>wysokość</td><td>metry nad poziomem odniesienia (w Polsce: układ PL-EVRF2007-NH)</td></tr></tbody></table>
<div class="ex"><b>Przykład.</b> Działka ma 1734 m². W ewidencji: 0,1734 ha. To 17,34 ara — w mowie potocznej „17 arów”.</div>
<h3>Jak zbudowany jest ten kurs</h3>
<p>Sześć działów idzie od teorii do praktyki: <b>podstawy</b> (ten dział), <b>pomiary</b> (instrumenty i metody), <b>obliczenia</b> (osnowy, ciągi, transformacje, pola), <b>mapy i ewidencja</b>, <b>prawo</b> oraz <b>praktyka</b> (inżynieria i to, jak naprawdę wygląda praca). Na końcu każdej lekcji jest quiz, a jej najważniejsze pojęcia trafiają do fiszek.</p>`,
quiz:[Q('Ile wynosi kąt pełny w gradach?',['360<sup>g</sup>','400<sup>g</sup>','200<sup>g</sup>','100<sup>g</sup>'],1,'Kąt pełny to 400 gradów, kąt prosty 100 gradów. Dlatego w geodezji ćwiartki mają „okrągłe” granice: 0, 100, 200, 300.'),
Q('Działka ma 2 512 m². Jak zapisze się jej pole w ewidencji gruntów?',['25,12 ha','2,512 ha','0,2512 ha','0,02512 ha'],2,'1 ha = 10 000 m², więc 2512 m² = 0,2512 ha. W ewidencji pole podaje się w hektarach z czterema miejscami po przecinku.'),
Q('Który dział geodezji zajmuje się wyznaczaniem kształtu Ziemi i układów odniesienia?',['geodezja inżynieryjna','kartografia','geodezja wyższa','kataster'],2,'Geodezja wyższa wyznacza kształt i pole grawitacyjne Ziemi oraz definiuje układy współrzędnych.'),
Q('Kto nadaje uprawnienia zawodowe w dziedzinie geodezji i kartografii?',['starosta','Główny Geodeta Kraju','wojewoda','izba samorządu zawodowego'],1,'Uprawnienia nadaje Główny Geodeta Kraju po postępowaniu kwalifikacyjnym z egzaminem.'),
Q('Ile cc (setnych części centygrada) ma jeden grad?',['100','1000','10 000','3600'],2,'1<sup>g</sup> = 100<sup>c</sup> = 10 000<sup>cc</sup>. Kąty w geodezji podaje się zwykle do 1<sup>cc</sup>, czyli z czterema miejscami po przecinku w gradach.')],
cards:[['Ile metrów kwadratowych ma hektar?','10 000 m² (100 arów).'],['Ile gradów ma kąt prosty?','100<sup>g</sup>.'],['Co oznacza „samodzielna funkcja w dziedzinie geodezji”?','Czynności wymagające uprawnień zawodowych, np. kierowanie pracami geodezyjnymi i podpisywanie dokumentów przekazywanych do zasobu.'],['Kto prowadzi powiatowy zasób geodezyjny i ewidencję gruntów?','Starosta (przy pomocy geodety powiatowego).'],['Wymień trzy typowe zlecenia geodety przy budowie domu.','Mapa do celów projektowych, wytyczenie budynku, geodezyjna inwentaryzacja powykonawcza.']]});

GEO.lesson({id:'ksztalt',sec:'podstawy',t:'Kształt Ziemi i rodzaje wysokości',min:35,lv:'podstawowy',
lead:'Ziemia nie jest kulą ani nawet elipsoidą. Geodeta pracuje z trzema powierzchniami naraz: terenem, geoidą i elipsoidą — i musi wiedzieć, do której odnosi się każda wysokość.',
goals:['odróżnić powierzchnię fizyczną Ziemi, geoidę, quasigeoidę i elipsoidę','przeliczać wysokość elipsoidalną na normalną i odwrotnie','wymienić parametry elipsoidy GRS80','wiedzieć, w jakim układzie wysokości pracuje się w Polsce'],
body:`<h3>Trzy powierzchnie</h3>
<p><b>Powierzchnia fizyczna</b> to teren — z górami, dolinami i dnem morza. Jest zbyt nieregularna, żeby na niej liczyć.</p>
<p><b>Geoida</b> to powierzchnia, na której potencjał siły ciężkości jest stały — taka, jaką przyjęłaby woda w oceanach, gdyby przedłużyć ją pod lądami i uspokoić. Pion (kierunek siły ciężkości, czyli tego, co pokazuje libella i pion sznurkowy) jest do niej zawsze prostopadły. Geoida jest gładka, ale pofalowana, bo masy we wnętrzu Ziemi są rozłożone nierównomiernie.</p>
<p><b>Elipsoida obrotowa</b> to matematyczne przybliżenie geoidy: elipsa obrócona wokół krótszej osi. Na niej liczy się współrzędne geograficzne i odwzorowania kartograficzne. Dziś standardem jest <b>GRS80</b>:</p>
<div class="f">a = 6 378 137 m &nbsp;·&nbsp; f = 1 : 298,257222101 &nbsp;·&nbsp; b = a(1 − f) ≈ 6 356 752,314 m</div>
<p>Półoś biegunowa jest krótsza o ok. 21,4 km. Geoida odstaje od dobrze dopasowanej elipsoidy najwyżej o ok. 100 m na świecie, a w Polsce leży nad elipsoidą GRS80 o ok. 28–44 m.</p>
<div data-widget="ksztalt"></div>
<h3>Rodzaje wysokości</h3>
<table class="tx"><thead><tr><th>Wysokość</th><th>Liczona od</th><th>Skąd się ją bierze</th></tr></thead><tbody>
<tr><td><b>elipsoidalna h</b></td><td>elipsoidy, wzdłuż normalnej do elipsoidy</td><td>bezpośrednio z GNSS; nie ma sensu fizycznego (woda może płynąć „pod górę”)</td></tr>
<tr><td><b>ortometryczna H</b></td><td>geoidy, wzdłuż linii pionu</td><td>niwelacja + pomiary grawimetryczne + założenie o gęstości skorupy</td></tr>
<tr><td><b>normalna H<sub>N</sub></b></td><td>quasigeoidy</td><td>niwelacja + grawimetria, bez hipotez o gęstości — <b>to wysokości używane w Polsce</b></td></tr></tbody></table>
<p>Quasigeoida jest bliska geoidzie (na nizinach różnice to milimetry, w górach do kilku centymetrów), ale da się ją wyznaczyć ściśle. Zależność, którą trzeba znać na pamięć:</p>
<div class="f">h = H<sub>N</sub> + ζ &nbsp;&nbsp;⇒&nbsp;&nbsp; H<sub>N</sub> = h − ζ</div>
<p>gdzie ζ to anomalia wysokości (odstęp quasigeoidy od elipsoidy). W praktyce często nazywa się ją po prostu „odstępem geoidy N”. Odbiornik GNSS liczy H<sub>N</sub> automatycznie, jeśli ma wgrany model quasigeoidy — w Polsce model publikowany przez GUGiK (PL-geoid2021). Rozporządzenie o systemie odniesień mówi tylko o „obowiązującej quasi-geoidzie”, której model GUGiK publikuje w swoim BIP (§ 23), więc numer modelu sprawdzaj tam, a nie w Dzienniku Ustaw <span class="chk">aktualny model — BIP GUGiK</span>.</p>
<div class="ex"><b>Przykład.</b> Odbiornik pokazuje h = 152,40 m, model daje ζ = 32,10 m. Wysokość normalna: H = 152,40 − 32,10 = 120,30 m.</div>
<h3>Układ wysokości w Polsce</h3>
<p>Wysokości odnosi się do poziomu morza wyznaczonego przez mareograf — punkt, w którym przez lata mierzono średni poziom wody. Obowiązującym układem jest <b>PL-EVRF2007-NH</b> (europejski układ wysokościowy, poziom odniesienia: mareograf w Amsterdamie, wysokości normalne). Wcześniej używano <b>PL-KRON86-NH</b> (mareograf w Kronsztadzie nad Bałtykiem). Różnica między nimi to kilkanaście centymetrów i zmienia się na obszarze kraju — dlatego na starych mapach i w starych operatach zawsze sprawdza się, w jakim układzie są wysokości.</p>
<div class="warnbox"><b>Pułapka.</b> Mieszanie wysokości z dwóch układów daje błąd kilkunastu centymetrów — dużo za dużo dla kanalizacji grawitacyjnej, w której spadek to kilka promili. Przed obliczeniami zawsze ustal, w jakim układzie są reper i projekt.</div>
<h3>Pion, normalna i odchylenie pionu</h3>
<p>Instrument poziomowany libellą ustawia się według <b>pionu</b>, a obliczenia na elipsoidzie prowadzi się wzdłuż <b>normalnej</b>. Kąt między nimi to <b>odchylenie pionu</b> — w Polsce zwykle kilka sekund kątowych. W codziennych pracach się je pomija, ale w precyzyjnych sieciach i przy długich celowych trzeba je uwzględnić.</p>
<div class="box"><h4>W praktyce</h4><p>Gdy pomiar GNSS „nie zgadza się” z reperem o 30 metrów, prawie zawsze ktoś porównał wysokość elipsoidalną z normalną. Gdy nie zgadza się o 15–20 cm — sprawdź, czy reper nie jest w starym układzie Kronsztadt.</p></div>`,
quiz:[Q('Do której powierzchni jest prostopadły pion (kierunek siły ciężkości)?',['do elipsoidy GRS80','do geoidy','do powierzchni terenu','do płaszczyzny odwzorowania'],1,'Geoida jest powierzchnią ekwipotencjalną, więc linia pionu przecina ją pod kątem prostym.'),
Q('Odbiornik GNSS bez modelu quasigeoidy wyznacza wysokość:',['normalną','ortometryczną','elipsoidalną','dynamiczną'],2,'GNSS pracuje w układzie geocentrycznym związanym z elipsoidą; wysokość normalną uzyskuje się dopiero po odjęciu odstępu quasigeoidy.'),
Q('h = 210,55 m, ζ = 35,20 m. Ile wynosi wysokość normalna?',['245,75 m','175,35 m','210,55 m','35,20 m'],1,'H = h − ζ = 210,55 − 35,20 = 175,35 m.'),
Q('Jaki układ wysokości obowiązuje obecnie w Polsce?',['PL-KRON86-NH','PL-EVRF2007-NH','PL-ETRF2000','PL-2000'],1,'PL-EVRF2007-NH — wysokości normalne odniesione do mareografu w Amsterdamie. PL-ETRF2000 i PL-2000 to układy współrzędnych poziomych.'),
Q('Dlaczego w Polsce używa się wysokości normalnych, a nie ortometrycznych?',['bo są zawsze większe','bo da się je wyznaczyć bez założeń o gęstości wnętrza Ziemi','bo nie wymagają niwelacji','bo GNSS mierzy je bezpośrednio'],1,'Wysokość ortometryczna wymaga hipotezy o rozkładzie gęstości mas pod terenem. Wysokość normalna — nie; odnosi się do quasigeoidy wyznaczalnej ściśle.')],
cards:[['Parametry elipsoidy GRS80','a = 6 378 137 m, f = 1 : 298,257222101.'],['Związek między wysokością elipsoidalną a normalną','h = H<sub>N</sub> + ζ, gdzie ζ — odstęp (anomalia wysokości) quasigeoidy.'],['Czym jest geoida?','Powierzchnia stałego potencjału siły ciężkości, zbliżona do średniego poziomu mórz przedłużonego pod lądami.'],['Co to jest odchylenie pionu?','Kąt między linią pionu (prostopadłą do geoidy) a normalną do elipsoidy.'],['PL-EVRF2007-NH — co oznacza?','Polski układ wysokości normalnych (NH) oparty na europejskim układzie EVRF2007, z poziomem odniesienia w Amsterdamie.']]});

GEO.lesson({id:'geowyzsza',sec:'podstawy',t:'Elipsoida, współrzędne i układy odniesienia',min:40,lv:'średni',
lead:'Współrzędne nie istnieją same — zawsze są w jakimś układzie odniesienia. Ta lekcja wyjaśnia, czym jest ITRF i ETRF, czym różnią się współrzędne geocentryczne od geodezyjnych i dlaczego płyta tektoniczna pod Polską ma znaczenie dla geodety.',
goals:['przeliczać współrzędne geodezyjne B, L, h na geocentryczne X, Y, Z','odróżnić szerokość geodezyjną od geocentrycznej','wyjaśnić różnicę między układem odniesienia a układem współrzędnych','wymienić elementy państwowego systemu odniesień przestrzennych'],
body:`<h3>Układ odniesienia a układ współrzędnych</h3>
<p><b>Układ odniesienia</b> (ang. <i>reference frame</i>) to fizyczna realizacja: zbiór punktów na Ziemi z wyznaczonymi współrzędnymi, prędkościami i epoką. <b>Układ współrzędnych</b> to sposób zapisu położenia w tym układzie: kartezjańskie X, Y, Z, geodezyjne B, L, h albo płaskie x, y po odwzorowaniu.</p>
<h3>Współrzędne geocentryczne XYZ</h3>
<p>Początek w środku mas Ziemi, oś Z wzdłuż osi obrotu, oś X w płaszczyźnie równika i południka zerowego, oś Y prostopadle (na wschód). W tym układzie liczy GNSS — satelity krążą wokół środka mas.</p>
<h3>Współrzędne geodezyjne B, L, h</h3>
<p><b>Szerokość geodezyjna B</b> to kąt między <b>normalną do elipsoidy</b> a płaszczyzną równika. <b>Długość L</b> — kąt między płaszczyzną południka zerowego a południka punktu. <b>Wysokość h</b> — odległość od elipsoidy wzdłuż normalnej. Normalna nie przechodzi przez środek elipsoidy (poza równikiem i biegunami), dlatego szerokość geodezyjna różni się od <b>geocentrycznej</b> ψ — w Polsce o ok. 11 minut kątowych.</p>
<p>Przejście B, L, h → X, Y, Z jest bezpośrednie. N to promień krzywizny w pierwszym wertykale (odcinek normalnej od punktu do osi Z):</p>
<div class="f">N = a / √(1 − e²·sin²B), &nbsp;&nbsp; e² = 2f − f²</div>
<p>Przejście odwrotne wymaga iteracji (albo wzorów przybliżonych), bo B występuje po obu stronach równań.</p>
<div data-widget="xyz"></div>
<h3>ITRF, ETRF i płyty tektoniczne</h3>
<p>Globalny układ <b>ITRS</b> realizują kolejne rozwiązania <b>ITRF</b> (np. ITRF2014, ITRF2020), liczone z obserwacji GNSS, VLBI, SLR i DORIS. W ITRF punkty w Polsce przesuwają się o ok. 2,5 cm na rok na północny wschód — razem z całą płytą eurazjatycką. Dla mapy i ewidencji to niewygodne: współrzędne działki zmieniałyby się co roku.</p>
<p>Dlatego Europa używa <b>ETRS89</b> — układu „przyklejonego” do stabilnej części płyty eurazjatyckiej. W Polsce realizacją jest <b>PL-ETRF2000</b> (realizacja ETRF2000 na epokę 2011.0), utrzymywana przez stacje referencyjne sieci ASG-EUPOS i punkty osnowy podstawowej.</p>
<h3>Państwowy system odniesień przestrzennych</h3>
<p>Rozporządzenie Rady Ministrów w sprawie państwowego systemu odniesień przestrzennych (z 15 października 2012 r.; tekst jednolity Dz.U. 2024 poz. 342, zmieniony w 2025 r. — Dz.U. 2025 poz. 106) określa m.in.:</p>
<ul><li>geodezyjne układy odniesienia <b>PL-ETRF2000</b> i PL-ETRF89 — realizacje ETRS89 z elipsoidą GRS80; PL-ETRF2000 przenosi na obszar Polski sieć ASG-EUPOS;</li>
<li>układy współrzędnych płaskich (§ 15 po zmianie z 2025 r.): <b>PL-2000</b> — mapy w skalach większych od 1:10 000, m.in. ewidencyjna i zasadnicza; <b>PL-LAEA</b> — analizy i sprawozdawczość ogólnoeuropejska; w pozostałych pracach <b>PL-1992</b> albo <b>PL-UTM</b>; PL-LCC dopuszcza się dla map w skali 1:500 000 i mniejszych;</li>
<li>układy wysokościowe: <b>PL-EVRF2007-NH</b> i dawny PL-KRON86-NH, który wolno było stosować najdłużej do 31 grudnia 2023 r. (§ 24);</li>
<li>układy współrzędnych geocentrycznych XYZ i geodezyjnych GRS80h, GRS80H.</li></ul>
<h3>Stare układy, które wciąż spotkasz</h3>
<table class="tx"><thead><tr><th>Układ</th><th>Elipsoida</th><th>Gdzie się pojawia</th></tr></thead><tbody>
<tr><td>„1965”</td><td>Krasowskiego</td><td>stare mapy zasadnicze i ewidencyjne, operaty z lat 1970–2000; pięć stref</td></tr>
<tr><td>„1942”</td><td>Krasowskiego</td><td>dawne mapy topograficzne (pasy 3° i 6°)</td></tr>
<tr><td>lokalne układy miejskie</td><td>różne</td><td>w niektórych miastach do niedawna</td></tr></tbody></table>
<p>Przeliczenia ze starych układów do PL-2000 robi się transformacjami (lekcja <a href="#transformacje">Transformacje</a>) — nie da się tego zrobić samym wzorem odwzorowania, bo stare układy miały własne zniekształcenia sieci.</p>
<div class="warnbox"><b>Pułapka.</b> „Współrzędne WGS84” z telefonu i „współrzędne ETRF2000” różnią się dziś w Polsce o kilkadziesiąt centymetrów (dryft płyty od 1989 r.). Do nawigacji to bez znaczenia, do granicy działki — ogromny błąd.</div>`,
quiz:[Q('Szerokość geodezyjna B to kąt między płaszczyzną równika a:',['promieniem poprowadzonym ze środka Ziemi','normalną do elipsoidy w danym punkcie','linią pionu','osią obrotu Ziemi'],1,'Kąt z promieniem ze środka to szerokość geocentryczna ψ, z linią pionu — szerokość astronomiczna.'),
Q('Dlaczego w Europie używa się ETRS89 zamiast bezpośrednio ITRF?',['bo ITRF nie obejmuje Europy','bo w ETRS89 współrzędne punktów na stabilnej części Eurazji praktycznie się nie zmieniają w czasie','bo ETRS89 jest dokładniejszy','bo ITRF używa innej elipsoidy'],1,'ETRS89 porusza się razem z płytą eurazjatycką, więc współrzędne punktów w Polsce są w nim stałe (poza lokalnymi ruchami).'),
Q('Który układ współrzędnych płaskich stosuje się w Polsce do map wielkoskalowych i ewidencji gruntów?',['PL-1992','PL-UTM','PL-2000','PL-LAEA'],2,'PL-2000 — cztery strefy o szerokości 3°, małe zniekształcenia. PL-1992 jest jednostrefowy i służy do map w mniejszych skalach.'),
Q('Ile wynosi w Polsce różnica między szerokością geodezyjną a geocentryczną?',['ok. 11 sekund','ok. 11 minut','ok. 1 stopnia','zero'],1,'Około 11′. Największa różnica (ok. 11,5′) występuje na szerokości 45°.'),
Q('Na jakiej elipsoidzie opiera się PL-ETRF2000?',['Krasowskiego','Bessela','GRS80','Hayforda'],2,'GRS80. Krasowskiego używały stare układy 1942 i 1965.')],
cards:[['Czym różni się układ odniesienia od układu współrzędnych?','Układ odniesienia to fizyczna realizacja (punkty z wyznaczonymi współrzędnymi i epoką), układ współrzędnych — sposób zapisu położenia (XYZ, BLH, xy).'],['Wzór na N — promień krzywizny w I wertykale','N = a / √(1 − e² sin² B).'],['X, Y, Z z B, L, h','X = (N + h) cos B cos L; Y = (N + h) cos B sin L; Z = (N(1 − e²) + h) sin B.'],['Jak szybko przesuwa się Polska w ITRF?','Ok. 2,5 cm/rok na północny wschód (ruch płyty eurazjatyckiej).'],['PL-ETRF2000 — epoka realizacji','2011.0.']]});

GEO.lesson({id:'katy',sec:'podstawy',t:'Miary kątowe: grady, stopnie, radiany',min:25,lv:'podstawowy',
lead:'Polska geodezja liczy kąty w gradach. To nie kaprys: system dziesiętny upraszcza rachunki i zmniejsza ryzyko pomyłki. Trzeba też wyczuć, ile znaczy mały kąt na dużej odległości.',
goals:['przeliczać grady, stopnie, minuty i sekundy oraz radiany','zapisywać kąty w gradach z dokładnością do 1<sup>cc</sup>','szacować przesunięcie poprzeczne wywołane małym błędem kąta'],
body:`<h3>Trzy systemy</h3>
<p>Kąt pełny to <b>400<sup>g</sup></b> (gradów), <b>360°</b> albo <b>2π rad</b>. Kąt prosty: 100<sup>g</sup> = 90° = π/2.</p>
<table class="tx"><tbody><tr><td>grad</td><td>1<sup>g</sup> = 100<sup>c</sup> (centygradów) = 10 000<sup>cc</sup> (centycentygradów)</td></tr><tr><td>stopień</td><td>1° = 60′ = 3600″</td></tr><tr><td>przeliczniki</td><td>1<sup>g</sup> = 0,9°; 1° = 1,1111<sup>g</sup>; 1<sup>cc</sup> ≈ 0,324″; 1″ ≈ 3,09<sup>cc</sup></td></tr></tbody></table>
<p>Kąt w gradach zapisuje się jako liczbę dziesiętną: <b>137,4512<sup>g</sup></b> to 137<sup>g</sup> 45<sup>c</sup> 12<sup>cc</sup>. Cztery miejsca po przecinku = dokładność 1<sup>cc</sup>. W stopniach to samo wymagałoby przeliczania minut i sekund.</p>
<div class="f">α<sub>g</sub> = α<sub>°</sub> · 400/360 &nbsp;&nbsp; α<sub>rad</sub> = α<sub>g</sub> · π/200</div>
<div data-widget="katy"></div>
<h3>Ro — zamiana kąta na radiany</h3>
<p>W wielu wzorach kąt musi być w radianach. Liczba, przez którą się dzieli, to <b>ρ</b>:</p>
<div class="f">ρ<sup>g</sup> = 200/π ≈ 63,6620<sup>g</sup> &nbsp;·&nbsp; ρ<sup>cc</sup> = 2 000 000/π ≈ 636 620<sup>cc</sup> &nbsp;·&nbsp; ρ″ ≈ 206 265″</div>
<h3>Mały kąt, duży skutek</h3>
<p>Dla małych kątów sin α ≈ α (w radianach), więc przesunięcie punktu w bok na odległości D wynosi:</p>
<div class="f">q = D · α<sup>cc</sup> / ρ<sup>cc</sup></div>
<div class="ex"><b>Przykład.</b> Błąd kierunku 10<sup>cc</sup> na odległości 200 m: q = 200 · 10 / 636 620 = 0,0031 m ≈ 3 mm. Ten sam błąd na 2 km to już 3 cm.</div>
<p>Dobrze zapamiętać: <b>1<sup>cc</sup> na 100 m ≈ 0,16 mm</b>, a <b>1<sup>c</sup> (100<sup>cc</sup>) na 100 m ≈ 1,6 cm</b>. Dokładność tachimetru opisuje się właśnie w cc (np. 1″ ≈ 3<sup>cc</sup>, 5″ ≈ 15<sup>cc</sup>).</p>
<div class="warnbox"><b>Pułapka.</b> Kalkulator ustawiony na stopnie (DEG), gdy liczysz w gradach (GRAD), daje wyniki wyglądające sensownie, ale błędne. Zawsze sprawdź: sin(100) powinien dać 1.</div>
<h3>Kierunek a kąt</h3>
<p>Tachimetr nie mierzy kąta, tylko <b>kierunek</b> — odczyt koła poziomego przy celowaniu na punkt. Kąt to różnica dwóch kierunków: α = K<sub>prawy</sub> − K<sub>lewy</sub>; jeśli wynik ujemny, dodaje się 400<sup>g</sup>.</p>
<div class="ex"><b>Przykład.</b> Kierunek na lewy punkt 352,1840<sup>g</sup>, na prawy 47,9915<sup>g</sup>. Kąt = 47,9915 − 352,1840 + 400 = 95,8075<sup>g</sup>.</div>`,
quiz:[Q('Ile stopni to 50<sup>g</sup>?',['50°','45°','55,56°','90°'],1,'1<sup>g</sup> = 0,9°, więc 50<sup>g</sup> = 45°.'),
Q('Jak zapisać w gradach kąt 123<sup>g</sup> 4<sup>c</sup> 5<sup>cc</sup>?',['123,45<sup>g</sup>','123,0405<sup>g</sup>','123,4050<sup>g</sup>','123,0045<sup>g</sup>'],1,'Centygrady to dwie pierwsze cyfry po przecinku (04), centycentygrady — kolejne dwie (05).'),
Q('Błąd kierunku 20<sup>cc</sup> na odległości 500 m przesuwa punkt w bok o około:',['1,6 mm','16 mm','16 cm','1,6 m'],1,'q = 500 · 20 / 636 620 ≈ 0,0157 m ≈ 16 mm.'),
Q('Kierunek na lewy punkt: 310,0000<sup>g</sup>, na prawy: 20,0000<sup>g</sup>. Kąt między nimi wynosi:',['290<sup>g</sup>','110<sup>g</sup>','−290<sup>g</sup>','330<sup>g</sup>'],1,'20 − 310 = −290; dodajemy 400 → 110<sup>g</sup>.'),
Q('Ile wynosi ρ<sup>cc</sup>?',['206 265','63,6620','636 620','57,2958'],2,'ρ<sup>cc</sup> = 2 000 000/π ≈ 636 620. 206 265 to ρ w sekundach, 57,2958 — w stopniach.')],
cards:[['1<sup>cc</sup> w sekundach kątowych','≈ 0,324″.'],['ρ w gradach, cc i sekundach','ρ<sup>g</sup> ≈ 63,6620; ρ<sup>cc</sup> ≈ 636 620; ρ″ ≈ 206 265.'],['Przesunięcie poprzeczne od małego błędu kąta','q = D · α<sup>cc</sup> / ρ<sup>cc</sup>.'],['1<sup>cc</sup> na 100 m to ile?','≈ 0,16 mm.'],['Jak liczy się kąt z dwóch kierunków?','α = K<sub>P</sub> − K<sub>L</sub>, gdy wynik ujemny dodaje się 400<sup>g</sup>.']]});

GEO.lesson({id:'azymut',sec:'podstawy',t:'Azymut, zadanie wprost i zadanie odwrotne',min:40,lv:'podstawowy',
lead:'Dwa zadania, z których składa się prawie każde obliczenie geodezyjne: ze współrzędnych dwóch punktów policzyć azymut i odległość (odwrotne) oraz z punktu, azymutu i odległości policzyć nowy punkt (wprost).',
goals:['posługiwać się geodezyjnym układem współrzędnych (oś X na północ)','policzyć azymut ze współrzędnych z uwzględnieniem ćwiartki','rozwiązać zadanie wprost i odwrotne','przenieść azymut przez kąt pomierzony na stanowisku'],
body:`<h3>Układ geodezyjny jest „obrócony”</h3>
<p>W geodezji <b>oś X wskazuje północ, a oś Y — wschód</b>. Kąty liczy się <b>zgodnie z ruchem wskazówek zegara</b> od osi X. To odwrotnie niż w matematyce szkolnej, ale dzięki temu azymut z mapy zgadza się z kompasem, a wzory trygonometryczne zachowują postać (wystarczy zamienić rolami x i y).</p>
<h3>Azymut</h3>
<p><b>Azymut A<sub>AB</sub></b> to kąt poziomy od kierunku północy (osi X) do kierunku A→B, mierzony w prawo, od 0 do 400<sup>g</sup>. Azymut odwrotny różni się o 200<sup>g</sup>: A<sub>BA</sub> = A<sub>AB</sub> ± 200<sup>g</sup>.</p>
<p>Ściśle biorąc, w układzie płaskim jest to <b>azymut topograficzny</b> (kąt kierunkowy) — liczony od osi X układu, a nie od południka. Różnica to zbieżność południków, która w PL-2000 sięga do ok. 1,3°. Na potrzeby obliczeń współrzędnych zawsze używa się kąta od osi X.</p>
<h3>Zadanie odwrotne</h3>
<div class="f">ΔX = X<sub>B</sub> − X<sub>A</sub>, &nbsp; ΔY = Y<sub>B</sub> − Y<sub>A</sub>, &nbsp; d = √(ΔX² + ΔY²)</div>
<p>Najpierw liczy się <b>czwartak</b> φ = arctg|ΔY/ΔX|, czyli kąt ostry, a potem po znakach przyrostów ustala ćwiartkę:</p>
<table class="tx"><thead><tr><th>Ćwiartka</th><th>ΔX</th><th>ΔY</th><th>Azymut</th></tr></thead><tbody><tr><td>I (NE)</td><td>+</td><td>+</td><td>A = φ</td></tr><tr><td>II (SE)</td><td>−</td><td>+</td><td>A = 200<sup>g</sup> − φ</td></tr><tr><td>III (SW)</td><td>−</td><td>−</td><td>A = 200<sup>g</sup> + φ</td></tr><tr><td>IV (NW)</td><td>+</td><td>−</td><td>A = 400<sup>g</sup> − φ</td></tr></tbody></table>
<p>W programach używa się funkcji <code>atan2(ΔY, ΔX)</code>, która sama rozpoznaje ćwiartkę (wynik ujemny zwiększa się o 400<sup>g</sup>). Kontrola: d = ΔX/cos A = ΔY/sin A.</p>
<div data-widget="azymut"></div>
<h3>Zadanie wprost</h3>
<div class="f">X<sub>B</sub> = X<sub>A</sub> + d·cos A<sub>AB</sub>, &nbsp;&nbsp; Y<sub>B</sub> = Y<sub>A</sub> + d·sin A<sub>AB</sub></div>
<div class="ex"><b>Przykład.</b> A = (1000,00; 2000,00), A<sub>AB</sub> = 150<sup>g</sup>, d = 100,00 m. cos 150<sup>g</sup> = −0,7071, sin 150<sup>g</sup> = 0,7071. B = (929,29; 2070,71). Ćwiartka II — punkt na południowy wschód, zgodnie ze znakami.</div>
<h3>Przenoszenie azymutu</h3>
<p>Na stanowisku B mierzymy kąt między kierunkiem wstecz (na A) a kierunkiem w przód (na C). Jeśli to <b>kąt lewy</b> β (leżący po lewej stronie w kierunku obliczeń, mierzony od kierunku wstecz zgodnie ze wskazówkami zegara):</p>
<div class="f">A<sub>BC</sub> = A<sub>AB</sub> + β − 200<sup>g</sup></div>
<p>a dla kąta prawego: A<sub>BC</sub> = A<sub>AB</sub> − β + 200<sup>g</sup>. Wynik sprowadza się do przedziału 0–400<sup>g</sup>. Ten wzór jest sercem obliczenia ciągu poligonowego.</p>
<div class="ex"><b>Przykład.</b> A<sub>AB</sub> = 62,3410<sup>g</sup>, kąt lewy w B: β = 245,1150<sup>g</sup>. A<sub>BC</sub> = 62,3410 + 245,1150 − 200 = 107,4560<sup>g</sup>.</div>
<h3>Kąt z azymutów</h3>
<p>Kąt w punkcie A między kierunkami na B i C: α = A<sub>AC</sub> − A<sub>AB</sub> (+400<sup>g</sup>, gdy ujemny). Tak liczy się kąty do tyczenia (lekcja <a href="#tachimetria">Tachimetria</a>).</p>`,
quiz:[Q('ΔX = −30 m, ΔY = +40 m. W której ćwiartce leży kierunek i ile wynosi azymut (czwartak φ ≈ 59,03<sup>g</sup>)?',['I, A ≈ 59,03<sup>g</sup>','II, A ≈ 140,97<sup>g</sup>','III, A ≈ 259,03<sup>g</sup>','IV, A ≈ 340,97<sup>g</sup>'],1,'ΔX ujemne, ΔY dodatnie → ćwiartka II (południowy wschód), A = 200 − φ = 140,97<sup>g</sup>.'),
Q('Azymut A<sub>AB</sub> = 310,1234<sup>g</sup>. Ile wynosi azymut A<sub>BA</sub>?',['110,1234<sup>g</sup>','89,8766<sup>g</sup>','510,1234<sup>g</sup>','290,1234<sup>g</sup>'],0,'Azymut odwrotny różni się o 200<sup>g</sup>: 310,1234 − 200 = 110,1234<sup>g</sup>.'),
Q('W geodezyjnym układzie współrzędnych oś X skierowana jest:',['na wschód','na północ','pionowo w górę','na zachód'],1,'X — północ, Y — wschód; kąty rosną zgodnie z ruchem wskazówek zegara.'),
Q('A<sub>AB</sub> = 80<sup>g</sup>, kąt lewy w B wynosi 150<sup>g</sup>. Ile wynosi A<sub>BC</sub>?',['30<sup>g</sup>','230<sup>g</sup>','130<sup>g</sup>','10<sup>g</sup>'],0,'A<sub>BC</sub> = 80 + 150 − 200 = 30<sup>g</sup>.'),
Q('Z punktu (500; 500) odkładamy azymut 300<sup>g</sup> i odległość 20 m. Jakie są współrzędne nowego punktu?',['(520; 500)','(500; 520)','(500; 480)','(480; 500)'],2,'300<sup>g</sup> to kierunek na zachód: cos = 0, sin = −1, więc Y maleje o 20 m.')],
cards:[['Wzór na azymut w ćwiartce III','A = 200<sup>g</sup> + φ, gdzie φ = arctg|ΔY/ΔX|.'],['Zadanie wprost','X<sub>B</sub> = X<sub>A</sub> + d cos A, Y<sub>B</sub> = Y<sub>A</sub> + d sin A.'],['Przeniesienie azymutu przez kąt lewy','A<sub>n</sub> = A<sub>n−1</sub> + β<sub>L</sub> − 200<sup>g</sup>.'],['Przeniesienie azymutu przez kąt prawy','A<sub>n</sub> = A<sub>n−1</sub> − β<sub>P</sub> + 200<sup>g</sup>.'],['Czym jest czwartak?','Kąt ostry φ = arctg|ΔY/ΔX| między kierunkiem a osią X, z którego wylicza się azymut zależnie od ćwiartki.']]});

GEO.lesson({id:'bledy',sec:'podstawy',t:'Błędy pomiarów i ich przenoszenie',min:45,lv:'średni',
lead:'Każdy pomiar jest obarczony błędem. Geodeta nie pyta „czy wynik jest dokładny?”, tylko „jak dokładny jest i skąd to wiem?”. Ta lekcja daje narzędzia, żeby na to odpowiedzieć liczbą.',
goals:['rozróżnić pomyłki, błędy systematyczne i przypadkowe','obliczyć średnią, błąd średni pojedynczego pomiaru i średniej','zastosować prawo przenoszenia błędów do prostych wzorów','obliczyć średnią ważoną i dobrać wagi'],
body:`<h3>Trzy rodzaje błędów</h3>
<table class="tx"><thead><tr><th>Rodzaj</th><th>Cechy</th><th>Jak się bronić</th></tr></thead><tbody>
<tr><td><b>pomyłki (błędy grube)</b></td><td>duże, przypadkowe zdarzenia: zła cyfra, inny punkt, źle ustawiona wysokość lustra</td><td>pomiary kontrolne, nadliczbowe obserwacje, sprawdzanie sum</td></tr>
<tr><td><b>systematyczne</b></td><td>stały znak i wielkość albo zależność od warunków: źle skalibrowana taśma, nachylona oś celowa, nieuwzględniona temperatura</td><td>kalibracja, metody pomiaru znoszące błąd (dwa położenia lunety, niwelacja ze środka), poprawki</td></tr>
<tr><td><b>przypadkowe</b></td><td>małe, o różnych znakach, nieprzewidywalne pojedynczo, ale z prawidłowościami statystycznymi</td><td>powtarzanie pomiarów i uśrednianie, wyrównanie</td></tr></tbody></table>
<p>Błędy przypadkowe mają w przybliżeniu <b>rozkład normalny</b>: małe są częstsze od dużych, dodatnie i ujemne równie prawdopodobne. Ok. 68% błędów mieści się w ±m, ok. 95% w ±2m, ok. 99,7% w ±3m. Dlatego za <b>błąd graniczny</b> przyjmuje się zwykle 2m–3m.</p>
<h3>Średnia i błąd średni</h3>
<p>Mamy n pomiarów tej samej wielkości l<sub>1</sub>…l<sub>n</sub>. Najlepsze oszacowanie to średnia x̄ = Σl/n. Poprawki v<sub>i</sub> = x̄ − l<sub>i</sub> sumują się do zera (to kontrola rachunku).</p>
<div class="f">m = ±√( [vv] / (n − 1) ) &nbsp;&nbsp;&nbsp; m<sub>x̄</sub> = m / √n</div>
<p>[vv] to suma kwadratów poprawek (notacja Gaussa). Dzielimy przez n − 1, bo jedną obserwację „zużyliśmy” na wyznaczenie średniej. Błąd średni średniej maleje z pierwiastkiem z liczby pomiarów: <b>4 razy więcej pomiarów to tylko 2 razy mniejszy błąd</b>.</p>
<div data-widget="bledy"></div>
<div class="warnbox"><b>Najważniejsza lekcja z symulatora.</b> Powtarzanie pomiarów zmniejsza błąd przypadkowy, ale <b>nie zmienia błędu systematycznego</b>. Co gorsza, błąd średni obliczony z rozrzutu wyników go nie pokazuje — wyniki mogą być bardzo zgodne i jednocześnie wszystkie przesunięte. Zgodność to <b>precyzja</b>, bliskość prawdy to <b>dokładność</b>.</div>
<h3>Prawo przenoszenia błędów</h3>
<p>Jeśli wynik F jest funkcją niezależnych pomiarów x<sub>1</sub>…x<sub>n</sub> o błędach m<sub>1</sub>…m<sub>n</sub>, to:</p>
<div class="f">m<sub>F</sub>² = (∂F/∂x<sub>1</sub>)²·m<sub>1</sub>² + (∂F/∂x<sub>2</sub>)²·m<sub>2</sub>² + …</div>
<p>Najważniejsze przypadki szczególne:</p>
<ul><li><b>suma lub różnica</b> F = x ± y: m<sub>F</sub> = √(m<sub>x</sub>² + m<sub>y</sub>²);</li>
<li><b>suma n jednakowo dokładnych</b> (np. n odcinków taśmą): m<sub>F</sub> = m·√n;</li>
<li><b>iloczyn przez stałą</b> F = k·x: m<sub>F</sub> = k·m<sub>x</sub>.</li></ul>
<div class="ex"><b>Przykład 1 — pole prostokąta.</b> a = 40,00 m ± 0,02 m, b = 25,00 m ± 0,02 m. P = a·b = 1000 m². ∂P/∂a = b, ∂P/∂b = a, więc m<sub>P</sub> = √(25²·0,02² + 40²·0,02²) = √(0,25 + 0,64) ≈ 0,94 m².</div>
<div class="ex"><b>Przykład 2 — punkt z pomiaru biegunowego.</b> d = 150 m, m<sub>d</sub> = 5 mm, m<sub>A</sub> = 10<sup>cc</sup>. Błąd wzdłuż celowej 5 mm, w poprzek d·m<sub>A</sub>/ρ = 150·10/636 620 = 2,4 mm. Błąd położenia punktu m<sub>P</sub> = √(5² + 2,4²) ≈ 5,5 mm.</div>
<div class="ex"><b>Przykład 3 — różnica wysokości z niwelacji.</b> Każdy odczyt łaty ma błąd 0,5 mm. Δh = w − p, więc m<sub>Δh</sub> = 0,5·√2 ≈ 0,7 mm na stanowisko. Ciąg z 16 stanowisk: 0,7·√16 = 2,8 mm.</div>
<h3>Średnia ważona</h3>
<p>Gdy pomiary mają różną dokładność, każdemu daje się <b>wagę</b> odwrotnie proporcjonalną do kwadratu błędu: p<sub>i</sub> = c / m<sub>i</sub>². Wtedy:</p>
<div class="f">x̄ = [p·l] / [p] &nbsp;&nbsp;&nbsp; m<sub>x̄</sub> = m<sub>0</sub> / √[p]</div>
<p>m<sub>0</sub> to <b>błąd typowej obserwacji o wadze 1</b> (błąd jednostkowy). W niwelacji wagi przyjmuje się odwrotnie proporcjonalne do długości ciągu (p = 1/L), bo błąd rośnie z pierwiastkiem z długości.</p>
<div class="ex"><b>Przykład.</b> Wysokość punktu z trzech ciągów: 120,354 m (L = 1 km), 120,348 m (L = 2 km), 120,360 m (L = 4 km). Wagi 1; 0,5; 0,25. x̄ = (120,354 + 0,5·120,348 + 0,25·120,360)/1,75 = 120,3531 m.</div>
<h3>Błąd względny</h3>
<p>Dla długości często podaje się błąd względny: m<sub>d</sub>/d, np. 1 : 10 000 (1 cm na 100 m). Tak ocenia się m.in. odchyłkę liniową ciągu poligonowego.</p>`,
quiz:[Q('Pomiar taśmą, która jest o 2 cm za krótka, to przykład błędu:',['przypadkowego','systematycznego','grubego','względnego'],1,'Błąd ma stały znak i zależy od długości — to błąd systematyczny. Usuwa się go kalibracją taśmy i poprawką.'),
Q('Ile razy trzeba zwiększyć liczbę pomiarów, żeby błąd średni średniej zmalał trzykrotnie?',['3 razy','6 razy','9 razy','27 razy'],2,'m<sub>x̄</sub> = m/√n, więc trzykrotne zmniejszenie wymaga n razy 9.'),
Q('Wynik to różnica dwóch niezależnych odczytów, każdy z błędem ±0,6 mm. Błąd różnicy wynosi:',['±0,6 mm','±1,2 mm','±0,85 mm','±0,36 mm'],2,'m = √(0,6² + 0,6²) = 0,6·√2 ≈ 0,85 mm.'),
Q('Dlaczego we wzorze na błąd średni dzieli się przez n − 1, a nie przez n?',['bo pierwszy pomiar zawsze jest najmniej dokładny','bo jedną obserwację zużyto na wyznaczenie średniej','dla wygody rachunku','bo tak każe norma'],1,'Liczba stopni swobody to liczba obserwacji nadliczbowych: n pomiarów minus jedna niewiadoma.'),
Q('Ciągi niwelacyjne mają długość 1 km i 4 km. Jakie wagi przyjmuje się zwykle dla wyznaczonych z nich wysokości?',['1 i 4','1 i 0,25','1 i 0,5','1 i 2'],1,'Wagi odwrotnie proporcjonalne do długości: p = 1/L → 1 i 0,25.')],
cards:[['Wzór na błąd średni pojedynczego pomiaru','m = ±√([vv]/(n − 1)).'],['Błąd średni średniej arytmetycznej','m<sub>x̄</sub> = m/√n.'],['Prawo przenoszenia błędów','m<sub>F</sub>² = Σ (∂F/∂x<sub>i</sub>)² m<sub>i</sub>² (dla obserwacji niezależnych).'],['Precyzja a dokładność','Precyzja — zgodność wyników między sobą; dokładność — bliskość wartości prawdziwej (obejmuje też błędy systematyczne).'],['Waga obserwacji','p = c/m²; w niwelacji p = 1/L.']]});

GEO.lesson({id:'mnk',sec:'podstawy',t:'Metoda najmniejszych kwadratów',min:50,lv:'zaawansowany',
lead:'Gdy obserwacji jest więcej niż trzeba, nie zgadzają się idealnie. Metoda najmniejszych kwadratów wybiera wynik, który najlepiej pasuje do wszystkich naraz, i mówi, jak jest dokładny. To matematyczne serce osnów, transformacji i GNSS.',
goals:['zapisać równania poprawek dla prostej sieci','rozwiązać układ równań normalnych w postaci macierzowej','obliczyć błąd jednostkowy m<sub>0</sub> i błędy niewiadomych','wyjaśnić rolę obserwacji nadliczbowych'],
body:`<h3>Problem</h3>
<p>Wysokość punktu P1 wyznaczamy z dwóch reperów. Z reperu A wychodzi 122,3423 m, z reperu B — 122,3441 m. Która wartość jest prawdziwa? Żadna. Szukamy takiej wysokości, dla której <b>poprawki</b> do obserwacji (o ile trzeba je zmienić, by były zgodne) są „najmniejsze”. Gauss i Legendre zaproponowali kryterium: <b>minimum sumy kwadratów poprawek</b>, z uwzględnieniem wag:</p>
<div class="f">[pvv] = Σ p<sub>i</sub>·v<sub>i</sub>² → min</div>
<p>Dla błędów o rozkładzie normalnym daje to najbardziej prawdopodobny wynik i jednocześnie najmniejsze błędy niewiadomych.</p>
<h3>Równania poprawek</h3>
<p>Każda obserwacja daje jedno równanie: obserwacja + poprawka = funkcja niewiadomych. Dla niwelacji między punktami i i j:</p>
<div class="f">Δh<sub>ij</sub> + v<sub>ij</sub> = H<sub>j</sub> − H<sub>i</sub></div>
<p>Wysokości reperów są znane, więc przenosimy je na stronę wyrazów wolnych. Zapis macierzowy dla całej sieci:</p>
<div class="f">v = A·x − l</div>
<p>A — macierz współczynników (tu +1, −1 albo 0), x — wektor niewiadomych (wysokości punktów), l — wektor wyrazów wolnych (obserwacje skorygowane o znane wysokości), P — diagonalna macierz wag.</p>
<h3>Rozwiązanie</h3>
<p>Warunek [pvv] = min prowadzi do <b>układu równań normalnych</b>:</p>
<div class="f">(AᵀPA)·x = AᵀPl &nbsp;&nbsp;⇒&nbsp;&nbsp; x = (AᵀPA)⁻¹·AᵀPl</div>
<p>Macierz N = AᵀPA ma wymiar u×u (u — liczba niewiadomych). Jej odwrotność Q = N⁻¹ to <b>macierz kowariancji</b> (w jednostkach m<sub>0</sub>²) — na przekątnej są liczby, z których liczy się błędy niewiadomych.</p>
<div class="f">m<sub>0</sub> = ±√( [pvv] / (n − u) ) &nbsp;&nbsp;&nbsp; m<sub>x<sub>k</sub></sub> = m<sub>0</sub>·√Q<sub>kk</sub></div>
<p>n − u to liczba <b>obserwacji nadliczbowych</b> (stopni swobody). Bez nich wynik jest jednoznaczny, ale nie wiadomo, jak dobry — i nie da się wykryć pomyłki.</p>
<div data-widget="mnk"></div>
<h3>Co sprawdzić w wynikach</h3>
<ul><li><b>Suma kontrolna:</b> Aᵀ·P·v = 0 (z dokładnością do zaokrągleń).</li>
<li><b>m<sub>0</sub> a dokładność założona:</b> jeśli wagi przyjęto z błędów a priori, m<sub>0</sub> powinno wyjść bliskie 1 (albo bliskie przyjętemu błędowi na 1 km). Dużo większe m<sub>0</sub> zwykle oznacza pomyłkę lub zbyt optymistyczne błędy.</li>
<li><b>Duże pojedyncze poprawki:</b> obserwacja z poprawką kilkukrotnie większą od swojego błędu jest podejrzana. W programach służą do tego poprawki znormalizowane i testy statystyczne (np. test globalny χ² i testy lokalne).</li></ul>
<div class="warnbox"><b>Pułapka.</b> MNK rozmazuje błąd gruby po wszystkich obserwacjach. Pomyłka 5 cm w jednym ciągu może dać po kilka–kilkanaście milimetrów poprawek w kilku sąsiednich — i nie trafić w oczy. Dlatego najpierw kontroluje się zamknięcia (pętle, ciągi), a dopiero potem wyrównuje.</div>
<h3>Gdzie jeszcze działa MNK</h3>
<ul><li>wyrównanie sieci kątowo-liniowych i ciągów poligonowych (ściśle, zamiast metody Bowditcha);</li><li>transformacja Helmerta z nadmiarem punktów dostosowania (lekcja <a href="#transformacje">Transformacje</a>);</li><li>wyznaczanie pozycji z GNSS z więcej niż 4 satelitów (lekcja <a href="#gnss">GNSS</a>);</li><li>dopasowanie prostej, płaszczyzny, okręgu do chmury punktów ze skanera.</li></ul>`,
quiz:[Q('Co minimalizuje metoda najmniejszych kwadratów?',['sumę poprawek','sumę ważonych kwadratów poprawek','największą poprawkę','liczbę obserwacji'],1,'Kryterium to [pvv] = Σ p v² → min.'),
Q('Sieć ma 7 obserwacji i 3 niewiadome. Ile jest obserwacji nadliczbowych?',['3','4','7','10'],1,'n − u = 7 − 3 = 4 stopnie swobody.'),
Q('Wzór na wektor niewiadomych w wyrównaniu pośredniczącym to:',['x = Aᵀl','x = (AᵀPA)⁻¹AᵀPl','x = A⁻¹l','x = (AAᵀ)⁻¹l'],1,'Z warunku minimum [pvv] wynika układ równań normalnych AᵀPA·x = AᵀPl.'),
Q('Co się stanie z błędem m<sub>0</sub>, gdy liczba obserwacji równa się liczbie niewiadomych?',['będzie równy zero','nie da się go obliczyć','będzie bardzo duży','będzie równy 1'],1,'Mianownik n − u = 0. Poprawki są zerowe, a dokładności nie da się ocenić.'),
Q('Jak liczy się błąd średni k-tej niewiadomej?',['m<sub>0</sub>·Q<sub>kk</sub>','m<sub>0</sub>·√Q<sub>kk</sub>','m<sub>0</sub>/√Q<sub>kk</sub>','√(m<sub>0</sub>·Q<sub>kk</sub>)'],1,'Q = (AᵀPA)⁻¹ to macierz kofaktorów; błąd niewiadomej = m<sub>0</sub> razy pierwiastek z elementu diagonalnego.')],
cards:[['Równania poprawek (postać macierzowa)','v = A x − l.'],['Układ równań normalnych','AᵀPA · x = AᵀPl.'],['Błąd jednostkowy m<sub>0</sub>','m<sub>0</sub> = √([pvv]/(n − u)).'],['Po co obserwacje nadliczbowe?','Dają kontrolę (wykrywanie pomyłek) i pozwalają ocenić dokładność wyników.'],['Kontrola rachunku wyrównania','AᵀPv = 0.']]});
})();
