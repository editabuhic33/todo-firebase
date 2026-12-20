# To-Do lista (Firebase)

Treći seminarski rad iz predmeta Softversko inženjerstvo, 4. razred gimnazije (IT smjer).
Profesor: Admir Demir

## Kratak opis projekta
Za ovaj seminarski rad napravila sam web aplikaciju To-Do lista. Napisana je u HTML-u, CSS-u i običnom JavaScriptu (bez frameworka), a koristi Firebase.

Korisnik se prijavljuje preko svog Google računa (Firebase Authentication). Nakon prijave vidi svoje ime, email i profilnu sliku i može se odjaviti. Prijavljeni korisnik može:
- dodati novi zadatak
- označiti zadatak kao završen
- obrisati zadatak
- filtrirati zadatke (svi, aktivni, završeni)
- obrisati sve završene zadatke odjednom

Zadaci se spremaju u Firestore bazu podataka, a svaki korisnik vidi samo svoje zadatke. Lista zadataka je zaštićeni dio aplikacije i vidljiva je tek nakon prijave. Aplikacija je prilagođena i za mobilne uređaje.

Dodala sam i prijavu preko Facebooka u kodu (opcionalni dio zadatka), ali za nju je potrebno u Firebase konzoli unijeti Facebook App ID i Secret.

## Kako pokrenuti
1. Preuzmi ili kloniraj repozitorij.
2. Aplikaciju je potrebno otvoriti preko lokalnog servera, a ne dvoklikom na `index.html`, jer JavaScript moduli i Google prijava ne rade preko `file://`. Može se koristiti ekstenzija **Live Server** u VS Code-u (desni klik na `index.html`, pa "Open with Live Server"), ili naredba `python -m http.server 8000` pa otvoriti `http://localhost:8000`.
3. Za vlastiti Firebase projekt potrebno je:
   - u Firebase konzoli napraviti projekt i dodati Web aplikaciju
   - u Authentication, Sign-in method, uključiti Google
   - napraviti Firestore bazu i u Rules zalijepiti sadržaj datoteke `firestore.rules`
   - u Authentication, Settings, Authorized domains dodati `localhost` i `editabuhic33.github.io`
   - u `app.js` upisati svoj `firebaseConfig`

## Link na live verziju
https://editabuhic33.github.io/todo-firebase/

## Struktura projekta
- `index.html` - struktura stranice
- `style.css` - izgled aplikacije
- `app.js` - prijava (Firebase Auth) i rad sa zadacima (Firestore)
- `firestore.rules` - pravila baze, svako čita i piše samo svoje zadatke
- `firebase.json` - postavke za Firebase Hosting

## Autor
Edita Buhić
