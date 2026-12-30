# FluxChain MCP 3.0.0
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-fluxwardconsulting-fluxchain-mcp-4d03e322/badge.svg)](https://www.tensorblock.co/mcp/servers/github-fluxwardconsulting-fluxchain-mcp-4d03e322)


[English](README.md) · [Einrichtung](llms-install.md) · [Funktionsübersicht](docs/API_REFERENCE.md) · [Frachtrechner ausprobieren](https://fluxchain.fluxward.com/widget/)

Wie weit fährt ein Containerschiff von Shanghai nach Rotterdam, wenn es den Suezkanal umfährt? Mit FluxChain können Sie beide Routen vergleichen und anschließend die Emissionen für dieselbe Ladung abschätzen.

Die Fluxward GmbH betreibt den Dienst unter **https://fluxchain.fluxward.com/mcp**. In diesem Projekt finden Sie die Einstellungen, eine lokale Anbindung für Programme mit Standardein- und -ausgabe sowie Beispiele für den kostenlosen Zugang. Die Berechnung läuft beim Dienst.

## Verbindung einrichten

Wählen Sie in Ihrem MCP-Programm die Verbindung über Streamable HTTP. Tragen Sie die Adresse von oben ein. Für die Beispiele brauchen Sie kein FluxChain-Konto.

Programme mit dem Feld `mcpServers` können den Eintrag aus [mcp.json](mcp.json) übernehmen. Lassen Sie vorhandene Einträge stehen. Programme mit einer lokalen Anbindung starten `node` mit dem vollständigen Pfad zu [bin/cli.mjs](bin/cli.mjs). Dafür brauchen Sie Node.js ab Version 20.

## Zwei Seewege vergleichen

> Vergleichen Sie die Seestrecke für 20 Tonnen von Shanghai nach Rotterdam. Lassen Sie den Suezkanal im ersten Fall zu und schließen Sie ihn im zweiten aus. Wie unterscheiden sich Entfernung und Fahrzeit? Kennzeichnen Sie Annahmen und fehlende Daten.

Mit `suche` finden Sie die Funktion. `hilfe` zeigt ihre Eingabefelder. Übergeben Sie für die erste Route diese Werte an `lesen`.

```json
{
  "aktion": "global_freight_routing",
  "eingabe": {
    "start_ort": "Shanghai",
    "ziel_ort": "Rotterdam",
    "modus": "see",
    "gewicht_tonnen": 20,
    "suez_umfahren": false
  }
}
```

Setzen Sie für den zweiten Aufruf `suez_umfahren` auf `true`. Lassen Sie die Häfen und das Gewicht unverändert. Der Schalter schließt den Suezkanal aus. Eine feste Ausweichroute gibt er nicht vor. Prüfen Sie den tatsächlichen Verlauf unter `waypoints` und `chokepoints_crossed`. Vergleichen Sie ihn mit den Fahrplänen der Reederei.

## Was Sie prüfen können

| Aufgabe | Funktion über `lesen` |
| --- | --- |
| Strecke für Straße, See und Luft vergleichen | `global_freight_routing` |
| Emissionen pro Teilstrecke abschätzen | `co2_glec_scope3_rechner` |
| Kosten und Gefahrenübergang bei zwei Incoterms® vergleichen | `incoterms_2020_berater` |
| Einfluss von Fracht, Wechselkurs und Zollsatz auf Einfuhrkosten berechnen | `zoll_taric_landed_cost` |
| Wetterbedingungen vor einem Hafen prüfen | `hafen_wetter_stoerungs_check` |
| Offene Fragen zu einem Lieferanten sammeln | `lieferanten_esg_risiko_scorecard` |

Weitere Beispiele decken Paletten, Frachtgewicht, Lenkzeiten und öffentliche Daten ab. Hinzu kommen Vorlagen, ein Glossar und eine erste Prüfung von KI-Anwendungsfällen. Die Beispiele verwenden ausschließlich `suche`, `hilfe` und `lesen`. Das vierte Werkzeug `aktion` kann Daten verändern.

## Ergebnisse einordnen

- Bei Wetter, Straßenrouten und Wechselkursen helfen Quelle und Zeitpunkt. Achten Sie auf gespeicherte Werte und Ersatzdaten.
- Für Zölle enthält diese Version 18 Referenzeinträge. Fehlt ein passender Eintrag, kann die Berechnung einen Schätzwert verwenden. Prüfen Sie Warennummer und Zollsatz vor der Anmeldung.
- Bei Emissionen entscheiden Strecke, Gewicht und verwendete Faktoren über das Ergebnis. Die Risikobewertung liefert Fragen für die weitere Prüfung. Beides ersetzt keine Zertifizierung oder rechtliche Prüfung.
- Der kostenlose Zugang hat gemeinsame Nutzungsgrenzen. `node bin/cli.mjs --usage` fragt den aktuellen Stand ab. Warten Sie nach HTTP 429 mindestens bis zum angegebenen Zeitpunkt.

## Verbindung prüfen

`node bin/cli.mjs --help` zeigt die Hilfe ohne Internetzugriff. `node bin/cli.mjs --check` fragt den Dienststatus ab. `bash examples/test-live.sh --live` sendet vier Nachrichten, um Verbindungsaufbau, Werkzeugliste und Eingabefelder zu prüfen. Nutzen Sie erfundene Beispiele ohne Kundendaten, persönliche Angaben oder vertrauliche Routen.

[Sicherheit](SECURITY.md) · [Lizenz für diese Dateien](LICENSE) · [Datenschutz](https://fluxchain.fluxward.com/datenschutz/) · [AGB](https://fluxchain.fluxward.com/agb/) · [Impressum](https://fluxchain.fluxward.com/impressum/)
