# ByteFlow 1.1.1

[English](README.md) · **Magyar**

Magyar és angol nyelvű, helyben futó Windows x64 lemezelemző és gyorsítótár-tisztító.
Az alkalmazás célja a tárhely feltérképezése és a korábban ellenőrzött,
kifejezetten támogatott gyorsítótárak kézi tisztítása.

## Újdonságok az 1.1-es verzióban

- Interaktív tárhelytérkép, kattintható útvonal, lista, előre és vissza gombok.
- Meghajtó vagy kijelölt helyi mappa vizsgálata. Nézetváltáskor nincs új lemezbejárás.
- HU/EN nyelvváltás a kijelölés megtartásával. A nyelvet a helyi adatbázis tárolja. Az 1.0-s beállítások és előzmények használhatók.
- A Nagy fájlok mérethatára új vizsgálat nélkül is állítható.
- Az Ajánlások nézet az újra letölthető gyorsítótárakat mutatja először. A sorrendet az egyes csoportokon belül a legalább 30 napos adatmennyiség, majd a teljes méret adja. Az érintett fájlokat a felhasználó jelöli ki és hagyja jóvá.
- Legfeljebb öt, legalább 60 napja változatlan telepítőt vagy archívumot mutatunk az aktuális Nagy fájlok listából, ha közvetlenül egy Downloads vagy Letöltések nevű mappában vannak. Ezekhez csak a Fájlkezelőt lehet megnyitni.

## A térkép adatai

A bejárás az almappák összesített méretét és a közvetlen fájlok méretét egymástól elkülönítve tárolja. Mappánként a 24 legnagyobb, legalább 1 MB-os közvetlen fájl kap egyedi nevet a térképen. A maradék közös tételként látszik. A nagyon kis csempéket a felület az ablakmérettől függően összevonja. Az elemek a Lista nézetben érhetők el. A nagyfájl-index minden mappához saját tartományt tart nyilván a bejárási sorrendből, így csak az aktuális részfából választja ki a legnagyobb tételeket.

Az alkalmazásban nincs automatikus törlés. A HU/EN váltó az alkalmazás feliratainak nyelvét módosítja. A fájlnevek megmaradnak, a Windows rendszerablakai a számítógép nyelvét követik.

## Hordozható kiadás

Csomagold ki a teljes ZIP-et, és indítsd a `ByteFlow.exe` fájlt.
A mellette lévő `runtime` mappa és a `qt.conf` a program része.
Normál felhasználóként futtasd. A kiadás nincs aláírva. A célrendszer
64 bites Windows 10 vagy Windows 11. A Windows-specifikus indítás és törlés
tesztelése a kiadás előkészítésekor nem volt elérhető.

## Fejlesztés PyCharmban

A külön forráscsomagot nyisd meg projektként. Használj 64 bites Python 3.13
virtuális környezetet. A következő parancsok a fejlesztői környezethez tartoznak.
A kész EXE használatához nincs szükség rájuk.

```powershell
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python main.py
```

A tesztek kizárólag ideiglenes tesztadatokkal dolgoznak. A tényleges Windows
törlési hívást ellenőrző teszt Windows alatt egyetlen saját mintafájlt töröl.
A többi rendszeren ez a teszt kimarad.

## Projektfelépítés

- `main.py` hozza létre a PySide6 ablakot, a privát Qt WebEngine-profilt és a helyi QWebChannel kapcsolatot.
- `core/scanner.py` iteratív os.scandir bejárást és memóriában tartott mappaindexet használ. Egyetlen részletes vizsgálatból működik a mappanézet és a nagy fájlok listája.
- `core/service.py` háttérszálon végezteti a vizsgálatokat és kezeli a megszakítást, a kijelölés érvényességét, a beállításokat és az utolsó 50 összesítést.
- `core/storage.py` a helyi meghajtókat, a támogatott mappákat és a Windows-fájlműveleteket kezeli.
- `layout.html`, `style.css`, `app.js` és `assets` adják a helyben összeállított felületet. A `bridge.js` JSON-üzeneteket küld a Python-motornak. Nincs nyitott HTTP-port.
- `map.js` és `map.css` kezelik az arányos térképet, az interakciókat és a listát. A `language.js` tartalmazza a nyelvi segédfüggvényeket. A `tips.js` rangsorolja a javaslatokat.
- `demo.js` kizárólag a mintanézethez tartozik. Az asztali alkalmazás nem tölti be.
- `launcher.c` rövid, grafikus indítóprogram a mellékelt Python DLL-hez. A program üzleti logikája Pythonban van. Az indító nem igényel telepített fordítót.
- `build.py` az alkalmazást és a szükséges Windows-függőségeket hordozható ZIP-be csomagolja.

## Működés és korlátok

A gyors vizsgálat a Windows felhasználói Temp gyökerének régi .tmp fájljait,
a támogatott Chromium-böngészők alapértelmezett profiljának gyorsítótárát,
a Discord, Slack, VS Code, DirectX, NVIDIA, AMD, pip, npm és bizonyos Visual
Studio projektek ismert gyorsítótárait ellenőrzi. Az ellenőrzött helyek pontos
listáját a `targets()` függvény tartalmazza. Másodlagos meghajtón ezekből
gyakran nincs találat. A .nuget csomagtár, a Windows-frissítések, a játékmentések
és a letöltések nem szerepelnek a törlési listán.

Kijelölni teljes forrásokat lehet. A felület sorszámokat küld, tetszőleges
útvonalat nem adhat át törlésre. A végleges törlés előtt a program ellenőrzi
a mért fájl adatait és a Windows által megnyitott fájl azonosítóját. Átirányítás,
többszörös hard link, módosulás, foglalt fájl vagy eltérés esetén kihagyja az elemet.
A törléshez külön megerősítés kell. A Lomtár nem vesz részt a műveletben.

A részletes nézet mappánként legfeljebb 200 nagy fájlt listáz. A méretek
logikai fájlméretek, 1024-es váltószámmal. A hard linkek a részletes
nézetben többször szerepelhetnek. A hozzáférési korlátok, tömörítés és más
programok műveletei miatt a mappaméretek összege eltérhet a foglalt helytől.
Az új elemzés a legutóbb kiválasztott mappából vagy a meghajtó gyökeréből indul. A keresés a megjelenített
találati listára vonatkozik. A mappaindex kilépéskor elvész.

A `%LOCALAPPDATA%\ByteFlow` mappában található SQLite-adatbázis az
összesítéseket és beállításokat őrzi. Az esetleges hibák helyi naplója
útvonalakat is tartalmazhat. A program a vizsgálati adatokat nem küldi el.

## Újracsomagolás fejlesztőknek

A forráscsomagból dolgozz. A csomagoláshoz Zig 0.14.1 (zig cc) és pefile
szükséges. A build letölti az embeddelhető CPython 3.13.12 x64 csomagot
és a PySide6 6.10.2 Windows-kerekeket. Első alkalommal internet kell a buildhez.
Az eredmény a build könyvtárban lesz. Új build előtt helyezd át az előző
kimeneti mappát, vagy állíts be másik BYTEFLOW_WORK könyvtárat.

```powershell
python -m pip install pefile
python build.py
```

## Összetevők

A CPython licencét a kiadás runtime/LICENSE.txt fájlja tartalmazza.
Az Inter betűtípus és a dinamikusan betöltött Qt és PySide komponensek
licencszövegei a licenses könyvtárban találhatók. A csomagban szereplő
Qt komponensek külön fájlként cserélhetők. A Qt 6.10.2 és a Qt for Python
forrásai elérhetők a [Qt archívumában](https://download.qt.io/archive/qt/6.10/6.10.2/submodules/)
és a [Qt for Python tárában](https://code.qt.io/cgit/pyside/pyside-setup.git/?h=v6.10.2).
A Qt WebEngine a Chromium összetevőit is használja.

