# Changelog

## Version 1.12.3
- [ FIXED ] Startseite und Admin > Users brachen mit einem Fehler ab, wenn in der .env „DB_CONNECTION=mariadb“ oder „DB_STRICT_MODE=true“ stand. Das Panel setzt den SQL-Modus jetzt immer selbst

## Version 1.12.2
- [ FIXED ] Datenbank einrichten: Brach ab („Access denied for user 'hydra'@'localhost'“), wenn Panel und Node auf demselben Server laufen. Die Node nutzt jetzt den eigenen Datenbank-Benutzer „hydra_node“

## Version 1.12.1
- [ FIXED ] Dateimanager: Bei vollem Speicherplatz erscheint beim Hochladen eine deutsche Meldung mit Hinweis auf den Papierkorb, dessen Dateien weiter mitzählen
- [ FIXED ] Dateimanager: Zu große Dateien werden mit einer übersetzten Meldung abgelehnt
- [ FIXED ] Transferliste: Fertige und fehlgeschlagene Uploads zeigen nicht mehr „Wird hochgeladen“ an
- [ OPTIMIZED ] Uploads: Scheitert ein Teil eines großen Uploads, werden die übrigen Teile sofort abgebrochen

## Version 1.12.0
- [ NEW ] Dateimanager: Umschalter zwischen IDE-Ansicht und Listenansicht (wird pro Browser gemerkt)
- [ NEW ] Listenansicht: Ordner und Dateien in einer Tabelle wie im klassischen Dateibrowser, geöffnete Dateien im Editor über die volle Breite
- [ NEW ] Listenansicht: mehrere Ordner und Dateien mit STRG/⌘-Klick, Shift-Klick oder Checkboxen auswählen und gemeinsam ausschneiden, verschieben, packen oder löschen

## Version 1.11.1
- [ FIXED ] Wings meldete seit Version 1.8.0 noch „1.7.0“. Wings und Panel zeigen jetzt dieselbe Versionsnummer, dafür muss die Node aktualisiert werden.

## Version 1.11.0
- [ NEW ] Einstellungen > Domain: Die Adresse des Panels mit einem Klick ändern. Caddy, HTTPS-Zertifikat, .env, phpMyAdmin und alle Nodes werden umgestellt; die bisherige Domain kann auf die neue weiterleiten. Vorher wird geprüft, ob die Domain auf den Server zeigt, Weiterleitungen lassen sich später wieder entfernen. Eigene Rechte „Domain ansehen“ und „Domain ändern“.
- [ NEW ] Installer: neuer Befehl „hydra-panel domain --domain <domain> [--redirect-old]“ für denselben Wechsel auf dem Server.
- [ OPTIMIZED ] Wings übernimmt eine neue Panel-Adresse ohne Neustart (Konsole, Uploads und Rückmeldungen ans Panel laufen sofort über die neue Domain). Dafür muss die Node aktualisiert sein.

## Version 1.10.0
- [ NEW ] Addon Mods: Mods für Fabric-, Forge-, NeoForge- und Quilt-Server von Modrinth und CurseForge suchen, installieren, aktualisieren, deaktivieren und löschen. Seitenleiste mit Kategorien (Abenteuer, Optimierung, Technik …), Minecraft-Version und Mod-Loader, der Loader wird automatisch erkannt. Benötigte Abhängigkeiten wie die Fabric API werden mitinstalliert, reine Client-Mods ausgeblendet. Eigene Rechte-Gruppe „Mods“ für Subuser.
- [ NEW ] Addon Modpack-Installer: Modpacks von Modrinth und CurseForge mit einem Klick installieren. Das Panel installiert die Minecraft-Version und den Mod-Loader in genau der Version, die das Pack braucht, samt passendem Java-Image, danach Configs und Mods. Vorhandene Dateien lassen sich löschen, als Spielprofil behalten oder bei Updates samt Welt behalten. Fortschritt live auf der Seite, installierte Mods erscheinen im Mod-Manager.
- [ NEW ] Plugin- und Mod-Manager: neue Einstellung „Auf Servern ohne Ordner ausblenden“. An: Der Menüpunkt erscheint nur, wenn der Ordner existiert. Aus: Die Seite erklärt, wie man zu dem Ordner kommt.
- [ OPTIMIZED ] CurseForge-API-Key: Die Prüfung beim Speichern testet Key und Suche getrennt und zeigt das Ergebnis unter dem Feld; der Key wird immer gespeichert.
- [ OPTIMIZED ] Installer: zweiter Queue-Worker „hydra-queue-long“ für lange Aufgaben wie Modpack-Installationen, damit E-Mails und Synchronisierungen nicht warten müssen.
- [ FIXED ] Plugin-Seite: Wer auf der Seite stand, während der Plugin-Ordner verschwand, landete auf „Seite nicht gefunden“; jetzt geht es zur Startseite des Servers.

## Version 1.9.0
- [ NEW ] Addon Plugins: Plugins für Minecraft-Server direkt im Panel suchen, installieren, aktualisieren, deaktivieren und löschen. Quellen Modrinth, Hangar und SpigotMC, Filter nach Server-Software, Proxy-Software und Minecraft-Version in einer Seitenleiste. Updates installierter Plugins werden erkannt. Der Reiter erscheint nur, wenn der Server einen Ordner „plugins“ hat. Eigene Rechte-Gruppe „Plugins“ für Subuser.
- [ NEW ] Addon Privatsphäre-Unschärfe: IP-Adressen und E-Mail-Adressen werden weichgezeichnet und erst beim Drüberfahren sichtbar, praktisch beim Streamen oder für Screenshots. Stärke einstellbar, optional auch im Adminbereich.
- [ NEW ] Designer > Ladeanimation: Stil der Ladeanimation wählen (Ring, Sanduhr, Punkte, Schockwelle, Puls, Balken oder ein eigenes GIF) und die Geschwindigkeit einstellen.
- [ NEW ] Eigener Footer-Text pro Sprache (Designer > Metadaten) mit Platzhaltern für Jahr und Panel-Name. Der Hinweis „Hydra by WyvernLabs®“ steht nur noch im Adminbereich.
- [ OPTIMIZED ] Profil überarbeitet: größere Vorschau links, Kontodaten in einer eigenen Box, Banner-Einstellungen unter „Profilaussehen“. Das Feld „Über dich“ entfällt.
- [ OPTIMIZED ] Designer > Bilder: Breite und Höhe des Logos in der Seitenleiste einstellbar.

## Version 1.8.0
- [ NEW ] Addon Board: Kanban-Board pro Server im neuen Reiter „Board“. Farbige Spalten und Blöcke mit Beschreibung, Checkliste mit Fortschrittsbalken und eigenen Tags (z. B. Prioritäten), alles per Drag & Drop verschiebbar. Blöcke lassen sich claimen, um zu zeigen, woran man gerade arbeitet. Eigene Rechte-Gruppe „Board“ für Subuser, Grenzen pro Server im Adminbereich.
- [ NEW ] Addon Config-Sync: YAML-Configs im Datei-Editor in eine Ablage legen und nach einem Plugin-Update per „Sync“ alle Werte in die neu erzeugte Config übernehmen. Aufbau und Kommentare der neuen Config bleiben erhalten, übernommene Keys werden markiert, nicht mehr vorhandene Keys aufgelistet. Neues Recht „Config-Ablage & Sync“.
- [ OPTIMIZED ] Dateimanager: Die Spalte mit der Änderungszeit lässt sich über das Uhr-Symbol neben dem Filter ausblenden, damit lange Dateinamen mehr Platz haben.
- [ FIXED ] Aufgeklappte Auswahllisten (z. B. die Dateiart im Editor) sind jetzt dunkel und lesbar, auch mit Glas-Designs.
- [ FIXED ] Neuigkeiten im Adminbereich: Das Etikett „Neu“ ist immer grün, unabhängig von der Akzentfarbe.

## Version 1.7.0
- [ NEW ] Addon Wissensdatenbank: Kategorien, Unterkategorien und Beiträge mit Discord-Formatierung, Bildern, Videos und eingebetteten YouTube-Links, jeder Beitrag in allen Sprachen (Standardsprache Pflicht). Verwaltung unter Service-Verwaltung > Wissensdatenbank mit ausklappbarem Baum in der Seitenleiste, für Benutzer unter einer frei wählbaren Adresse mit Suche, auf Wunsch auch ohne Anmeldung.
- [ NEW ] Designer: Der Bereich Design ist jetzt ein eigener Designer mit eigener Seitenleiste statt Reitern und einer Live-Vorschau (Desktop, Tablet, Mobil), die Farben, Boxen, Hintergründe und die Login-Seite sofort zeigt, noch bevor gespeichert wird.
- [ NEW ] Designer > Login: drei Stile für die Login-Seite (Klassisch, Geteilt, Seitlich, die letzten beiden auch gespiegelt), eigenes Bild sowie Überschrift, Untertitel und Infobox pro Sprache.
- [ OPTIMIZED ] Gesperrte Server zeigen statt des Banners eine feste rote Zeile am oberen Rand und einen pulsierenden roten Rahmen um das Fenster.
- [ NEW ] Zeitlich begrenzte Server: optionales Ablaufdatum beim Erstellen und unter Server > Verwalten (eigenes Recht „Laufzeit“). Nach Ablauf wird der Server automatisch gesperrt, ein neues Datum entsperrt ihn wieder.
- [ NEW ] Die verbleibende Laufzeit läuft als Countdown mittig in der oberen Leiste jedes Servers und in einer neuen Spalte der Serverliste im Adminbereich.
- [ NEW ] Einstellungen > Updates zeigt beim Panel-Update einen animierten, geschätzten Fortschrittsbalken mit dem aktuellen Schritt, der Laufzeit und allen Schritten des Updates.
- [ NEW ] Design > Wartungsseite: eigene Seite „503 – Dienst nicht verfügbar“ mit anpassbarem Titel, Beschreibung (pro Sprache) und Hintergrund. Die Box schwebt leicht und übernimmt die Farben aus „Boxen & Flächen“.
- [ OPTIMIZED ] Die Wartungsseite lädt sich von selbst neu, sobald das Panel wieder erreichbar ist, und der Adminbereich verfolgt das Update auch während des Wartungsmodus weiter.

## Version 1.6.0
- [ NEW ] Design > Farben & Logo > Boxen & Flächen: Farbe, Deckkraft, Rahmen und Glas-Weichzeichnung aller Boxen einstellbar, mit Vorlagen und Live-Vorschau.
- [ NEW ] Übersicht im Adminbereich zeigt die Neuigkeiten jeder Version und meldet, wenn ein Update bereitsteht. Aktualisiert sich alle 10 Minuten oder per Knopfdruck.
- [ NEW ] Serverliste wahlweise als Liste untereinander, in 2 oder in 3 Spalten. Jeder Benutzer wählt seine Ansicht selbst.
- [ NEW ] Design > Metadaten: Titel, Beschreibung, Vorschaubild und Farbe für geteilte Links (Discord, WhatsApp, X) sowie Freigabe für Suchmaschinen.
- [ NEW ] Logo und Egg-Bilder sind vor „Bild speichern“, Ziehen und langem Drücken geschützt (abschaltbar unter Farben & Logo).
- [ NEW ] Aktivitätslog des Servers mit Filter nach Benutzer, Aktion und Freitext. Es erscheinen nur passende Einträge.
- [ NEW ] Addon Gamesupport: Server per UUID im Adminbereich öffnen und in einem Tab Konsole, Nutzung und Power-Knöpfe nutzen, Server sperren, entsperren, neu installieren und übertragen (je eigenes Recht) sowie Links zu Server- und Besitzerverwaltung. Tabs schließen sich nach 4 Stunden.
- [ NEW ] Mindestanforderungen je Egg (CPU und RAM) unter Design > Eggs. Spiele, für die der Server zu klein ist, erscheinen im Spielewechsel gesperrt mit Begründung.
- [ NEW ] Addon Server-Export: die Dateien eines Servers per SFTP auf einen anderen Server hochladen, mit Fortschritt und Protokoll (Recht „Server exportieren“).
- [ NEW ] Addon Download von Link: Dateien wie Backups oder Plugins direkt von einem Link in einen wählbaren Ordner des Servers laden, mit Fortschritt und Abbrechen.
- [ NEW ] Eigener Hintergrund für den Adminbereich unter Design > Hintergründe.
- [ OPTIMIZED ] Downloads von Links folgen Weiterleitungen (z. B. GitHub-Releases), jede Verbindung wird weiterhin gegen interne Adressen geprüft.
- [ NEW ] Server-Rollen lassen sich mit einem Klick auf andere eigene Server kopieren. Gleichnamige Rollen werden dort ersetzt.
- [ NEW ] Server-Rollen können Ordnerrechte haben. Mitglieder bekommen die Ordner der Rolle automatisch.
- [ OPTIMIZED ] Rechte von Rollen und Unterbenutzern: Knöpfe „Alle auswählen“ und „Alle abwählen“, mehr Abstand zur Kategorie-Checkbox.
- [ OPTIMIZED ] Panel und Wings tragen jetzt eine echte Versionsnummer mit Build statt 1.0.0-dev.
- [ OPTIMIZED ] Dialoge, Menüs und Tooltips bleiben auch beim Glas-Design gut lesbar.

## Version 1.5.1
- [ NEW ] Der Panel-Installer fragt das Admin-Passwort bei der Installation ab (leer = zufällig).
- [ OPTIMIZED ] Fortschrittsanzeige in beiden Installern und bei der Node-Installation aus dem Panel.
- [ OPTIMIZED ] Mittelklick öffnet Adminseiten im App-Modus in einem neuen Tab.
- [ FIXED ] Laufzeitanzeige auf Englisch und Darstellung des ersten Tabs korrigiert.

## Version 1.5.0
- [ NEW ] Ankündigungen unter Design: allgemein oder für einzelne Nodes, mit fünf Typen und Live-Vorschau.
- [ NEW ] Addon Statusseite: öffentliche Seite mit Verfügbarkeit von Nodes und Diensten der letzten 7 Tage.
- [ NEW ] Addon Discord: Konten verknüpfen, Rollen vergeben, Ticket-Benachrichtigungen per DM.
- [ NEW ] Saisonale Effekte (Halloween, Weihnachten, Silvester), von jedem Benutzer einzeln abschaltbar.
- [ NEW ] Addon Server-Templates: neue Server nur mit Name und Besitzer erstellen.
- [ NEW ] Ressourcen-Pool: eigene Standorte und Nodes pro Benutzer, Ports frei wählbar.
- [ OPTIMIZED ] Rate-Limits und Wartezeiten erscheinen in der Sprache des Benutzers.

## Version 1.4.0
- [ NEW ] Nodes direkt aus dem Panel installieren, per SSH oder mit einem kurzen Einmal-Befehl.
- [ NEW ] API-Dokumentation im Adminbereich, Application-API mit Verwarnungen und Kontosperren.
- [ NEW ] Neue Standard-Eggs, automatische Ports, GraalVM und Installer per curl.
- [ OPTIMIZED ] Uploads im Dateimanager standardmäßig bis 16 GB statt 100 MB.
- [ FIXED ] Sicherheit: Schreib-Endpunkte der Application-API prüfen nur noch das Admin-Recht ihrer Aktion.
- [ FIXED ] Installer: E-Mail und Benutzername vorab prüfen, Go-Module bei Proxy-Fehlern direkt laden.

## Version 1.3.0
- [ NEW ] Dateimanager als IDE mit Papierkorb, Versionswechsler und .env-Editor.
- [ NEW ] Node-Firewall, Datenbanken mit phpMyAdmin, Server-Dashboard, Sperren und Autodelete.
- [ NEW ] MOTD, Ressourcen-Pool, Spielerstatistik, Server-Import und Server-Rollen.
- [ NEW ] Panel als App installierbar (PWA) mit Tabs.

## Version 1.2.0
- [ NEW ] Addon-System unter Design > Addons, erste Addons: Cloudflare Turnstile und Registrierung.
- [ NEW ] Server-Navigation im Adminbereich bearbeitbar, Lucide-Icons.
- [ OPTIMIZED ] Gesperrte Server: Dateien, Datenbanken und Backups bleiben erreichbar.

## Version 1.1.0
- [ NEW ] Admin-Rollen mit Rechten und Ordnerrechte für Unterbenutzer.
- [ NEW ] Benutzerprofile mit Profilbild, Banner, Biografie und Online-Status.
- [ NEW ] Eigene Hintergründe, Links & Seiten und ein eigener Design-Bereich im Adminbereich.
- [ NEW ] Panel und Nodes per Knopfdruck aus dem Adminbereich aktualisieren, Live-Auslastung der Nodes.

## Version 1.0.0
- [ NEW ] Neues Design für Kunden- und Adminbereich, Akzentfarbe, Logo und Favicon einstellbar.
- [ NEW ] Installer für Panel und Wings, komplett auf Deutsch und Englisch übersetzt.
