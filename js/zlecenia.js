/* Zlecenia: symulacje pracy geodety */
(()=>{const O=(t,go,ok,f)=>({t,go,ok,f});

/* kolejność opcji tasowana deterministycznie: najlepsza decyzja nie może stać zawsze na tej samej pozycji */
const mix=sc=>{Object.values(sc.steps).forEach(st=>{if(!st.o)return;let h=2166136261;for(const c of st.x)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;for(let i=st.o.length-1;i>0;i--){h=Math.imul(h^(h>>>13),1597334677)>>>0;const j=h%(i+1);[st.o[i],st.o[j]]=[st.o[j],st.o[i]]}});return sc};
const push=GEO.SC.push.bind(GEO.SC),SC={push:sc=>push(mix(sc))};
SC.push({id:'mdcp',t:'Mapa do celów projektowych',d:'Klient buduje dom i potrzebuje mapy dla projektanta. Od telefonu do mapy z klauzulą urzędową.',
intro:'Pracujesz w małej firmie geodezyjnej. Masz uprawnienia w zakresie 1. Dzwoni klient: kupił działkę pod Krakowem i potrzebuje mapy do projektu domu jednorodzinnego.',
start:'s1',les:['mapazas','zgloszenie','rtk','tachimetria'],steps:{
s1:{x:'Klient mówi: „Potrzebuję mapy do projektu. Projektant czeka, najlepiej na przyszły tydzień”. Co robisz?',o:[
 O('Pytasz o identyfikator działki, wymagania projektanta (zakres, przyłącza, drzewa) i umawiasz realny termin: 2–3 tygodnie, bo dochodzi weryfikacja w ośrodku','s2',1,'Termin zależy nie tylko od Ciebie: materiały z ośrodka, weryfikacja operatu (do 7 dni roboczych dla obszaru do 1 ha), poprawki. Lepiej obiecać realnie.'),
 O('Obiecujesz mapę w 5 dni','s2',0,'Sama weryfikacja może trwać do kilkunastu dni roboczych. Niedotrzymany termin to zła opinia i presja, która prowadzi do błędów.'),
 O('Jedziesz od razu mierzyć, a pracę zgłosisz potem','s1b',0,'Ustawa dopuszcza zgłoszenie do 5 dni roboczych po rozpoczęciu (art. 12 ust. 1a), ale bez materiałów z zasobu nie wiesz, gdzie jest osnowa, jakie są granice i co jest w GESUT. Pośpiech klienta tego nie zmieni.')]},
s1b:{x:'W terenie okazuje się, że nie wiesz, gdzie jest osnowa, a granice „pokazuje” klient palcem. Wracasz do biura.',o:[
 O('Zgłaszasz pracę, czekasz na materiały i planujesz pomiar od nowa','s2',.5,'Stracony dzień, ale teraz robisz to dobrze.'),
 O('Opracowujesz to, co pomierzyłeś, i zgłaszasz pracę z datą wsteczną','s2',0,'Fałszywa data rozpoczęcia w zgłoszeniu to poświadczenie nieprawdy, a i tak nie rozwiąże braku danych o osnowie i granicach.')]},
s2:{x:'Wypełniasz zgłoszenie. Przyłącza wody i prądu będą od drogi gminnej przed działką. Jaki obszar zgłaszasz?',o:[
 O('Działkę z pasem otoczenia, w tym fragment drogi z sieciami, do których projektant podłączy dom','s3',1,'Mapa musi pokazywać sieci, do których będą przyłącza, i dojazd.'),
 O('Tylko samą działkę','s3',.5,'Zabraknie sieci w drodze; potrzebne będzie zgłoszenie uzupełniające.'),
 O('Cały obręb, „na zapas”','s3',0,'Opłata zależy od obszaru, a materiały do niczego Ci się nie przydadzą.')]},
s3:{x:'Przychodzą materiały. Punkty graniczne działki pochodzą z digitalizacji starej mapy i <b>nie spełniają wymagań dokładnościowych</b>. W GESUT jest wodociąg w drodze; o gazociągu brak danych.',o:[
 O('W terenie szukasz znaków granicznych, mierzysz je i porównujesz z zasobem. Na mapie oznaczasz status danych o granicach i informujesz klienta, że przed projektowaniem blisko granicy warto je ustalić lub wznowić znaki','s4',1,'Projektant liczy odległości od granic. Musi wiedzieć, jak wiarygodna jest granica na mapie.'),
 O('Przenosisz granice z zasobu bez komentarza','s3b',0,'Projektant zaprojektuje budynek 4,00 m od granicy, która w terenie może przebiegać inaczej.'),
 O('Ustalasz granice z klientem, bez sąsiadów','s4',0,'To nie jest żadna procedura. Granic nie ustala się jednostronnie.')]},
s3b:{x:'Kilka miesięcy później geodeta tyczący budynek stwierdza, że granica z zasobu różni się od znaków w terenie o ponad 40 cm. Projekt trzeba poprawiać. Klient dzwoni z pretensjami.',o:[
 O('Przyznajesz błąd, mierzysz znaki, uzupełniasz mapę o informację o statusie granic i proponujesz klientowi wznowienie lub ustalenie granic','s4',.5,'Uczciwe wyjście z sytuacji, ale strata czasu i zaufania. Następnym razem opisuj status granic od razu.'),
 O('Mówisz, że granice są z zasobu, więc to nie Twój problem','s4',0,'Odpowiadasz za treść mapy, którą podpisujesz. Takie podejście kończy się skargą.')]},
s4:{x:'Pomiar. Najbliższy punkt osnowy szczegółowej jest 400 m od działki. Jak zakładasz osnowę pomiarową?',o:[
 O('GNSS RTK z sieci ASG-EUPOS; punkty osnowy pomiarowej mierzysz dwukrotnie, niezależnie, po ponownej inicjalizacji; kontrola na punkcie osnowy szczegółowej','s5',1,'Szybko i zgodnie ze standardem. Kontrola na punkcie osnowy potwierdza zgodność z układem.'),
 O('GNSS RTK, każdy punkt raz, bez kontroli','s5',0,'Bez niezależnej kontroli nie wykryjesz błędnego rozwiązania (fix na złej wartości).'),
 O('Ciąg poligonowy od punktów osnowy szczegółowej oddalonych o 2 km','s5',.5,'Poprawne, ale kosztowne. Przy dobrej widoczności nieba RTK z kontrolą wystarczy.')]},
s5:{x:'Mierzysz sytuację. W drodze jest studzienka kanalizacyjna, której nie ma w GESUT. Na sąsiedniej działce stoi szafka gazowa, a w GESUT nie ma gazociągu.',o:[
 O('Mierzysz widoczne elementy (właz, rzędne dna i kierunki wylotów, szafkę). Przewodów bez pomiaru nie dorysowujesz — informujesz klienta i ośrodek, zalecasz lokalizację sieci wykrywaczem przed projektem','s6',1,'Mapa pokazuje to, co pomierzono, z informacją o źródle danych. Domysły to fałszywe dane.'),
 O('Dorysowujesz gazociąg „na oko” od szafki do drogi','s5b',0,'To wprowadza fałszywe dane. Wykonawca może kopać tam, gdzie gazociągu „nie ma”.'),
 O('Pomijasz — skoro nie ma tego w GESUT','s6',0,'Projektant musi wiedzieć o widocznych elementach sieci. To, co widać w terenie, mierzy się.')]},
s5b:{x:'Przeglądasz szkic jeszcze raz i masz wątpliwości co do dorysowanego gazociągu.',o:[
 O('Usuwasz domysł; wracasz z lokalizatorem, wykrywasz przebieg, mierzysz i opisujesz sposób pozyskania danych','s6',1,'Dobrze. Dane z lokalizatora też mają swoją dokładność — opisz to.'),
 O('Zostawiasz, bo „chyba tak idzie”','s6',0,'Ryzyko uszkodzenia gazociągu przy wykopie bierzesz na siebie.')]},
s6:{x:'Działka ma spadek ok. 3 m w kierunku drogi, z wyraźną skarpą. Jak mierzysz rzeźbę?',o:[
 O('Pikiety w punktach charakterystycznych i na liniach nieciągłości (góra i dół skarpy), wysokości przy granicach, na drodze i na wjeździe; warstwice z modelu','s7',1,'Projektant potrzebuje wysokości do posadowienia budynku, wjazdu i odwodnienia.'),
 O('Cztery pikiety w narożnikach działki','s7',0,'Skarpa zniknie z mapy, a projekt może wymagać nieplanowanych robót ziemnych.'),
 O('Wysokości tylko z NMT z geoportalu','s7',.5,'NMT z lotniczego skaningu ma błąd rzędu decymetra i może być nieaktualny. Pomiar w terenie jest pewniejszy.')]},
s7:{x:'Przekazujesz operat. Ośrodek zwraca protokół weryfikacji: brak opisu kontroli osnowy pomiarowej w sprawozdaniu i błędny atrybut obiektu w pliku GML.',o:[
 O('Uzupełniasz sprawozdanie, poprawiasz plik i od razu przekazujesz poprawione wyniki','s8',1,'Typowa sytuacja. Uznajesz uchybienia, więc przekazujesz poprawki — ustawa daje na to 3 miesiące, potem praca jest uznana za zaniechaną (art. 12b ust. 7a–7b). Szybka poprawa to najkrótsza droga do klauzuli.'),
 O('Piszesz ostre pismo, że uwagi są bezzasadne','s8',0,'Uwagi są zasadne. Spór tylko wydłuży sprawę.'),
 O('Zmieniasz wyniki tak, żeby kontrola „wyszła”','s8',0,'Fałszowanie wyników to podstawa odpowiedzialności zawodowej i karnej.')]},
s8:{end:true,x:'Mapa przeszła weryfikację i ma klauzulę urzędową (albo Twoje oświadczenie o pozytywnej weryfikacji). Klient przekazuje ją projektantowi. <b>Wnioski:</b> realne terminy, właściwy obszar zgłoszenia, status granic na mapie, pomiar zamiast domysłów, kontrola osnowy, rzeźba zgodna z potrzebami projektu.'}}});

SC.push({id:'wznowienie',t:'Wznowienie znaków granicznych',d:'Klient twierdzi, że sąsiad stawia płot na jego gruncie. Procedura z art. 39 PGiK w praktyce.',
intro:'Masz uprawnienia w zakresie 2. Dzwoni pani Nowak: sąsiad zaczął stawiać ogrodzenie i jej zdaniem wchodzi na jej działkę. Chce, żeby „ktoś pokazał, gdzie jest granica”.',
start:'s1',les:['granice','zgloszenie'],steps:{
s1:{x:'Zgłaszasz pracę i dostajesz materiały. Punkty graniczne pochodzą z operatu podziału z 2006 r., pomierzone od osnowy; dane spełniają wymagania. Jaką procedurę wybierasz?',o:[
 O('Wznowienie znaków granicznych (art. 39 PGiK)','s2',1,'Przy wiarygodnych danych z zasobu wznowienie jest właściwe, szybkie i tańsze niż rozgraniczenie.'),
 O('Od razu kierujesz klientkę do rozgraniczenia u wójta','s2',.5,'Rozgraniczenie jest dłuższe i droższe. Przy wiarygodnych danych wystarczy wznowienie, a do rozgraniczenia dojdzie tylko przy sporze.'),
 O('Jedziesz, mierzysz i wbijasz paliki — bez zawiadamiania','s1b',0,'Czynności graniczne wymagają zawiadomienia stron. Bez tego protokół łatwo podważyć.')]},
s1b:{x:'Sąsiad widzi Cię w terenie i mówi, że nikt go nie zawiadomił, więc niczego nie uzna. Ma rację.',o:[
 O('Przerywasz, wracasz do biura i przygotowujesz zawiadomienia','s2',.5,'Dobrze, choć straciłeś dzień.'),
 O('Kończysz pomiar i sporządzasz protokół bez sąsiada','s2',0,'Taki protokół jest wadliwy.')]},
s2:{x:'Chcesz wykonać czynności w piątek; dziś jest poniedziałek. Z ewidencji wynika, że sąsiednia działka ma trzech współwłaścicieli.',o:[
 O('Przesuwasz termin tak, by zawiadomić wszystkich współwłaścicieli co najmniej 7 dni przed, listem za potwierdzeniem odbioru','s3',1,'Wezwanie za zwrotnym poświadczeniem odbioru, najpóźniej 7 dni przed terminem, do każdego zainteresowanego (art. 39 ust. 3 w zw. z art. 32 ust. 1).'),
 O('Dzwonisz do sąsiada i ustnie zawiadamiasz','s3',0,'Brak dowodu doręczenia i za krótki termin.'),
 O('Zawiadamiasz tylko sąsiada, który stawia płot','s2b',0,'Pozostali współwłaściciele też są stronami.')]},
s2b:{x:'Po czynnościach jeden ze współwłaścicieli sąsiedniej działki (mieszka za granicą) kwestionuje protokół, bo nie był zawiadomiony.',o:[
 O('Powtarzasz czynności z prawidłowym zawiadomieniem wszystkich','s3',.5,'Naprawione, ale kosztem czasu i pieniędzy.'),
 O('Uznajesz, że jeden zawiadomiony wystarczy','s3',0,'Nie wystarczy.')]},
s3:{x:'W terenie wykrywaczem metali odnajdujesz 3 z 4 znaków. Dwa są na swoim miejscu. Trzeci kamień jest przesunięty o kilkadziesiąt centymetrów względem współrzędnych z zasobu — obok widać ślady koparki.',o:[
 O('Stwierdzasz przesunięcie znaku, wznawiasz go w położeniu wynikającym z danych zasobu i opisujesz to w protokole','s4',1,'Dane z zasobu są wiarygodne. Przesunięty kamień nie zmienia granicy.'),
 O('Uznajesz położenie kamienia za prawidłowe','s4',0,'Kamień przesunięty przez koparkę nie jest dowodem przebiegu granicy, gdy dane w zasobie są wiarygodne.'),
 O('Przyjmujesz średnią z położenia kamienia i współrzędnych','s4',0,'Granica nie jest wynikiem uśredniania.')]},
s4:{x:'Jest piątek, godzina czynności. Sąsiad odebrał zawiadomienie, ale nie przyszedł i nie dał znać o żadnej przeszkodzie.',o:[
 O('Wykonujesz czynności i odnotowujesz w protokole jego niestawiennictwo','s5',1,'Nieusprawiedliwione niestawiennictwo prawidłowo zawiadomionej strony nie wstrzymuje czynności (art. 32 ust. 3). Gdyby usprawiedliwił nieobecność, musiałbyś wstrzymać czynności, najdłużej na miesiąc.'),
 O('Przekładasz czynności na inny termin','s5',.5,'Można, ale nie trzeba — i klientka zapłaci za kolejny wyjazd.')]},
s5:{x:'W trakcie pojawia się sąsiad: „Płot mojego ojca stał tu 30 lat, granica jest tam, gdzie płot”. Stary płot stoi ok. 60 cm w głąb działki pani Nowak.',o:[
 O('Spokojnie wyjaśniasz, na jakiej podstawie wznawiasz znaki, zapisujesz jego stanowisko w protokole i informujesz, że przy sporze o położenie znaków może wystąpić do sądu (art. 39 ust. 1 PGiK)','s6',1,'Geodeta nie rozstrzyga sporu o własność. Dokumentuje i wskazuje drogę.'),
 O('Dla świętego spokoju wznawiasz znak przy płocie','s6',0,'To niezgodne z danymi zasobu i poświadczałoby nieprawdę.'),
 O('Mówisz, że płot nie ma znaczenia, i prosisz, żeby odszedł','s6',0,'Masz rację co do procedury, ale eskalacja konfliktu nikomu nie pomoże, a jego stanowisko powinno być w protokole.')]},
s6:{x:'Kończysz czynności. Co przekazujesz?',o:[
 O('Protokół z podpisami obecnych i wzmianką o sprzeciwie, szkic, dowody doręczeń, operat do zasobu; klientce kopię protokołu','end',1,'Kompletna dokumentacja chroni Ciebie i strony.'),
 O('Protokół bez wzmianki o sprzeciwie sąsiada','end',0,'Pominięcie istotnej okoliczności to wada dokumentu.')]},
end:{end:true,x:'Znaki zostały wznowione. Sąsiad zapowiedział sprawę w sądzie — przy sporze o położenie znaków to jego droga (art. 39 ust. 1), a Twoja dokumentacja będzie jednym z dowodów. <b>Wnioski:</b> analiza wiarygodności danych przed wyborem procedury, zawiadomienie wszystkich stron za zwrotnym poświadczeniem odbioru najpóźniej 7 dni przed terminem, granica z danych, nie z płotu, spór dokumentuje się, a nie rozstrzyga.'}}});

SC.push({id:'podzial',t:'Podział działki dla dzieci',d:'Właściciel chce podzielić działkę na dwie budowlane. Plan, dostęp do drogi, granice, projekt, decyzja.',
intro:'Pan Kowalski ma działkę o powierzchni 0,2400 ha z domem przy drodze gminnej. Chce wydzielić tylną część dla córki. Dla terenu nie ma planu miejscowego.',
start:'s1',les:['podzialy','granice','kw','pole'],steps:{
s1:{x:'Pierwsza rozmowa. Od czego zaczynasz?',o:[
 O('Sprawdzasz księgę wieczystą (czy pan Kowalski jest jedynym właścicielem), ewidencję, warunki podziału bez planu (art. 94: brak sprzeczności z przepisami odrębnymi albo zgodność z decyzją WZ — pytasz o WZ, bo córka i tak będzie jej potrzebować do budowy) i dostęp do drogi','s2',1,'Bez planu podział jest możliwy, jeśli nie jest sprzeczny z przepisami odrębnymi albo jest zgodny z decyzją WZ (art. 94 ust. 1 UoGN). Wniosek muszą złożyć wszyscy współwłaściciele (art. 97 ust. 2).'),
 O('Od razu robisz projekt podziału','s1b',0,'Bez analizy stanu prawnego i planistycznego projekt może zostać zaopiniowany negatywnie.'),
 O('Mówisz, że przy działkach poniżej 0,3000 ha żadne przepisy nie obowiązują','s1b',0,'Odwrotnie: art. 92 wyłącza przepisy o podziałach tylko dla gruntów rolnych i leśnych, i to pod warunkiem, że nie powstają działki mniejsze niż 0,3000 ha ani nowe drogi (poza dojazdami rolniczymi). Działka z domem przy drodze gminnej podlega zwykłej procedurze.')]},
s1b:{x:'Wójt opiniuje wstępny projekt negatywnie: tylna działka nie ma zapewnionego dostępu do drogi publicznej (art. 93 ust. 3 UoGN). Do tego okazuje się, że według księgi współwłaścicielką jest też żona pana Kowalskiego.',o:[
 O('Projektujesz dojazd od nowa, a wniosek o podział podpiszą oboje współwłaściciele','s2',.5,'Stracone tygodnie i zażalenie albo nowy wniosek o opinię, ale sprawa wraca na właściwy tor.'),
 O('Składasz projekt jeszcze raz bez zmian','s2',0,'Opinia będzie taka sama.')]},
s2:{x:'Klient ma decyzję WZ dla nowego domu. Tylna działka nie będzie miała bezpośredniego dostępu do drogi gminnej.',o:[
 O('Projektujesz wydzielenie dojazdu jako drogi wewnętrznej albo przewidujesz ustanowienie służebności przejazdu przy przeniesieniu własności; sprawdzasz wymaganą szerokość dojazdu','s3',1,'Każda działka musi mieć dostęp do drogi publicznej — bezpośrednio lub przez drogę wewnętrzną albo służebność.'),
 O('„Córka dojedzie przez podwórko ojca” — bez formalności','s3',0,'Dostęp musi być zapewniony prawnie. Bez tego podział jest niedopuszczalny.')]},
s3:{x:'Dane o granicach zewnętrznych działki w zasobie nie spełniają wymagań (stara digitalizacja).',o:[
 O('Ustalasz przebieg granic zewnętrznych z udziałem właścicieli sąsiednich działek (zawiadomienia, protokół), a potem przyjmujesz je do podziału','s4',1,'Podział na niepewnych granicach przenosi błędy na nowe działki.'),
 O('Przyjmujesz granice z zasobu bez sprawdzania','s4',0,'Pole i kształt nowych działek mogą być błędne, a nabywca odziedziczy spór.')]},
s4:{x:'Pan Kowalski chce, żeby nowa działka miała dokładnie 0,1000 ha, z linią podziału równoległą do drogi. Działka jest nieregularnym czworobokiem.',o:[
 O('Liczysz położenie linii podziału ze współrzędnych (iteracyjnie lub analitycznie) i sprawdzasz, że suma pól nowych działek równa się polu całości','s5',1,'Tak działa narzędzie podziału w lekcji o podziałach. Kontrola sumy pól jest obowiązkowa.'),
 O('Dzielisz boki proporcjonalnie „na oko”','s5',0,'W nieregularnym czworoboku linia przez punkty podziału boków nie daje zadanego pola.')]},
s5:{x:'Kompletujesz dokumenty do wniosku o zatwierdzenie podziału.',o:[
 O('Tytuł prawny, wypis i kopia mapy ewidencyjnej, decyzja WZ, wstępny projekt z pozytywną opinią, protokół przyjęcia granic, wykaz zmian gruntowych, wykaz synchronizacyjny (jeśli oznaczenie działek w ewidencji i księdze się różni), mapa z projektem podziału przyjęta do zasobu','s6',1,'To komplet z art. 97 ust. 1a UoGN; dokumenty geodezyjne dołącza się po pozytywnej opinii i przyjęciu do zasobu (ust. 1b).'),
 O('Szkic odręczny i wypis z rejestru gruntów','s6',0,'Decyzja wymaga mapy z projektem podziału przyjętej do zasobu i wykazu zmian.')]},
s6:{x:'Decyzja zatwierdzająca podział jest ostateczna. Co dalej?',o:[
 O('Wyznaczasz i utrwalasz nowe punkty graniczne (z zawiadomieniem stron), operat do zasobu; informujesz klienta o aktualizacji ewidencji, wpisie do księgi wieczystej i możliwej opłacie adiacenckiej (gmina ma 3 lata)','end',1,'Komplet. Klient wie, czego się spodziewać.'),
 O('Uznajesz pracę za zakończoną','end',.5,'Bez wyznaczenia punktów w terenie nowa granica istnieje tylko na papierze.')]},
end:{end:true,x:'Działka córki istnieje w ewidencji, ma dostęp do drogi i może zostać przeniesiona aktem notarialnym. <b>Wnioski:</b> stan prawny i planistyczny najpierw, dostęp do drogi zapewniony prawnie, granice zewnętrzne pewne, projekt liczony ze współrzędnych z kontrolą, komplet dokumentów do decyzji.'}}});

SC.push({id:'tyczenie',t:'Tyczenie i inwentaryzacja budynku',d:'Budowa domu: wytyczenie przed wykopem, kontrola, ławy, dziennik budowy, a na koniec inwentaryzacja.',
intro:'Kierownik budowy dzwoni: „Koparka będzie jutro o siódmej, proszę wytyczyć budynek”. Dom ma wymiary 12,40 × 9,80 m, w odległości 4,00 m od granicy wschodniej.',
start:'s1',les:['budowlane','inzynieryjna','tachimetria','bledy'],steps:{
s1:{x:'Co robisz przed wyjazdem?',o:[
 O('Prosisz o projekt zagospodarowania działki i rzut parteru, sprawdzasz spójność wymiarów, pobierasz z ośrodka osnowę i punkty graniczne','s2',1,'Tyczenie zaczyna się od analizy projektu i danych z zasobu. Samego tyczenia budynku nie zgłasza się (art. 12c ust. 1 pkt 3 PGiK) — zgłosisz później inwentaryzację powykonawczą.'),
 O('Jedziesz z samym rzutem budynku','s2',0,'Bez projektu zagospodarowania nie wiesz, gdzie budynek ma stać względem granic.')]},
s2:{x:'Na projekcie zagospodarowania odległość od granicy to 4,00 m. Gdy liczysz ze współrzędnych granicy z zasobu, wychodzi 3,82 m — projekt powstał na mapie z inną granicą.',o:[
 O('Wstrzymujesz tyczenie i wyjaśniasz rozbieżność z projektantem i kierownikiem budowy na piśmie, zanim cokolwiek wytyczysz','s3',1,'Niespójność projektu trzeba rozstrzygnąć przed tyczeniem — za błąd w terenie odpowiada też geodeta.'),
 O('Tyczysz według współrzędnych z projektu, bez komentarza','s3',0,'Budynek stanie 3,82 m od granicy zamiast 4,00 m. To może naruszać przepisy o odległościach.'),
 O('Tyczysz „pośrodku”, 3,91 m','s3',0,'Kompromis bez podstawy — ani zgodny z projektem, ani z prawdziwą granicą.')]},
s3:{x:'Projektant potwierdził pismem: obowiązuje odległość 4,00 m od granicy z zasobu. Jesteś w terenie.',o:[
 O('Sprawdzasz osnowę i punkty graniczne w terenie, tyczysz biegunowo tachimetrem, punkty sprawdzasz z drugiego stanowiska','s4',1,'Kontrola osnowy i niezależna kontrola punktów to podstawa.'),
 O('Tyczysz RTK, każdy punkt raz','s4',.5,'Dla budynku lepiej tachimetrem z kontrolą; RTK bez kontroli może dać błąd kilku centymetrów.')]},
s4:{x:'Kontrola: przekątne powinny mieć po 15,81 m. Mierzysz taśmą 15,81 m i 15,86 m.',o:[
 O('Szukasz błędu (jeden narożnik jest przesunięty), poprawiasz i powtarzasz kontrolę','s5',1,'Różnica 5 cm na przekątnej to pomyłka, nie błąd przypadkowy.'),
 O('Akceptujesz — 5 cm to niewiele','s5',0,'Budynek będzie krzywy, a ściany prefabrykowane mogą nie pasować.')]},
s5:{x:'Narożniki są wytyczone poprawnie. Za chwilę koparka zacznie wykop.',o:[
 O('Przenosisz osie na ławy ciesielskie poza wykopem, zakładasz reper roboczy z rzędną ±0,00, wpisujesz wytyczenie do dziennika budowy i przekazujesz punkty kierownikowi protokołem','s6',1,'Punkty w obrysie znikną podczas wykopu, a ławy zostaną.'),
 O('Wbijasz paliki w narożnikach i odjeżdżasz','s6',0,'Koparka zniszczy paliki w pierwszej godzinie.')]},
s6:{x:'Pół roku później: dom stoi. Kierownik dzwoni na inwentaryzację — przyłącze wody zasypano tydzień temu.',o:[
 O('Mierzysz, co widoczne (zasuwa, wejście do budynku, studnia wodomierzowa), prosisz o odkrywki w punktach załamania lub lokalizujesz przewód i opisujesz w operacie sposób pozyskania danych','s7',1,'Dane muszą mieć opisane źródło i dokładność. Na przyszłość umawiaj pomiar w otwartym wykopie.'),
 O('Wrysowujesz przyłącze z projektu','s7',0,'Projekt to nie pomiar. Przyłącza często odbiegają od projektu.')]},
s7:{x:'Porównanie z projektem: budynek stoi 3,93 m od granicy zamiast 4,00 m (7 cm bliżej).',o:[
 O('Wykazujesz odchyłkę w dokumentacji i informujesz inwestora i kierownika budowy','end',1,'Inwentaryzacja pokazuje stan faktyczny. Ocena skutków należy do projektanta i organów.'),
 O('Korygujesz współrzędne, żeby wyszło 4,00 m','end',0,'Poświadczenie nieprawdy. Grozi odpowiedzialnością karną i zawodową.')]},
end:{end:true,x:'Inwentaryzacja jest w zasobie, inwestor składa zawiadomienie o zakończeniu budowy. <b>Wnioski:</b> analiza i wyjaśnienie projektu przed tyczeniem, kontrola przekątnych, ławy i dziennik budowy, pomiar przyłączy w wykopie, uczciwe wykazanie odchyłek.'}}});
})();
