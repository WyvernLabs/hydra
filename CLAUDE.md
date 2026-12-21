# Hydra Webpanel

Projektgedächtnis für Claude Code. Alles, was hier steht, liest Claude bei jedem Chat in diesem Projekt.

## Worum geht es?
- Hydra: eigener Fork des Pterodactyl-Gamepanels (Basis: Panel v1.15.1, Wings v1.13.4, Tags `upstream-*`)
  mit vielen Addons (Mod-/Plugin-Manager, Modpack-Installer, Designer, Statusseite, Discord-Bot …).
- GitHub: https://github.com/WyvernLabs/hydra (Branch `main`).

## Verbundenes Projekt: Amphithere (Nachfolger)
- Pfad: `/srv/wyverndesk/projects/Amphithere`, Plan unter `docs/PLAN.md`.
- Kompletter Neubau in Rust, damit das Panel unabhängig von Pterodactyl und PHP wird. Hydra läuft bis zur Ablösung weiter.
- Hydra dient dort nur als Funktionsliste und Testquelle (Eggs), es wird kein Code übernommen.
- Hivemind: „Amphithere löst Hydra ab (Projektverbindung)“.

## Technik
- `panel/`: Laravel (PHP ≥ 8.2) + React/TypeScript/Tailwind (webpack, yarn).
- `wings/`: Go (Daemon für die Nodes).
- `installer/`: `panel-install.sh`, `wings-install.sh` (Debian/Ubuntu, bauen aus dem Quellordner).
- Frontend bauen: `cd panel && NODE_ENV=production ./node_modules/.bin/webpack --mode production`
- Wings bauen: `cd wings && make build VERSION=…`
- Git auf WyvernLab: Repo-Ordner gehört dem Panel-Benutzer → immer `git -c safe.directory='*' …`
  (die globale Git-Config unter /var/lib/wyverndesk-lab nicht ändern).
- Push zu GitHub per Deploy-Key (Schreibrecht): Key in `.git/deploy/id_ed25519`, eingerichtet über
  `core.sshCommand` in der Repo-Config, Remote `git@github.com:WyvernLabs/hydra.git`.
  Pfade in `-o UserKnownHostsFile=…` müssen wegen des Leerzeichens in doppelten Anführungszeichen stehen.

## Entwicklungsserver (31.56.45.75, Debian 13)
- Panel https://panel.wyvernlabs.porn und Node node.wyvernlabs.porn (Wings 8080, SFTP 2022) auf **einem** Server.
  Quelle `/root/hydra` (aus `git archive` hochgeladen), Updates mit `hydra-panel update` / `hydra-node update`.
- Installer nie aus einer Shell mit `umask 077` starten: Sonst sind `public/assets` für Caddy nicht lesbar und das
  Panel bleibt leer (Bundle kommt als text/html). Nach dem Installieren immer im Browser prüfen, nicht nur per HTTP-Status.

## Versionierung (Stellen, die bei jeder Version gleichzeitig angepasst werden)
- `panel/config/app.php`: `'version'` und `'build'` (Build = `git rev-list --count HEAD` des Release-Commits).
- `panel/resources/hydra/changelog.json`: neuer Eintrag oben (de/en, Typen new/improved/fixed/removed/security);
  muss zu app.php passen (NewsTest prüft das). Wird im Panel unter „Neuigkeiten“ angezeigt.
- `wings/system/const.go`: `var Version` – soll der Panel-Version entsprechen.
- `Release/Changelog.md`: gleicher Inhalt auf Deutsch mit Präfixen (new→NEW, improved→OPTIMIZED,
  fixed/security→FIXED, removed→REMOVED). Bestehende Einträge nie ändern.
- Release-Paket: `git archive --format=tar.gz --prefix=hydra/ -o Release/HydraPanel-X.Y.Z.tar.gz <commit>`
  (Format, das der Installer/README erwartet; Pakete sind per .gitignore vom Repo ausgeschlossen).
- Commit-Nachricht bisher: `Hydra X.Y.Z (Build N): Titel`.

## Regeln
- Antworten und Kommentare auf Deutsch.
