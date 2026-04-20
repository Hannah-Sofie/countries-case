# Countries Case

En nettside som viser 10 tilfeldige land hentet fra et eksternt API. Bygget som en case-oppgave for Akademiet / Bit for Bit.

## Om prosjektet

Applikasjonen består av to deler:

- **Klient** — en React-app (Vite) som viser landene og lar brukeren hente nye.
- **Server** — en liten Express-server som fungerer som en proxy mot det eksterne API-et.

Grunnen til at det er en server i mellom er at API-nøkkelen ikke skal være synlig for brukeren. Klienten snakker kun med den lokale serveren, og serveren legger på API-nøkkelen før forespørselen sendes videre til det eksterne API-et.

## Teknologier

- **React 19** + **Vite** (klient)
- **Node.js** + **Express** (server)
- **Vanilla CSS** for styling
- **dotenv** for håndtering av miljøvariabler

## Funksjonalitet

- Viser 10 tilfeldige land med flagg, navn, hovedstad, kontinent og befolkning
- Knapp for å hente nye land
- Loading-tilstand mens data hentes
- Feilmelding hvis noe går galt
- Responsiv layout som tilpasser seg skjermstørrelse

## Mappestruktur

```
countries-case/
├── client/          # React-app (Vite)
│   ├── src/
│   │   ├── App.jsx      # Hovedkomponenten
│   │   ├── App.css      # Styling
│   │   └── main.jsx     # Inngangspunkt
│   └── package.json
└── server/          # Express-server
    ├── server.js        # Serverkoden
    ├── .env             # API-nøkkel (ikke med i Git)
    └── package.json
```

## Oppsett

### 1. Klon repoet

```bash
git clone https://github.com/Hannah-Sofie/countries-case.git
cd countries-case
```

### 2. Opprett `.env`-fil for serveren

I `server/`-mappen må du lage en `.env`-fil med følgende innhold:

```
COUNTRIES_API_KEY=din_api_nøkkel_her
COUNTRIES_API_URL=https://case.bitforbit.dev/api/v1/countries
```

### 3. Installer avhengigheter

```bash
# Installer server-avhengigheter
cd server
npm install

# Installer klient-avhengigheter
cd ../client
npm install
```

## Kjøre applikasjonen

Du må starte både server og klient i hver sin terminal.

### Start serveren

```bash
cd server
npm start
```

Serveren kjører på `http://localhost:3001`.

### Start klienten

```bash
cd client
npm run dev
```

Klienten kjører på `http://localhost:5173` (eller en annen port hvis den er opptatt).

Åpne URL-en i nettleseren for å se appen.

## API-endepunkt

Serveren eksponerer ett endepunkt:

- `GET /api/countries` — returnerer 10 tilfeldige land fra det eksterne API-et

## Sikkerhet

- API-nøkkelen ligger kun i `server/.env` og er ekskludert fra Git via `.gitignore`
- Klienten har ingen tilgang til nøkkelen — all kommunikasjon med det eksterne API-et går gjennom serveren
