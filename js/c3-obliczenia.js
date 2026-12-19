/* Dział 3: Obliczenia */
(()=>{const Q=(q,o,a,e)=>({q,o,a,e});
GEO.SEC.push({id:'obliczenia',t:'Obliczenia',d:'Osnowy, ciągi poligonowe, wcięcia, domiary, transformacje, pola',long:'Rachunek współrzędnych, którego wymaga każda praca: od osnowy, przez wyznaczanie nowych punktów, po przeliczanie między układami i obliczanie pól działek. Każde narzędzie w tym dziale pozwala wpisać własne dane i porównać z obliczeniami ręcznymi.'});

GEO.lesson({id:'osnowy',sec:'obliczenia',t:'Osnowy geodezyjne',min:35,lv:'podstawowy',
lead:'Osnowa to szkielet, na którym wisi każdy pomiar: sieć punktów o znanych współrzędnych i wysokościach. Jej podział, klasy i znaki trzeba znać, bo od wyboru punktów nawiązania zależy jakość całej pracy.',
goals:['wymienić rodzaje osnów (podstawowa, szczegółowa, pomiarowa) i ich rolę','wiedzieć, kto zakłada i prowadzi poszczególne osnowy','odczytać opis topograficzny punktu i sprawdzić punkt w terenie','znać obowiązki związane z ochroną znaków'],
body:`<h3>Zasada „od ogółu do szczegółu”</h3>
<p>Nie mierzy się całego kraju od jednego punktu, bo błędy by się kumulowały. Najpierw zakłada się rzadką, bardzo dokładną sieć, potem zagęszcza ją kolejnymi, coraz mniej dokładnymi, aż odległości między punktami pozwolą mierzyć szczegóły. Każda kolejna sieć opiera się na poprzedniej.</p>
<h3>Podział osnów</h3>
<table class="tx"><thead><tr><th>Osnowa</th><th>Kto zakłada i prowadzi</th><th>Charakter</th></tr></thead><tbody>
<tr><td><b>podstawowa</b> (pozioma i wysokościowa; fundamentalna i bazowa)</td><td>Główny Geodeta Kraju</td><td>kraj, najwyższa dokładność; w poziomie oparta na pomiarach GNSS i stacjach referencyjnych, w pionie na niwelacji precyzyjnej</td></tr>
<tr><td><b>szczegółowa</b> (pozioma i wysokościowa)</td><td>starosta</td><td>zagęszczenie osnowy podstawowej w powiecie, punkty co kilkaset metrów</td></tr>
<tr><td><b>pomiarowa</b></td><td>wykonawca prac geodezyjnych</td><td>doraźnie, na potrzeby konkretnej pracy; punkty przekazuje się do zasobu</td></tr></tbody></table>
<p>Szczegóły — klasy, dokładności, sposób stabilizacji — określa rozporządzenie w sprawie osnów geodezyjnych, grawimetrycznych i magnetycznych (z 6 lipca 2021 r., Dz.U. 2021 poz. 1341 — zastąpiło rozporządzenie z 2012 r.). Podstawowa osnowa pozioma ma klasę fundamentalną (stacje ASG-EUPOS, średni błąd położenia do 0,01 m) i bazową (do 0,02 m); nowe punkty osnowy szczegółowej poziomej mają mieć po wyrównaniu średni błąd położenia do 0,07 m. Osnowa pomiarowa: średni błąd położenia do 0,10 m, a wysokości do 0,05 m względem osnowy geodezyjnej (§ 10 standardów technicznych z 2020 r.).</p>
<h3>Znaki</h3>
<p>Punkty osnowy poziomej stabilizuje się znakami naziemnymi i podziemnymi (np. słupek betonowy lub granitowy z krzyżem albo trzpieniem, pod nim płytka), w miastach — bolcami w chodnikach, rurkami, znakami ściennymi. Repery wysokościowe to najczęściej znaki ścienne w fundamentach budynków lub słupy gruntowe. Każdy punkt ma <b>opis topograficzny</b>: szkic położenia z miarami do trwałych szczegółów terenu, numer, rodzaj znaku i współrzędne/wysokość.</p>
<h3>Przed pomiarem: wywiad terenowy</h3>
<ol class="steps"><li>Z materiałów otrzymanych z ośrodka dokumentacji wybierz punkty wokół obiektu, najlepiej z kilku stron.</li><li>Odszukaj je w terenie według opisów. Sprawdź, czy znak nie jest uszkodzony, pochylony, przesunięty (np. przez koparkę).</li><li>Zmierz <b>kontrolnie</b> odległości i kąty między punktami nawiązania i porównaj z wartościami ze współrzędnych. Punkt, który „nie pasuje”, odrzuć i zgłoś.</li><li>Wyniki wywiadu (odszukane, zniszczone, nieodnalezione punkty) przekazuje się w operacie.</li></ol>
<div class="ex"><b>Przykład kontroli.</b> Z katalogu: odległość między punktami 1201 i 1205 wynosi 312,47 m. Pomiar tachimetrem po redukcji: 312,44 m. Różnica 3 cm — w porządku dla osnowy szczegółowej. Gdyby wyszło 312,10 m, jeden z punktów prawdopodobnie został przesunięty.</div>
<h3>Ochrona znaków</h3>
<p>Ustawa Prawo geodezyjne i kartograficzne objęła znaki geodezyjne ochroną (art. 15). Właściciel lub władający nieruchomością nie może ich niszczyć, uszkadzać ani przemieszczać i musi niezwłocznie zawiadomić starostę o ich zniszczeniu, uszkodzeniu, przemieszczeniu lub o tym, że zagrażają bezpieczeństwu. Osoby wykonujące prace mają prawo nieodpłatnie umieszczać znaki na gruntach i obiektach (art. 13), a wokół znaku można wydzielić za odszkodowaniem obszar ochronny (art. 15 ust. 2). Ustawa nie zawiera osobnego przepisu o kosztach odtworzenia — odpowiedzialność sprawcy szkody ocenia się według prawa cywilnego. Wykonawca, który zakłada osnowę pomiarową, informuje o tym w zgłoszeniu i operacie.</p>
<h3>Osnowa a GNSS</h3>
<p>Dzięki ASG-EUPOS punkty osnowy pomiarowej często wyznacza się dziś bezpośrednio pomiarem RTN. To nie znaczy, że osnowa przestała być potrzebna: tachimetr potrzebuje dwóch–trzech punktów do orientacji, a pomiary w zabudowie i pod drzewami nadal robi się klasycznie. Pomiar kontrolny na istniejących punktach osnowy szczegółowej sprawdza zgodność RTN z lokalną siecią.</p>`,
quiz:[Q('Kto zakłada i prowadzi osnowę szczegółową?',['Główny Geodeta Kraju','wojewoda','starosta','wykonawca prac'],2,'Osnowa podstawowa — GGK, szczegółowa — starosta, pomiarowa — wykonawca.'),
Q('Co to jest opis topograficzny punktu?',['wykaz współrzędnych całej sieci','dokument z położeniem znaku, miarami do szczegółów terenu i danymi punktu','szkic polowy pomiaru','protokół z rozgraniczenia'],1,'Pozwala odszukać punkt w terenie i sprawdzić, czy znak jest ten sam.'),
Q('Dlaczego przed nawiązaniem do osnowy mierzy się kontrolnie odległości między jej punktami?',['żeby sprawdzić tachimetr','żeby wykryć punkty uszkodzone lub przesunięte','żeby obliczyć pole','tak wymaga GUGiK'],1,'Przesunięty znak wprowadziłby błąd do całego pomiaru.'),
Q('Jaki jest dopuszczalny błąd położenia punktu osnowy pomiarowej względem osnowy nawiązania według standardów z 2020 r.?',['0,01 m','0,05 m','0,10 m','0,30 m'],2,'0,10 m.'),
Q('Na czym polega zasada „od ogółu do szczegółu”?',['najpierw mierzy się szczegóły, potem osnowę','zakłada się sieci od najrzadszej i najdokładniejszej do coraz gęstszych','szczegóły mierzy się z mniejszą dokładnością','mapa powstaje od skali najmniejszej'],1,'Każda sieć opiera się na poprzedniej, dzięki czemu błędy się nie kumulują.')],
cards:[['Trzy rodzaje osnów i ich gospodarze','Podstawowa — GGK; szczegółowa — starosta; pomiarowa — wykonawca prac.'],['Opis topograficzny','Dokument z lokalizacją znaku, miarami do trwałych szczegółów, numerem i danymi punktu.'],['Wywiad terenowy osnowy','Odszukanie punktów, ocena stanu znaków, pomiary kontrolne, zgłoszenie zniszczonych.'],['Dopuszczalny błąd osnowy pomiarowej','0,10 m względem osnowy nawiązania.'],['Kto ma obowiązek chronić znaki geodezyjne?','Właściciele i władający nieruchomościami; zniszczenie zgłasza się staroście.']]});

GEO.lesson({id:'poligon',sec:'obliczenia',t:'Ciąg poligonowy',min:55,lv:'średni',
lead:'Najważniejsze obliczenie w osnowie pomiarowej. Kąty i boki tworzą łamaną od punktu znanego do znanego; dwie odchyłki — kątowa i liniowa — mówią, czy pomiar jest dobry, a ich rozrzucenie daje współrzędne punktów.',
goals:['przenieść azymuty przez kąty lewe i policzyć odchyłkę kątową','obliczyć przyrosty i odchyłkę liniową','wyrównać ciąg metodą przybliżoną (Bowditcha)','znaleźć pomyłkę na podstawie odchyłek'],
body:`<h3>Rodzaje ciągów</h3>
<ul><li><b>dwustronnie nawiązany</b> (na obu końcach punkty i kierunki znane) — standard, pełna kontrola;</li><li><b>zamknięty</b> (wielobok, wraca do punktu wyjścia) — kontrola kątów z sumy teoretycznej, ale błąd skali czy orientacji pozostaje niewykryty;</li><li><b>wiszący</b> (koniec nienawiązany) — bez kontroli, dopuszczalny tylko jako krótki i wyjątkowo.</li></ul>
<h3>Krok 1: odchyłka kątowa</h3>
<p>Azymut przenosi się przez kąty lewe: A<sub>i</sub> = A<sub>i−1</sub> + β<sub>i</sub> − 200<sup>g</sup>. Po przejściu przez wszystkie kąty (n kątów, łącznie z kątami na punktach nawiązania B i C) powinniśmy dostać znany azymut końcowy A<sub>CD</sub>. Stąd:</p>
<div class="f">Σβ<sub>t</sub> = A<sub>CD</sub> − A<sub>AB</sub> + n·200<sup>g</sup> &nbsp; (± k·400<sup>g</sup>) &nbsp;&nbsp;&nbsp; f<sub>β</sub> = Σβ − Σβ<sub>t</sub></div>
<p>Jeśli |f<sub>β</sub>| mieści się w granicy, każdemu kątowi dodaje się poprawkę v<sub>β</sub> = −f<sub>β</sub>/n. Dla ciągu zamkniętego z kątami wewnętrznymi Σβ<sub>t</sub> = (n − 2)·200<sup>g</sup>, z zewnętrznymi (n + 2)·200<sup>g</sup>.</p>
<h3>Krok 2: przyrosty i odchyłka liniowa</h3>
<p>Z poprawionych azymutów i długości boków liczy się przyrosty ΔX = d·cos A, ΔY = d·sin A. Ich suma powinna równać się różnicy współrzędnych punktów końcowych:</p>
<div class="f">f<sub>X</sub> = ΣΔX − (X<sub>C</sub> − X<sub>B</sub>), &nbsp; f<sub>Y</sub> = ΣΔY − (Y<sub>C</sub> − Y<sub>B</sub>), &nbsp; f<sub>L</sub> = √(f<sub>X</sub>² + f<sub>Y</sub>²)</div>
<p>Jakość ocenia się też <b>odchyłką względną</b> f<sub>L</sub>/Σd, zapisywaną jako 1 : N.</p>
<h3>Krok 3: wyrównanie (Bowditch)</h3>
<p>Odchyłki rozrzuca się proporcjonalnie do długości boków:</p>
<div class="f">v<sub>ΔX<sub>i</sub></sub> = −f<sub>X</sub>·d<sub>i</sub>/Σd, &nbsp;&nbsp; v<sub>ΔY<sub>i</sub></sub> = −f<sub>Y</sub>·d<sub>i</sub>/Σd</div>
<p>Kontrole: suma poprawek równa się −f, a obliczone współrzędne punktu C — danym. Metoda Bowditcha jest przybliżona; w osnowach o wyższej dokładności ciągi i sieci wyrównuje się ściśle metodą najmniejszych kwadratów.</p>
<div data-widget="poligon"></div>
<h3>Szukanie pomyłek</h3>
<p>Naciśnij w narzędziu „Pomyłka w kącie” i „Pomyłka w długości”. Zobaczysz dwie klasyczne reguły:</p>
<ul><li><b>Pomyłka w kącie</b> daje dużą odchyłkę kątową. Gdzie? Licz azymuty i współrzędne od obu końców — punkt, w którym oba obliczenia się zgadzają, to wierzchołek z błędnym kątem (przy jednym błędnym kącie).</li><li><b>Pomyłka w długości</b> nie zmienia odchyłki kątowej, ale daje dużą f<sub>L</sub>, której <b>kierunek jest równoległy do boku z błędem</b>. Porównaj azymut wektora (f<sub>X</sub>, f<sub>Y</sub>) z azymutami boków.</li></ul>
<div class="ex"><b>Liczby z przykładu.</b> Σβ = 954,3567<sup>g</sup>, Σβ<sub>t</sub> = 954,3584<sup>g</sup>, f<sub>β</sub> = −17<sup>cc</sup>, poprawka +3,4<sup>cc</sup> na kąt. f<sub>X</sub> = −0,1 cm, f<sub>Y</sub> = +1,4 cm, f<sub>L</sub> = 1,4 cm przy Σd = 516,70 m — odchyłka względna ok. 1 : 37 000.</div>
<h3>Wymagania</h3>
<p>Dopuszczalne odchyłki, długości boków i liczbę boków w ciągu osnowy pomiarowej określają standardy techniczne i projekt. Dobre praktyki: boki podobnej długości (unikaj bardzo krótkich obok długich — błędy centrowania), ciąg możliwie prostoliniowy, kąty mierzone w dwóch położeniach lunety, długości w obu kierunkach.</p>`,
quiz:[Q('Ciąg dwustronnie nawiązany ma 6 kątów (wraz z kątami na B i C). A<sub>AB</sub> = 50,0000<sup>g</sup>, A<sub>CD</sub> = 130,0000<sup>g</sup>. Ile wynosi teoretyczna suma kątów lewych (zredukowana do przedziału, w którym jest Σβ ≈ 1280<sup>g</sup>)?',['1280<sup>g</sup>','1200<sup>g</sup>','1300<sup>g</sup>','880<sup>g</sup>'],0,'130 − 50 + 6·200 = 1280<sup>g</sup>.'),
Q('Wielobok zamknięty ma 5 kątów wewnętrznych. Ile wynosi ich suma teoretyczna?',['400<sup>g</sup>','600<sup>g</sup>','1000<sup>g</sup>','1400<sup>g</sup>'],1,'(n − 2)·200<sup>g</sup> = 3·200 = 600<sup>g</sup>.'),
Q('f<sub>X</sub> = +3 cm, f<sub>Y</sub> = −4 cm, Σd = 1000 m. Ile wynosi odchyłka względna?',['1 : 5000','1 : 20 000','1 : 10 000','1 : 25 000'],1,'f<sub>L</sub> = 5 cm; 1000/0,05 = 20 000.'),
Q('Odchyłka kątowa mieści się w normie, ale f<sub>L</sub> jest bardzo duża i jej azymut ≈ 112<sup>g</sup>. Boki mają azymuty 40<sup>g</sup>, 112<sup>g</sup>, 180<sup>g</sup>, 250<sup>g</sup>. Gdzie szukać pomyłki?',['w kącie na pierwszym punkcie','w długości boku o azymucie 112<sup>g</sup>','w długości boku o azymucie 250<sup>g</sup>','we współrzędnych punktu A'],1,'Pomyłka długości przesuwa koniec ciągu wzdłuż błędnego boku.'),
Q('Jak w metodzie Bowditcha rozdziela się odchyłkę liniową?',['po równo na wszystkie przyrosty','proporcjonalnie do długości boków','proporcjonalnie do kątów','w całości na ostatni bok'],1,'v<sub>ΔX<sub>i</sub></sub> = −f<sub>X</sub>·d<sub>i</sub>/Σd.')],
cards:[['Odchyłka kątowa ciągu dwustronnie nawiązanego','f<sub>β</sub> = Σβ − (A<sub>CD</sub> − A<sub>AB</sub> + n·200<sup>g</sup>), dla kątów lewych.'],['Suma kątów wieloboku','Wewnętrznych (n − 2)·200<sup>g</sup>; zewnętrznych (n + 2)·200<sup>g</sup>.'],['Odchyłka liniowa','f<sub>L</sub> = √(f<sub>X</sub>² + f<sub>Y</sub>²).'],['Poprawki Bowditcha','v<sub>i</sub> = −f·d<sub>i</sub>/Σd (osobno dla X i Y).'],['Jak rozpoznać pomyłkę w długości boku?','f<sub>β</sub> w normie, duże f<sub>L</sub>; wektor f<sub>L</sub> równoległy do boku z pomyłką.']]});

GEO.lesson({id:'wciecia',sec:'obliczenia',t:'Wcięcia i wyznaczanie pojedynczych punktów',min:40,lv:'średni',
lead:'Gdy punkt jest niedostępny (komin, wieża, punkt po drugiej stronie rzeki) albo trzeba szybko wyznaczyć stanowisko, stosuje się wcięcia: kątowe, liniowe, wstecz. Kluczowa jest geometria — zły kąt przecięcia potrafi zniweczyć dokładny pomiar.',
goals:['obliczyć wcięcie kątowe w przód i wcięcie liniowe','oszacować błąd położenia wyznaczonego punktu','wskazać korzystną i niekorzystną geometrię wcięcia','wyjaśnić zasadę wcięcia wstecz i stanowiska swobodnego'],
body:`<h3>Wcięcie kątowe w przód</h3>
<p>Z dwóch znanych punktów A i B mierzymy kąty α (w A, między AB a AP) i β (w B, między BA a BP). Dla punktu P po lewej stronie A→B:</p>
<div class="f">A<sub>AP</sub> = A<sub>AB</sub> − α, &nbsp; A<sub>BP</sub> = A<sub>BA</sub> + β, &nbsp; d<sub>AP</sub> = d<sub>AB</sub>·sin β / sin(α + β)</div>
<p>Potem zadanie wprost z A. Kontrola: to samo z B (d<sub>BP</sub> = d<sub>AB</sub>·sin α / sin(α + β)) — oba wyniki muszą się pokrywać.</p>
<h3>Wcięcie liniowe</h3>
<p>Mierzymy odległości d<sub>AP</sub> = a i d<sub>BP</sub> = b. Kąt w A z twierdzenia cosinusów:</p>
<div class="f">cos α = (a² + c² − b²) / 2ac, &nbsp; c = d<sub>AB</sub></div>
<p>Dwa okręgi przecinają się w dwóch punktach — trzeba wiedzieć, po której stronie AB leży P.</p>
<div data-widget="wciecia"></div>
<h3>Geometria decyduje o dokładności</h3>
<p>Dla wcięcia kątowego przy jednakowym błędzie kątów m:</p>
<div class="f">M<sub>P</sub> = (m/ρ)·c·√(sin²α + sin²β) / sin²(α + β)</div>
<p>a dla liniowego (jednakowy błąd odległości m<sub>d</sub>): M<sub>P</sub> ≈ m<sub>d</sub>·√2 / sin γ, gdzie γ — kąt przecięcia przy P. Gdy kąt γ zbliża się do 0 lub 200<sup>g</sup>, linie przecinają się „ślizgająco” i błąd rośnie bez ograniczeń. Praktyczna zasada: kąt wcięcia w przedziale mniej więcej 30–170<sup>g</sup>, najlepiej blisko 100<sup>g</sup>. Sprawdź w narzędziu, przeciągając P daleko za bazę AB.</p>
<h3>Wcięcie wstecz</h3>
<p>Instrument stoi na nieznanym punkcie P i mierzy kierunki do trzech znanych punktów (problem Snelliusa–Pothenota). Rozwiązanie istnieje, o ile P nie leży na okręgu przechodzącym przez trzy punkty — tzw. <b>okręgu niebezpiecznym</b>; w jego pobliżu wynik jest bardzo niepewny.</p>
<h3>Stanowisko swobodne</h3>
<p>Współczesna odmiana wcięcia wstecz: tachimetr mierzy kierunki i odległości do dwóch lub więcej znanych punktów, a program wyrównuje położenie stanowiska i orientację metodą najmniejszych kwadratów. Przy trzech i więcej punktach dostajemy odchyłki, które pokazują, czy któryś punkt osnowy nie jest przesunięty. To najczęstszy sposób zakładania stanowiska na budowie.</p>
<div class="warnbox"><b>Pułapka.</b> Stanowisko swobodne na dwóch punktach leżących prawie w jednej linii ze stanowiskiem ma złą geometrię — orientacja jest słabo wyznaczona, a błąd rośnie z odległością od stanowiska. Wybieraj punkty z różnych stron.</div>`,
quiz:[Q('Przy jakim kącie przecięcia w punkcie P wcięcie jest najdokładniejsze (przy innych warunkach stałych)?',['bliskim 0<sup>g</sup>','bliskim 100<sup>g</sup>','bliskim 200<sup>g</sup>','nie ma to znaczenia'],1,'Przecięcie pod kątem prostym daje najmniejszy błąd położenia.'),
Q('We wcięciu kątowym w przód d<sub>AP</sub> = ?',['d<sub>AB</sub>·sin α / sin(α + β)','d<sub>AB</sub>·sin β / sin(α + β)','d<sub>AB</sub>·cos β','d<sub>AB</sub>·tg α'],1,'Z twierdzenia sinusów: bok AP leży naprzeciw kąta β.'),
Q('Czym grozi wcięcie wstecz, gdy stanowisko leży blisko okręgu przechodzącego przez trzy punkty nawiązania?',['niczym','wynik jest nieokreślony lub bardzo niedokładny','instrument nie zmierzy kierunków','punkty są niewidoczne'],1,'To tzw. okrąg niebezpieczny — rozwiązanie traci jednoznaczność.'),
Q('Ile rozwiązań ma geometrycznie wcięcie liniowe (dwa okręgi)?',['jedno','dwa — trzeba wiedzieć, po której stronie bazy leży punkt','trzy','nieskończenie wiele'],1,'Okręgi przecinają się w dwóch punktach symetrycznych względem AB.'),
Q('Co daje stanowisko swobodne na trzech punktach zamiast na dwóch?',['nic','obserwacje nadliczbowe — kontrolę i możliwość wykrycia przesuniętego punktu','szybszy pomiar','lepszy zasięg dalmierza'],1,'Nadliczbowe obserwacje pozwalają ocenić dokładność i wykryć błąd.')],
cards:[['Wcięcie kątowe w przód (P po lewej od AB)','A<sub>AP</sub> = A<sub>AB</sub> − α, d<sub>AP</sub> = d<sub>AB</sub> sin β / sin(α + β).'],['Kąt w A przy wcięciu liniowym','cos α = (a² + c² − b²)/2ac.'],['Błąd wcięcia liniowego','M<sub>P</sub> ≈ m<sub>d</sub>√2 / sin γ.'],['Okrąg niebezpieczny','Okrąg przez trzy punkty nawiązania wcięcia wstecz; stanowisko na nim daje rozwiązanie nieokreślone.'],['Korzystny kąt wcięcia','Mniej więcej 30–170<sup>g</sup>, najlepiej bliski 100<sup>g</sup>.']]});

GEO.lesson({id:'domiary',sec:'obliczenia',t:'Domiary prostokątne i miary kontrolne',min:30,lv:'podstawowy',
lead:'Klasyczna metoda pomiaru szczegółów: wzdłuż linii pomiarowej mierzy się odcięte, prostopadle — rzędne. Dziś rzadziej w terenie, ale wciąż w szkicach granicznych, starych operatach i przy tyczeniu od osi.',
goals:['obliczyć współrzędne punktu z odciętej i rzędnej','przeliczyć współrzędne na domiary (np. do tyczenia)','uwzględnić różnicę między długością zmierzoną a obliczoną','sprawdzić pomiar miarami czołowymi'],
body:`<h3>Zasada</h3>
<p>Linia pomiarowa A→B ma znane końce. Wzdłuż niej taśmą mierzy się <b>odciętą o</b> do spodka prostopadłej, a prostopadle — <b>rzędną h</b> do szczegółu. Prostopadłą wyznacza się węgielnicą (pryzmatyczną) albo „na oko” przy krótkich rzędnych. Rzędna dodatnia — po prawej stronie linii (patrząc z A na B).</p>
<h3>Wzory</h3>
<p>Ze względu na różnicę między długością zmierzoną taśmą d<sub>pom</sub> a obliczoną ze współrzędnych d<sub>obl</sub> używa się wzorów, w których rolę cosinusa i sinusa pełnią ΔX/d<sub>pom</sub> i ΔY/d<sub>pom</sub>:</p>
<div class="f">X<sub>P</sub> = X<sub>A</sub> + o·ΔX<sub>AB</sub>/d<sub>pom</sub> − h·ΔY<sub>AB</sub>/d<sub>pom</sub><br>Y<sub>P</sub> = Y<sub>A</sub> + o·ΔY<sub>AB</sub>/d<sub>pom</sub> + h·ΔX<sub>AB</sub>/d<sub>pom</sub></div>
<p>Tym samym odcięte i rzędne są przeskalowane współczynnikiem k = d<sub>obl</sub>/d<sub>pom</sub> — błąd skali taśmy i pomiaru rozkłada się na wszystkie punkty. Odchyłka d<sub>pom</sub> − d<sub>obl</sub> jest jednocześnie kontrolą pomiaru linii.</p>
<p>Odwrotnie (np. do tyczenia od osi lub linii):</p>
<div class="f">o = ΔX·cos A + ΔY·sin A, &nbsp;&nbsp; h = −ΔX·sin A + ΔY·cos A</div>
<div data-widget="domiary"></div>
<h3>Miary kontrolne</h3>
<ul><li><b>czołówki</b> — długości między sąsiednimi punktami (np. ściana budynku); z domiarów: √((o₂ − o₁)² + (h₂ − h₁)²);</li><li><b>przeciwprostokątne</b> — od punktu na linii do szczegółu, sprawdzają prostopadłość;</li><li><b>przedłużenia</b> ścian do przecięcia z linią pomiarową.</li></ul>
<div class="ex"><b>Przykład.</b> Narożniki budynku: (o, h) = (25,40; −8,12) i (25,40; −18,62). Czołówka z domiarów: 10,50 m. Zmierzona taśmą: 10,49 m. Zgodne.</div>
<h3>Gdzie spotkasz domiary</h3>
<p>W starych operatach i szkicach polowych (lata 60.–90.) większość szczegółów i <b>punktów granicznych</b> pomierzono właśnie domiarami od linii pomiarowych opartych na osnowie. Przy wznowieniu granic trzeba umieć te szkice odczytać i przeliczyć, uwzględniając, że osnowa mogła zostać od tego czasu zmieniona lub przeliczona do innego układu.</p>`,
quiz:[Q('Rzędna h = −5,00 m oznacza punkt:',['na linii pomiarowej','5 m po lewej stronie linii (patrząc z A na B)','5 m po prawej stronie','5 m przed punktem A'],1,'Dodatnia rzędna — w prawo, ujemna — w lewo.'),
Q('Po co we wzorach używa się d<sub>pom</sub> zamiast d<sub>obl</sub>?',['żeby wynik był szybszy','żeby przeskalować domiary i rozłożyć błąd skali pomiaru taśmą','bo d<sub>obl</sub> jest nieznane','żeby uwzględnić wysokość'],1,'Domiary mierzone tą samą taśmą co linia dostają ten sam współczynnik skali.'),
Q('Linia A→B ma azymut 0<sup>g</sup> (na północ). Punkt P ma ΔX = 30 m, ΔY = 4 m od A. Ile wynoszą domiary?',['o = 30, h = +4','o = 4, h = 30','o = 30, h = −4','o = 34, h = 0'],0,'Przy azymucie 0 odcięta = ΔX, rzędna = ΔY (Y na wschód, czyli w prawo).'),
Q('Czym jest czołówka?',['odległość od początku linii','długość między sąsiednimi pomierzonymi punktami, mierzona jako kontrola','rzędna do pierwszego punktu','kąt prosty'],1,'Czołówka to miara kontrolna wzdłuż konturu.'),
Q('Czym wyznacza się w terenie prostopadłą do linii pomiarowej?',['niwelatorem','węgielnicą','pionem','libellą'],1,'Węgielnica pryzmatyczna pozwala zobaczyć jednocześnie oba końce linii i punkt — tworzy kąt prosty.')],
cards:[['Współrzędne z domiarów','X = X<sub>A</sub> + o ΔX/d<sub>pom</sub> − h ΔY/d<sub>pom</sub>; Y = Y<sub>A</sub> + o ΔY/d<sub>pom</sub> + h ΔX/d<sub>pom</sub>.'],['Domiary ze współrzędnych','o = ΔX cos A + ΔY sin A; h = −ΔX sin A + ΔY cos A.'],['Znak rzędnej','Dodatnia — w prawo od linii (patrząc od początku), ujemna — w lewo.'],['Miary kontrolne w metodzie ortogonalnej','Czołówki, przeciwprostokątne, przedłużenia.'],['Przyrząd do wyznaczania kąta prostego w terenie','Węgielnica (pryzmatyczna).']]});

GEO.lesson({id:'transformacje',sec:'obliczenia',t:'Transformacje współrzędnych',min:45,lv:'zaawansowany',
lead:'Stary operat w układzie 1965, pomiar w układzie lokalnym budowy, mapa w PL-2000 — współrzędne trzeba przenosić między układami. Służą do tego transformacje oparte na punktach znanych w obu układach.',
goals:['odróżnić przeliczenie ścisłe (wzorami) od transformacji empirycznej','obliczyć parametry transformacji Helmerta z punktów dostosowania','ocenić jakość transformacji z odchyłek i błędu m<sub>0</sub>','wyjaśnić, czym jest korekta Hausbrandta i transformacja afiniczna'],
body:`<h3>Przeliczenie a transformacja</h3>
<p>Między układami opartymi na tym samym układzie odniesienia (np. PL-ETRF2000 → PL-2000 → PL-1992) przelicza się <b>ściśle wzorami odwzorowania</b> — bez punktów wspólnych. Gdy układy mają różne podstawy (stary układ 1965 oparty na innej sieci, lokalny układ budowy, skan mapy) stosuje się <b>transformację empiryczną</b>: parametry wyznacza się z <b>punktów dostosowania</b> o współrzędnych znanych w obu układach.</p>
<h3>Transformacja Helmerta (konforemna, 4 parametry)</h3>
<p>Zachowuje kształty: dwa przesunięcia, obrót θ i jedna skala m:</p>
<div class="f">X = c + a·x − b·y &nbsp;&nbsp; Y = d + b·x + a·y, &nbsp;&nbsp; a = m·cos θ, b = m·sin θ</div>
<p>Z dwóch punktów parametry wynikają jednoznacznie. Z większej liczby — metodą najmniejszych kwadratów. Wygodnie liczy się je względem środków ciężkości (x̄, ȳ, X̄, Ȳ), wtedy:</p>
<div class="f">a = Σ(dx·dX + dy·dY) / Σ(dx² + dy²), &nbsp; b = Σ(dx·dY − dy·dX) / Σ(dx² + dy²)</div>
<p>gdzie dx = x − x̄ itd. Jakość: odchyłki v na punktach dostosowania i błąd m<sub>0</sub> = √(Σ(v<sub>X</sub>² + v<sub>Y</sub>²)/(2n − 4)).</p>
<div data-widget="helmert"></div>
<h3>Transformacja afiniczna (6 parametrów)</h3>
<p>Dopuszcza różne skale w dwóch kierunkach i nieprostopadłość osi: X = a₀ + a₁x + a₂y, Y = b₀ + b₁x + b₂y. Lepiej dopasowuje się do zdeformowanych materiałów (skan mapy papierowej, która się skurczyła), ale zmienia kształty — kąt prosty przestaje być prosty. Wymaga co najmniej 3 punktów, z kontrolą od 4.</p>
<h3>Korekta Hausbrandta</h3>
<p>Po transformacji na punktach dostosowania zostają odchyłki. Stare sieci mają lokalne zniekształcenia, więc odchyłki nie są przypadkowe — sąsiednie punkty mają podobne. Korekta Hausbrandta rozkłada je na punkty transformowane z wagami odwrotnie proporcjonalnymi do kwadratu odległości (1/d²). Dzięki temu punkty dostosowania zachowują dokładnie współrzędne docelowe, a pozostałe są „dociągane” zgodnie z lokalnym zniekształceniem.</p>
<h3>Dobór punktów dostosowania</h3>
<ul><li>równomiernie <b>wokół</b> obszaru transformowanego — ekstrapolacja poza obszar punktów szybko traci dokładność;</li><li>co najmniej o jeden–dwa więcej niż minimum, żeby mieć kontrolę;</li><li>punkty pewne w obu układach: ta sama stabilizacja, ten sam punkt (nie „podobny” z innego operatu);</li><li>punkty z dużą odchyłką sprawdza się i ewentualnie odrzuca, ale nie odrzuca się wszystkiego, co „przeszkadza”.</li></ul>
<div class="box"><h4>W praktyce</h4><p>Do przeliczeń między układami państwowymi w Polsce stosuje się oprogramowanie udostępniane przez GUGiK (np. TRANSPOL — wersję i parametry sprawdzaj w GUGiK, to narzędzie, a nie przepis) i moduły programów geodezyjnych. Transformacja ze starego układu 1965 do PL-2000 dla konkretnego powiatu często była wykonywana w ramach przeliczenia zasobu — wtedy używa się parametrów i punktów dostosowania udostępnionych przez ośrodek, a nie własnych.</p></div>
<h3>Transformacja 3D (7 parametrów)</h3>
<p>Między układami geocentrycznymi (np. starym układem na elipsoidzie Krasowskiego a ETRF) stosuje się transformację Helmerta 3D: trzy przesunięcia, trzy obroty i skala (model Bursy–Wolfa). Tak działają m.in. przeliczenia między realizacjami ITRF i ETRF.</p>`,
quiz:[Q('Ile parametrów ma płaska transformacja Helmerta?',['2','4','6','7'],1,'Dwa przesunięcia, obrót i skala.'),
Q('Ile punktów dostosowania potrzeba, żeby transformacja Helmerta miała kontrolę (obserwacje nadliczbowe)?',['1','2','3','6'],2,'Dwa punkty to 4 równania i 4 niewiadome — brak nadmiaru. Trzeci punkt daje 2 nadliczbowe obserwacje.'),
Q('Czym różni się transformacja afiniczna od Helmerta?',['afiniczna zachowuje kąty','afiniczna dopuszcza różne skale w dwóch kierunkach i nieprostopadłość osi','afiniczna ma mniej parametrów','niczym'],1,'6 parametrów; nie zachowuje kształtów.'),
Q('Co robi korekta Hausbrandta?',['wyznacza parametry transformacji','rozkłada odchyłki z punktów dostosowania na punkty transformowane z wagami 1/d²','usuwa punkty z dużymi odchyłkami','zamienia układ na PL-1992'],1,'Uwzględnia lokalne zniekształcenia starej sieci.'),
Q('Dlaczego punkty dostosowania powinny otaczać obszar transformowany?',['bo tak wygodniej','bo poza obszarem punktów (ekstrapolacja) błędy szybko rosną','żeby było ich więcej','bo transformacja nie działa w środku'],1,'Interpolacja jest stabilna, ekstrapolacja — nie.')],
cards:[['Wzory transformacji Helmerta','X = c + a x − b y; Y = d + b x + a y; a = m cos θ, b = m sin θ.'],['Błąd m<sub>0</sub> transformacji Helmerta z n punktów','m<sub>0</sub> = √(Σ(v<sub>X</sub>² + v<sub>Y</sub>²)/(2n − 4)).'],['Transformacja a przeliczenie','Przeliczenie — ścisłe wzory między układami na tym samym układzie odniesienia; transformacja — parametry z punktów dostosowania.'],['Korekta Hausbrandta','Rozkład odchyłek z punktów dostosowania na punkty transformowane z wagą 1/d².'],['Transformacja 7-parametrowa','3D: trzy przesunięcia, trzy obroty, skala (Bursa–Wolf).']]});

GEO.lesson({id:'pole',sec:'obliczenia',t:'Obliczanie pól powierzchni',min:35,lv:'podstawowy',
lead:'Pole działki decyduje o cenie, podatku i zapisie w księdze wieczystej. Liczy się je ze współrzędnych wzorem Gaussa, ale trzeba też wiedzieć, na jakiej powierzchni (płaszczyzna odwzorowania czy elipsoida) i jak dokładnie.',
goals:['obliczyć pole wieloboku wzorem Gaussa z kontrolą','obliczyć pole z miar w terenie','oszacować dokładność pola','wiedzieć, jak zapisuje się pole w ewidencji'],
body:`<h3>Wzór Gaussa</h3>
<div class="f">2P = Σ X<sub>i</sub>·(Y<sub>i+1</sub> − Y<sub>i−1</sub>) &nbsp;&nbsp; kontrola: &nbsp; 2P = Σ Y<sub>i</sub>·(X<sub>i−1</sub> − X<sub>i+1</sub>)</div>
<p>Wierzchołki numeruje się kolejno wokół działki (indeksy „zawijają się”: po ostatnim jest pierwszy). Przy numeracji zgodnej z ruchem wskazówek zegara w układzie geodezyjnym suma jest dodatnia, przy przeciwnej — ujemna; pole to wartość bezwzględna. Wzór nie działa dla wieloboków z przecinającymi się bokami.</p>
<div data-widget="pole"></div>
<h3>Pole z miar terenowych</h3>
<p>Gdy nie ma współrzędnych, działkę dzieli się na trójkąty i mierzy boki. Wzór Herona: P = √(s(s−a)(s−b)(s−c)), s = (a + b + c)/2. Albo: podstawa i wysokość (z domiarów). Ta metoda wraca przy kontroli pól z dawnych operatów.</p>
<h3>Dokładność pola</h3>
<p>Z prawa przenoszenia błędów: dla prostokąta a × b z błędem m każdej miary m<sub>P</sub> = m·√(a² + b²). Dla działki ze współrzędnych błąd pola wynika z błędów położenia wszystkich punktów granicznych; programy liczą go z prawa przenoszenia błędów. Ważna intuicja: <b>błąd pola rośnie z obwodem</b>, a nie z polem. Wydłużona działka (np. 10 × 500 m) ma przy tym samym polu dużo większy błąd niż kwadratowa.</p>
<div class="ex"><b>Przykład.</b> Działka 30 × 50 m, punkty graniczne z błędem 0,10 m (I grupa). Szacunkowo m<sub>P</sub> ≈ 0,10·√(30² + 50²) ≈ 5,8 m². To pokazuje, dlaczego pole w ewidencji z dokładnością do 1 m² nie oznacza, że jest ono dokładne co do metra kwadratowego.</div>
<h3>Płaszczyzna odwzorowania a elipsoida</h3>
<p>Pole liczone ze współrzędnych PL-2000 jest polem na płaszczyźnie odwzorowania — zniekształconym skalą (przy południku osiowym ok. −154 ppm, czyli −1,5 m² na hektar, na krawędzi strefy podobnie w drugą stronę). Według rozporządzenia w sprawie ewidencji gruntów i budynków z 2021 r. pole ewidencyjne działki to pole fragmentu powierzchni elipsoidy GRS80: liczy się je ze współrzędnych PL-2000 i koryguje o poprawkę odwzorowawczą P = P<sub>o</sub> − P<sub>o</sub>(m² − 1), gdzie m to skala długości w przybliżonym środku ciężkości działki (§ 16 i załącznik nr 3). Pole wykazuje się z precyzją 0,0001 ha; działki, których pola nigdy nie obliczono z taką precyzją, mogą mieć zapis do 0,01 ha. Programy geodezyjne liczą to automatycznie, ale musisz wiedzieć, skąd biorą się różnice między polem „z mapy” a polem w rejestrze.</p>
<h3>Pole w ewidencji</h3>
<ul><li>podaje się w hektarach z 4 miejscami po przecinku (1 m²);</li><li>suma pól działek po podziale musi równać się polu działki przed podziałem — różnice z zaokrągleń i wyrównania pól rozdziela się według zasad z przepisów;</li><li>pole użytków i klasoużytków w działce sumuje się do pola działki;</li><li>pole „z aktu notarialnego” może różnić się od pola z nowego pomiaru — zmiana pola w ewidencji wymaga podstawy (np. dokumentacji z pomiaru granic) i jest istotna dla księgi wieczystej.</li></ul>
<div class="warnbox"><b>Pułapka w rozmowie z klientem.</b> „W akcie mam 1200 m², a pan mi zmierzył 1187” — różnica może wynikać ze starego pomiaru graficznego, innego układu, innej powierzchni odniesienia albo faktycznie innego przebiegu granic. Wyjaśnij, skąd wzięły się obie liczby, zanim klient uzna, że „geodeta ukradł 13 metrów”.</div>`,
quiz:[Q('Kwadrat 10 × 10 m ma wierzchołki (X, Y): (0,0), (10,0), (10,10), (0,10). Ile wynosi 2P ze wzoru Gaussa przy tej kolejności?',['+200','−200','+100','0'],0,'Na mapie (X w górę, Y w prawo) ta kolejność biegnie zgodnie z ruchem wskazówek zegara, więc suma jest dodatnia: 2P = 200, P = 100 m². Odwrotna kolejność dałaby −200.'),
Q('Działka ma pole 0,0870 ha. Ile to metrów kwadratowych?',['87 m²','870 m²','8700 m²','8,7 m²'],1,'0,0870·10 000 = 870 m².'),
Q('Dwie działki mają to samo pole 1 ha. Która ma większy błąd pola przy tym samym błędzie punktów granicznych?',['kwadratowa 100 × 100 m','wąska 20 × 500 m','obie tak samo','zależy od użytku'],1,'Błąd pola rośnie z długością obwodu, a wąska działka ma znacznie dłuższy obwód.'),
Q('Kiedy wzór Gaussa daje wynik błędny?',['gdy wierzchołków jest więcej niż 10','gdy boki wieloboku się przecinają','gdy współrzędne są duże','gdy działka nie jest prostokątem'],1,'Dla wieloboku samoprzecinającego się wzór liczy różnicę pól „pętli”, a nie pole.'),
Q('Co zakłada wzór Herona?',['znajomość współrzędnych','znajomość trzech boków trójkąta','znajomość kątów','znajomość wysokości'],1,'P = √(s(s − a)(s − b)(s − c)), s — połowa obwodu.')],
cards:[['Wzór Gaussa na pole','2P = Σ X<sub>i</sub>(Y<sub>i+1</sub> − Y<sub>i−1</sub>); kontrola 2P = Σ Y<sub>i</sub>(X<sub>i−1</sub> − X<sub>i+1</sub>).'],['Wzór Herona','P = √(s(s − a)(s − b)(s − c)), s = (a + b + c)/2.'],['Od czego zależy błąd pola działki?','Głównie od obwodu i błędu położenia punktów granicznych, a nie od samego pola.'],['Zapis pola w ewidencji','W hektarach z czterema miejscami po przecinku (dokładność 1 m²).'],['Zniekształcenie pola w PL-2000 przy południku osiowym','Ok. −154 ppm (ok. −1,5 m² na hektar).']]});
})();
