# Övervakning till Discord

`.github/workflows/monitor.yml` kör `scripts/monitor.js` och skickar nytt till en Discord-kanal. Allt körs i GitHub Actions. Kortet självt påverkas inte och samlar inte in något från användarna.

## Vad som skickas

| Händelse | Källa | Hur snabbt |
|---|---|---|
| Felrapporter och andra ärenden | Issues | Direkt |
| Kommentarer på ärenden och pull requests | GitHub | Direkt |
| Kontroller som misslyckas | Build check, HACS validation | Direkt |
| Pull requests, kodkommentarer, CodeQL-varningar | GitHub | Inom ungefär en timme |
| Svar i forumtråden | Home Assistant Community | Inom ungefär 6 timmar |
| Omnämnanden | HA-forumet, andras ärenden på GitHub, Hacker News, Lemmy, Google Nyheter, Bing | Inom ungefär 6 timmar |

"Direkt" betyder någon minut. GitHubs schema kan bli försenat.

Dina egna ärenden, kommentarer och sidor skickas inte.

**📰 Omnämnande** pekar säkert på det här kortet. **🔎 Möjligt omnämnande** har rätt namn, men andra kort heter likadant, till exempel `RazManSource/splitflap-card`.

Varje sak skickas en gång. Meddelanden tas bort från Discord efter 14 dagar.

## Kom igång

1. Discord: kanalens inställningar → **Integrationer** → **Webhooks** → **Ny webhook** → **Kopiera webhook-URL**.
2. GitHub: repots **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Namn: `DISCORD_WEBHOOK_URL`. Klistra in adressen.
3. **Actions** → **Monitor** → **Run workflow**. I Discord kommer "Övervakningen är igång".

Adressen är en hemlighet: den som har den kan skriva i kanalen. Lägg den aldrig i en fil, ett ärende eller en chatt. Har den läckt, radera webhooken i Discord och skapa en ny.

## Bredare bevakning (valfritt)

Reddit och GitHubs kodsökning nekar anrop från GitHub Actions (testat 2026-12-30), och YouTube kräver en egen nyckel. De bevakas därför inte direkt. Google Alerts kan täcka en del av det, och även bloggar.

1. Skapa en alert på `"ha-split-flap-card"` och en på `"split-flap card" "home assistant"` på [google.com/alerts](https://www.google.com/alerts). Välj **Leverera till: RSS-flöde**.
2. Kopiera flödenas adresser.
3. GitHub: **Settings** → **Secrets and variables** → **Actions** → **Variables** → **New repository variable**. Namn: `MONITOR_FEEDS`. En adress per rad.

## Felsökning

| Symptom | Orsak | Åtgärd |
|---|---|---|
| Inget kommer till Discord | Hemligheten saknas | Körningen i Actions visar en varning. Gör steg 2 ovan |
| `Discord svarade HTTP 404` | Webhooken är raderad i Discord | Skapa en ny och byt hemligheten |
| "… svarar inte" i Discord | En sajt blockerar eller har bytt adress | Övriga källor fungerar. Se felkoden i loggen |
| "Övervakningen pausas snart av GitHub" | 60 dagar utan aktivitet stänger av schemat | Ändra något i repot eller aktivera flödet under Actions |
| "Övervakningen är igång" kommer igen | Minnet i GitHubs cache har rensats | Ingen åtgärd. Det senaste dygnets händelser kan komma en gång till |

## Ändra och testa

En pull request som ändrar övervakningen kör en testrunda mot de riktiga källorna utan att skicka något. Resultatet per källa står i loggen för jobbet `monitor`.
