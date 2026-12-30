# Kunskapsbank: CI, pull requests och releaser

## Arbetsflöde för varje ändring

1. Uppdatera `main`: `git switch main && git pull`
2. Skapa en gren: `git switch -c fix/kort-beskrivning`
3. Ändra i `ha-split-flap-card.js` och kopiera:
   ```bash
   cp ha-split-flap-card.js src/
   cp ha-split-flap-card.js dist/
   ```
4. Testa: `npm run check && npm test`
5. Committa, pusha och öppna en pull request mot `main`.
6. Vänta på gröna kontroller, testa i Home Assistant och merga.
7. Ta bort grenen.

I GitHubs webbgränssnitt: välj **Create a new branch for this commit and start a pull request** i stället för att spara direkt på `main`.

## Kontrollerna

| Kontroll | Fil | Vad den gör |
|---|---|---|
| Build check | `.github/workflows/build.yml` | Syntax, identiska kopior och tester |
| HACS validation | `.github/workflows/hacs-validation.yml` | HACS krav på repot |
| CodeQL | Inställd under Settings → Code security | Säkerhetsanalys |
| Monitor | `.github/workflows/monitor.yml` | Ingen kontroll: skickar händelser till Discord, se [monitoring.md](monitoring.md) |

## Felsökning

| Symptom | Orsak | Åtgärd |
|---|---|---|
| Samma fel rapporteras flera gånger | Flera arbetsflöden gör samma sak, eller körs på både push och PR | En fil per kontroll, push bara på `main` |
| "This branch has conflicts" | Grenen har halkat efter `main` | Är ändringen redan i `main`: stäng PR:en. Annars: `git merge origin/main`, lös konflikterna och testa igen |
| `cmp` misslyckas | En kopia av kortet har inte uppdaterats | Kopiera rotfilen till `src/` och `dist/` |
| `Invalid regular expression flags` | Syntaxfel i JavaScript | Kör `npm run check` före push |
| HACS: "does not have images in the Readme file" | README saknar bild | Behåll minst en bild i `README.md` |
| CodeQL: "DOM text reinterpreted as HTML" | Text sätts in som HTML | Använd `textContent` eller `style.setProperty`, eller escapa värdet |
| Rapportknappen öppnar ett tomt formulär | Namnen i `_issueUrl()` stämmer inte med fältens `id` i `1-bug-report.yml` | Ändra båda. `tests/report.test.js` kontrollerar det |
| Etikett sätts inte på nya ärenden | Etiketten finns i mallen men inte i repot | Använd bara etiketter som finns under Issues → Labels |
| Arbetsflöde visas som "disabled" | GitHub stänger av schemalagda flöden efter 60 dagar utan aktivitet | Behövs det: aktivera under Actions. Annars: ta bort filen |

## Skydda main (görs en gång)

Settings → Rules → Rulesets → New branch ruleset:

1. Enforcement status: **Active**
2. Target branches: **Include default branch**
3. Slå på **Require a pull request before merging** (0 godkännanden om du arbetar ensam).
4. Slå på **Require status checks to pass** och lägg till `syntax-check` och `Validate HACS plugin`.
5. Slå på **Block force pushes**.

## Release

Uppdateringsrutan i Home Assistant visar texten i GitHub-releasen. En tagg utan release och en ändring i `CHANGELOG.md` räcker inte.

Före release, i en PR:

1. Höj versionen i `package.json` och i `SPLIT_FLAP_CARD_VERSION`, och kopiera kortfilen till `src/` och `dist/`.
2. Skriv `docs/releases/vX.Y.Z.md` enligt mallen nedan.
3. Uppdatera `CHANGELOG.md` samt versionsraden i `README.md` och `info.md`. README visas på kortets sida i Home Assistant.

Efter merge: Releases → Draft a new release, tagg `vX.Y.Z` mot `main`, klistra in filens innehåll och publicera. Tagga bara en commit där alla kontroller är gröna.

```markdown
# Split-Flap Card vX.Y.Z

## Nytt
- Vad användaren kan göra nu

## Rättat
- Vilket problem som är löst

## Att göra efter uppdatering
- Ladda om dashboarden
```

Ny version syns inte direkt: egna repon kontrolleras ungefär var 48:e timme. Öppna kortets sida, meny (⋮) → **Update information**. Se [dokumentationen](https://www.home-assistant.io/integrations/marketplace/).

## AI-agenter

Instruktionen finns i [`AGENTS.md`](../AGENTS.md) (`CLAUDE.md` pekar dit). Läser din agent inte filen automatiskt, skicka detta först:

```text
Läs AGENTS.md och docs/ci-guide.md i ph13t0n/ha-split-flap-card och följ dem.
Uppgift: <beskriv vad du vill ha gjort>
Klart när: PR mot main är öppen, alla kontroller är gröna och du har redovisat vad jag behöver testa i Home Assistant.
```
