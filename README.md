# Zadaci – To-Do lista (Firebase)

Seminarski rad br. 3 – Softversko inženjerstvo, 4. razred (IT smjer).

## Opis
Web aplikacija (HTML + CSS + vanilla JavaScript) za vođenje liste zadataka.
Korisnik se prijavljuje putem **Google računa** (Firebase Authentication), a opcionalno i putem **Facebooka**.
Nakon prijave vidi svoje ime, email i fotografiju, može dodavati, označavati kao završene, filtrirati i brisati zadatke.
Zadaci se spremaju u **Cloud Firestore** i vidljivi su samo vlasniku.

## Funkcionalnosti
- Prijava putem Googlea (+ Facebook, opcionalno) i odjava
- Prikaz imena, emaila i avatara
- Zaštićeni dio aplikacije (lista zadataka) vidljiv samo prijavljenima
- Dodavanje, označavanje, brisanje zadataka, filteri (Svi / Aktivni / Završeni)
- Responzivan dizajn, podrška za tamni način rada

## Pokretanje
1. Na https://console.firebase.google.com napravi projekat i dodaj **Web app**.
2. **Authentication → Sign-in method** → uključi **Google** (i Facebook, ako ga koristiš).
3. **Authentication → Settings → Authorized domains** → dodaj `localhost` i `TVOJ_USERNAME.github.io`.
4. **Firestore Database** → Create database, zatim u kartici *Rules* zalijepi sadržaj `firestore.rules`.
5. U `app.js` zamijeni `firebaseConfig` svojim podacima.
6. Pokreni lokalno (ne otvaraj file:// direktno, jer moduli to ne podržavaju):
   ```bash
   python -m http.server 8000
   ```
   pa otvori http://localhost:8000

## Hosting
- **Firebase Hosting:** `npm i -g firebase-tools`, `firebase login`, `firebase init hosting`, `firebase deploy`
- ili **GitHub Pages:** Settings → Pages → Branch `main` / root.

## Live verzija
https://TVOJ_LINK_OVDJE

## Struktura
- `index.html` – struktura stranice
- `style.css` – izgled
- `app.js` – Firebase Auth + Firestore logika
- `firestore.rules` – sigurnosna pravila baze

Napomena: `apiKey` u Firebase konfiguraciji nije tajna za web aplikacije; podatke štite Firestore pravila.
