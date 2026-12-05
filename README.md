# Sygnet PDF 0.2 (desktop)
Pełnoprawny program z menu, kartami (wiele dokumentów naraz), podpisami (rysowane / z obrazu / wpisane, biblioteka do 12),
edycją tekstu w miejscu, kolorami i czcionkami, zakreślaczem i natywnym oknem „Zapisz jako”. Działa offline.

## Skróty
Ctrl+O otwórz · Ctrl+S zapisz · Ctrl+Shift+S zapisz jako · Ctrl+W zamknij kartę · Ctrl+Tab następna karta · Ctrl+0/+/− powiększenie

## Uruchomienie z kodu
    npm install      # pobiera Electron i kopiuje biblioteki do src/vendor
    npm start

## Instalatory
Lokalnie na danym systemie:  `npm run dist`  (Windows .exe, macOS .dmg, Linux .AppImage/.deb; wynik w dist/)
Bez lokalnej budowy: wrzuć projekt na GitHub i uruchom workflow „Build installers”
(Actions → Build installers → Run workflow, albo wypchnij tag `v0.2.0`). Gotowe instalatory pobierzesz jako artefakty.

## Uwagi
- Podpisy są graficzne, nie kwalifikowane. Edycja tekstu zakrywa stary tekst, nie usuwa go z pliku (to nie redakcja).
- Bez podpisania kodu Windows (SmartScreen) i macOS (Apple Developer) pokażą ostrzeżenie przy pierwszym uruchomieniu.
- Licencja MIT – wpisz swoje imię i nazwisko w LICENSE i package.json. Biblioteki: patrz THIRD-PARTY.md.
