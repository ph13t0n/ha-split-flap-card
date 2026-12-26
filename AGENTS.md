# Instruktion till AI-agenter

Du arbetar i `ph13t0n/ha-split-flap-card`, ett Lovelace-kort för Home Assistant som distribueras via HACS. Svara på svenska. Målet är att samma fel aldrig ska behöva rättas två gånger.

## Innan du ändrar något

1. Läs `docs/ci-guide.md` och `docs/development.md`.
2. Hämta senaste `main`. Lista öppna pull requests och senaste körningarna i Actions.
3. Finns en öppen PR eller gren för samma sak? Säg det och fråga innan du skapar en ny.

## När du ändrar

- Skapa en gren från aktuell `main` (`fix/…`, `feature/…`, `docs/…`). Pusha aldrig direkt till `main`.
- En PR gör en sak. Håll den liten och kortlivad.
- `ha-split-flap-card.js`, `src/ha-split-flap-card.js` och `dist/ha-split-flap-card.js` ska vara identiska. Ändra i roten och kopiera till de andra två.
- Lägg inte till canary-filer eller andra kopior av kortet.
- Behåll bakåtkompatibilitet för befintlig YAML.
- En ny version ska alltid ha releasetext i `docs/releases/`, skriven för användaren, enligt avsnittet Release i `docs/ci-guide.md`.
- Lägg inte till ett nytt arbetsflöde om en befintlig kontroll kan utökas.

## Innan du säger att du är klar

1. Kör `npm run check` och `npm test`.
2. Kör `cmp` mellan rotfilen och de två kopiorna.
3. Öppna en PR mot `main` och vänta tills alla kontroller är klara.
4. Kontrollera att PR:en saknar konflikter och nya CodeQL-varningar.
5. Redovisa vad som är verifierat, vad som inte är det och vad som måste testas i Home Assistant.

## Om något går fel

- Läs den faktiska loggen och hitta grundorsaken innan du ändrar.
- Stäng aldrig av en kontroll eller ett test för att få grönt.
- Har samma fel hänt förut: lägg till en automatisk kontroll och en rad i felsökningstabellen i `docs/ci-guide.md`.

## Fråga först

Fråga innan du mergar, taggar, släpper en version, raderar filer eller grenar, eller ändrar inställningar i repot.
