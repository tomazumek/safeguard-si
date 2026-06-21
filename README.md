# SafeGuard SI

Next.js aplikacija za zgodnje zaznavanje pozarov, dima, poplav in kasneje tudi dronov.

Produkcijska domena: `safeguard.tomo.si`

## Prva verzija

- Dashboard z operativnim pregledom
- Testni prikaz RTSP kamere
- Seznam kamer
- Evidenca dogodkov
- Galerija slik
- Admin prijava, pripravljena za Supabase Auth

## Tehnologije

- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- Vercel

## Lokalni zagon

```bash
npm install
npm run dev
```

Aplikacija bo privzeto dostopna na `http://localhost:3000`.

## Supabase

1. V Supabase ustvarite nov projekt.
2. V `Project Settings > API` kopirajte `Project URL` in `anon public` ključ.
3. Lokalno ustvarite `.env.local` po vzoru `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

4. Enaki spremenljivki dodajte tudi v Vercel pod `Project Settings > Environment Variables`.

Datoteka `src/lib/supabase.ts` ze pripravi klienta, ko sta obe spremenljivki nastavljeni.

## Pripravljena struktura modulov

```text
src/modules/ai-smoke
src/modules/ai-fire
src/modules/ai-drones
src/modules/water-sensors
src/modules/push-notifications
```

Ti moduli so trenutno rezervirane integracijske tocke za AI zaznavanje, ESP32 senzorje in push obvestila.

## Povezava poddomene safeguard.tomo.si na Vercel

1. Projekt objavite na Vercel.
2. V Vercel odprite `Project Settings > Domains`.
3. Dodajte domeno `safeguard.tomo.si`.
4. Vercel bo prikazal zahtevan DNS zapis. Za poddomeno je najpogostejsi zapis:

```text
Type: CNAME
Name: safeguard
Value: cname.vercel-dns.com
```

5. Ta DNS zapis dodajte pri ponudniku DNS za domeno `tomo.si`.
6. Pocakajte na propagacijo DNS. Obicajno traja nekaj minut, lahko pa tudi dlje.
7. Ko Vercel prikaze status `Valid Configuration`, bo aplikacija dosegljiva na `https://safeguard.tomo.si`.

Ce DNS ponudnik zahteva FQDN obliko, uporabite:

```text
safeguard.tomo.si CNAME cname.vercel-dns.com
```

## RTSP opomba

Brskalniki RTSP pretoka ne predvajajo neposredno. Za produkcijo je priporocena pretvorba RTSP v HLS ali WebRTC prek varnega medijskega streznika, npr. go2rtc, MediaMTX ali namenski VMS.
