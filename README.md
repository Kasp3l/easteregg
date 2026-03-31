# Astro Mug Lab (standalone)

Minimalna statyczna stronka z notatnikiem mikropomysłów i ukrytym trybem „rezonansu”. Zawartość w `public/` – działa bez buildów.

## Szybki start
```bash
cd public
python3 -m http.server 8080
# lub
php -S localhost:8080
```
Wejdź na `http://localhost:8080`.

## Funkcje
- Notatnik pomysłów zapisany w `localStorage` (dodawanie/usuwanie, licznik, ostatni czas).
- Losowe inspiracje do podstawienia w polu.
- Dyskretny tryb „rezonansu” (easter egg) wywoływany tylko ukrytymi interakcjami.

## Struktura
- `public/index.html` – layout i treść.
- `public/style.css` – styl ciemnego motywu z animacjami.
- `public/script.js` – logika notatnika i ukrytych efektów.

## Licencja
Brak dołączonej licencji – dostosuj wedle potrzeb.

