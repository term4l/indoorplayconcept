/** Proces współpracy (de, forma „Sie”) – tłumaczenie z PL (src/data/content/proces-wspolpracy.tsx), 24.12.2026; strony nie było w oryginale. */
import { localizeCooperation } from "@/data/content/proces-wspolpracy";
import { pages } from "./pages";

export const procesWspolpracyView = localizeCooperation({
  contactUrl: pages.kontakt!.path,
  ui: {
    heroKicker: "Indoor Play Concept • Der erste Schritt",
    heroTitle: "Ihr Weg zum",
    heroTitleAccent: "eigenen Projekt",
    heroLead:
      "Jeder Investor beginnt an einem anderen Punkt. Wählen Sie die Antwort, die Ihre Situation am besten beschreibt. Entdecken Sie die weiteren Möglichkeiten und entscheiden Sie selbst, wie Sie die Zusammenarbeit mit IPC beginnen möchten.",
    mapLabel: "Übersicht der Zusammenarbeit • wählen Sie Ihren Weg",
    reset: "Von vorn",
    startTitle: "Ich bin Investor",
    startHint: "Klicken Sie, um zu beginnen",
    startHintActive: "Wählen Sie unten einen der Wege",
    step: "Schritt",
    stepStage: "In welcher Phase befinden Sie sich?",
    stepBudget: "Wissen Sie bereits, wie viel Sie investieren möchten?",
    stepNeeds: "Was entspricht Ihren Bedürfnissen am besten?",
    stepExpressPlanner: "Beginnen Sie mit dem IPC Planner 3D",
    stepExpressKit: "Wählen Sie nun das Set für die Umsetzung",
    openPlanner: "IPC Planner 3D öffnen",
    chosenPath: "Ihr gewählter Weg",
    whatNext: "Wie geht es weiter?",
    downloadPdf: "PDF-Dokument herunterladen",
    downloadingPdf: "PDF wird heruntergeladen...",
    docReadyPlanner: "Der Download des Dokuments wurde gestartet. Sie können jetzt den IPC Planner 3D öffnen und mit der Planung beginnen.",
    docReadyContact:
      "Der Download des Dokuments wurde gestartet. Füllen Sie die Felder im PDF aus, speichern Sie die Datei und senden Sie sie an IPC, damit wir die weiteren Schritte gemeinsam besprechen können.",
    startDesigning: "Mit der Planung beginnen",
    talkAboutProject: "Sprechen wir über Ihr Projekt",
    pdfError: "Das PDF-Dokument konnte nicht heruntergeladen werden. Versuchen Sie es in Kürze erneut oder schreiben Sie uns.",
    chooseAnother: "Andere Möglichkeit wählen",
    startOver: "Von vorn beginnen",
  },
  budget: {
    defined: { title: "Ich habe ein festes Budget", teaser: "Ich weiß, welche Mittel ich für die Umsetzung einsetzen möchte." },
    estimate: { title: "Ich möchte die Kosten erfahren", teaser: "Ich möchte herausfinden, wie viel meine Investition kosten kann." },
  },
  paths: {
    building: {
      title: "Ich habe ein Gebäude",
      intro:
        "Sie haben ein Gebäude oder Räumlichkeiten mit entsprechendem Rechtstitel sowie eine erste Vision von einem Indoor-Spielplatz, Trampolinpark oder Ninja-Bereich. Die Investitionsentscheidung ist bereits gefallen — jetzt suchen Sie einen bewährten Partner, dem Sie die Umsetzung anvertrauen können.",
      needs: (
        <>
          <p>
            Jetzt sollten Sie prüfen, wie sich die Fläche am besten nutzen lässt: Anordnung der Bereiche und Attraktionen müssen zu den Maßen,
            der Höhe und den technischen Einschränkungen des Gebäudes passen.
          </p>
          <p>
            <strong>Bereiten Sie die technischen Unterlagen des Objekts vor</strong> — Grundrisse, Schnitte, Maße und Informationen zu den
            Installationen. Damit entwickeln Sie leichter ein realistisches Konzept und vermeiden Lösungen, die sich an diesem Ort nicht
            umsetzen lassen.
          </p>
        </>
      ),
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ich möchte selbst ein erstes Konzept entwickeln.",
          lead: "Sie haben die Fläche und eine eigene Vision, möchten aber vor den detaillierten Abstimmungen sehen, wie die Attraktionen in das Gebäude passen.",
          body: "Sie brauchen ein Werkzeug, in dem Sie die Maße der Halle festlegen, Elemente anordnen und verschiedene Ideen vergleichen können, ohne auf die ersten Visualisierungen zu warten. Mit dem IPC Planner 3D erstellen Sie ein erstes 2D/3D-Layout und prüfen die Anordnung der Attraktionen sowie die ungefähren Kosten der Elemente. Das ist ein Ausgangspunkt für das weitere Gespräch mit unserem Team, keine fertige Ausführungsplanung.",
          tasks: [
            "Bereiten Sie Maße und Höhe der Fläche vor.",
            "Markieren Sie die wichtigsten Einschränkungen des Objekts.",
            "Probieren Sie mehrere Anordnungen der Attraktionen aus und speichern Sie die gewählte Variante.",
          ],
          cta: "Zum IPC Planner 3D",
        },
        "paid-design": {
          title: "Planung im Auftrag",
          teaser: "Ich möchte die Planung Fachleuten überlassen.",
          lead: "Sie haben ein Gebäude, möchten aber die Attraktionen nicht selbst auswählen und nicht die gesamte Raumaufteilung selbst analysieren.",
          body: "Sie brauchen ein professionell ausgearbeitetes Konzept, das den Charakter des Objekts, die Erwartungen der Besucher, den verfügbaren Platz und das Budget berücksichtigt. Im Rahmen der kostenpflichtigen Planungsarbeiten lassen sich Umfang, Anzahl der Varianten, Termine und Regeln für Änderungen festlegen. Einzelheiten und Preis der Arbeiten vereinbaren wir individuell vor Beginn.",
          tasks: [
            "Senden Sie uns den Grundriss und die Maße des Gebäudes.",
            "Legen Sie Altersgruppen, Arten der Attraktionen und Budget fest.",
            "Vereinbaren Sie mit IPC Umfang und Bedingungen der Planung.",
          ],
          cta: "Planung anfragen",
        },
        "design-agreement": {
          title: "Planungsvertrag",
          teaser: "Ich bin bereit, die formalen Bedingungen der Planung zu vereinbaren.",
          lead: "Die Fläche steht bereits fest, und Sie haben sich entschieden, von den Gesprächen zur formalen Beauftragung der Planungsarbeiten überzugehen.",
          body: "Sie brauchen klar beschriebene Etappen der Zusammenarbeit: Planungsumfang, Termine, Vergütung, Ausgangsmaterialien, Verfahren zur Freigabe des Konzepts und Regeln für Änderungen. Der Planungsvertrag regelt die gegenseitigen Pflichten und legt fest, was das Ergebnis der Arbeiten sein wird. Vor der Unterzeichnung präzisieren wir diese Bedingungen gemeinsam.",
          tasks: [
            "Bereiten Sie die Daten des Investors und den Standort des Objekts vor.",
            "Vereinbaren Sie Umfang und Zeitplan der Unterlagen.",
            "Besprechen Sie die Vertragsbedingungen mit IPC.",
          ],
          cta: "Über den Vertrag sprechen",
        },
        video: {
          title: "Videogespräch",
          teaser: "Ich möchte die Möglichkeiten des Gebäudes online besprechen.",
          lead: "Sie haben ein Gebäude und Fragen, die sich am besten bei einer gemeinsamen Besprechung der Fläche beantworten lassen.",
          body: "Sie brauchen ein kurzes Gespräch über Maße, Höhe, mögliche Attraktionen, Budget und die nächsten Etappen. Das Online-Treffen hilft zu klären, welche Informationen noch fehlen, welche Varianten in Betracht kommen und ob ein Vor-Ort-Termin oder weitere Planungsarbeiten nötig sind.",
          tasks: ["Bereiten Sie einen Grundriss oder Fotos des Objekts vor.", "Notieren Sie Ihre wichtigsten Fragen.", "Nennen Sie uns Ihren Wunschtermin für das Gespräch."],
          cta: "Videogespräch vereinbaren",
        },
        "site-paid": {
          title: "Vor-Ort-Termin im Auftrag",
          teaser: "Ich brauche eine Besichtigung des Objekts vor Ort.",
          lead: "Sie haben ein Gebäude, aber Grundriss und Fotos allein reichen nicht aus, um seine Möglichkeiten zuverlässig zu beurteilen.",
          body: "Sie brauchen einen Besuch vor Ort, um Maße, Zugang, bauliche Hindernisse und die Bedingungen der geplanten Montage gemeinsam zu besprechen. Der beauftragte Vor-Ort-Termin ist eine separate Leistung, deren Umfang, Kosten und Termin wir vor der Anreise vereinbaren. Er ersetzt weder vorgeschriebene Abnahmen noch Baugutachten.",
          tasks: ["Nennen Sie Adresse und grundlegende Informationen zum Gebäude.", "Geben Sie an, welche Punkte geprüft werden müssen.", "Vereinbaren Sie Termin und Bedingungen des Besuchs."],
          cta: "Vor-Ort-Termin anfragen",
        },
      },
    },
    "no-building": {
      title: "Ich suche ein Objekt",
      intro:
        "Sie haben bereits Räumlichkeiten oder ein Gebäude ausgewählt und stehen kurz vor der Unterzeichnung des Miet- oder Kaufvertrags. Die Investitionsentscheidung ist fast gefallen. Sie wissen, dass die Planung Zeit braucht und spätere Änderungen zusätzliche Kosten verursachen können — deshalb möchten Sie rechtzeitig mit der Planung beginnen.",
      needs:
        "Das ist der richtige Moment, um die Unterlagen des gewählten Objekts zu prüfen: Grundrisse, Höhen, Installationen und technische Einschränkungen. So können Sie beurteilen, wie sich die Attraktionen anordnen lassen, und ein Konzept auf Basis der tatsächlichen Parameter des Objekts erstellen. Frühzeitige Abstimmungen erleichtern die weiteren Entscheidungen und verringern das Risiko teurer Korrekturen nach Vertragsabschluss.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ich möchte die Anordnung der Attraktionen im gewählten Objekt prüfen.",
          lead: "Sie haben ein konkretes Objekt im Blick und möchten vor Abschluss der Miete oder des Kaufs mögliche Anordnungen der Attraktionen prüfen.",
          body: "Sie möchten prüfen, wie Ihre Vorstellungen zum gewählten Objekt passen. Im IPC Planner 3D können Sie die Maße der Fläche nachbilden, Attraktionen anordnen, Varianten vergleichen und die ungefähren Kosten der Elemente erfahren. So legen Sie Ihre Prioritäten leichter noch vor der Vertragsunterzeichnung fest. Anschließend muss das Konzept anhand der Unterlagen und der technischen Bedingungen des Gebäudes überprüft werden.",
          tasks: [
            "Überlegen Sie, welche Attraktionen am wichtigsten sind.",
            "Geben Sie die Maße des gewählten Objekts ein und testen Sie die Anordnung der Attraktionen.",
            "Speichern Sie die gewählte Variante für die weiteren Abstimmungen.",
          ],
          cta: "Mit dem IPC Planner 3D beginnen",
        },
        "paid-design": {
          title: "Planung im Auftrag",
          teaser: "Ich möchte die Planung für ein Objekt beauftragen, das ich mieten oder kaufen will.",
          lead: "Sie haben ein Objekt ausgewählt und möchten ein Konzept beauftragen, bevor Sie endgültige Verpflichtungen eingehen.",
          body: "Ein kostenpflichtiges Konzept ermöglicht es, die Aufteilung der Bereiche, die Auswahl der Attraktionen und den Umfang der geplanten Arbeiten für das konkrete Objekt festzulegen. Es lohnt sich, rechtzeitig zu beginnen: Die Planung und eventuelle Korrekturen brauchen Zeit, und Änderungen können zusätzliche Kosten verursachen. Umfang, Ergebnis und Preis der Arbeiten vereinbaren wir individuell; für die endgültigen Lösungen müssen die technischen Parameter des Objekts überprüft werden.",
          tasks: ["Beschreiben Sie die geplante Kundengruppe.", "Nennen Sie die gewünschten Attraktionen und die wichtigsten Prioritäten.", "Vereinbaren Sie den Umfang des ersten Konzepts."],
          cta: "Konzept anfragen",
        },
        video: {
          title: "Videogespräch",
          teaser: "Ich möchte das gewählte Objekt vor der Vertragsunterzeichnung besprechen.",
          lead: "Sie stehen kurz davor, ein Objekt zu mieten oder zu kaufen, und möchten vor der endgültigen Entscheidung über seine Möglichkeiten sprechen.",
          body: "Im Videogespräch können wir den Grundriss des gewählten Objekts, seine Höhe, technische Einschränkungen, die geplanten Attraktionen und den Zeitplan der Planung besprechen. Wir klären, welche Informationen Sie vor der Unterzeichnung des Miet- oder Kaufvertrags noch prüfen sollten. Das Gespräch ersetzt keine technische Beurteilung des Gebäudes.",
          tasks: [
            "Bereiten Sie eine kurze Beschreibung Ihrer Idee vor.",
            "Nennen Sie den Standort und die geplante Investitionssumme.",
            "Bereiten Sie Grundriss, Fotos und verfügbare technische Daten des Objekts vor.",
          ],
          cta: "Erstgespräch vereinbaren",
        },
      },
    },
    modernization: {
      title: "Modernisierung",
      intro: "Sie betreiben bereits eine Freizeitanlage oder haben eine bestehende Konstruktion und möchten sie umbauen, auffrischen oder um neue Attraktionen erweitern.",
      needs: "Sie müssen den Zustand der vorhandenen Ausstattung, den verfügbaren Platz, die Auswirkungen der Änderungen auf den Betrieb und den Umfang eventueller Montagearbeiten beurteilen.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ich möchte die neuen Attraktionen selbst planen.",
          lead: "Sie kennen Ihr Objekt und haben Ideen für Änderungen, möchten diese aber zuerst visualisieren.",
          body: "Sie brauchen eine einfache Möglichkeit, ein erstes Layout der neuen Elemente zu erstellen und Ihrem Team zu zeigen, was Sie ändern möchten. Mit dem IPC Planner 3D erstellen Sie ein 2D/3D-Konzept und eine ungefähre Aufstellung der Elemente. Vor der Umsetzung der Modernisierung müssen Kompatibilität, Befestigungen und Sicherheit der bestehenden Konstruktion gesondert überprüft werden.",
          tasks: ["Stellen Sie die Maße des bestehenden Bereichs zusammen.", "Wählen Sie die Elemente, die bleiben oder ersetzt werden sollen.", "Bereiten Sie ein Änderungskonzept für die Beratung vor."],
          cta: "IPC Planner 3D öffnen",
        },
        "paid-design": {
          title: "Planung im Auftrag",
          teaser: "Ich möchte IPC mit der Planung der Modernisierung beauftragen.",
          lead: "Sie planen den Umbau oder die Erweiterung einer bestehenden Konstruktion und möchten das Konzept lieber Fachleuten anvertrauen.",
          body: "Sie brauchen eine Änderungsplanung, die die aktuelle Aufteilung des Objekts, die zu erhaltenden Elemente, neue Attraktionen und den vorgesehenen Arbeitsumfang berücksichtigt. Auf Grundlage der verfügbaren Unterlagen und Ihrer Erwartungen vereinbaren wir Umfang, Preis und Zeitplan der kostenpflichtigen Ausarbeitung. Vor der Umsetzung kann eine zusätzliche Überprüfung von Zustand, Befestigungen und Sicherheit der bestehenden Konstruktion erforderlich sein — das Konzept allein ersetzt eine solche Beurteilung nicht.",
          tasks: [
            "Bereiten Sie Fotos, Maße und verfügbare Unterlagen der bestehenden Konstruktion vor.",
            "Geben Sie an, welche Elemente Sie behalten, ersetzen oder ergänzen möchten.",
            "Beschreiben Sie das gewünschte Ergebnis, den Umfang der Änderungen und das ungefähre Budget, falls bekannt.",
          ],
          cta: "Modernisierungsplanung anfragen",
        },
        video: {
          title: "Videogespräch",
          teaser: "Ich möchte den Umbau online mit IPC besprechen.",
          lead: "Sie wissen, was Sie ändern möchten, brauchen aber ein Gespräch über Umfang und technische Möglichkeiten der Modernisierung.",
          body: "Im Videogespräch können wir gemeinsam Fotos, verfügbare Zeichnungen und die Beschreibung der Probleme durchgehen. Wir klären, ob die Informationen für die Vorbereitung der nächsten Etappe ausreichen oder ob zusätzliche Messungen oder eine Besichtigung nötig sind. Die Beurteilung aus der Ferne ersetzt keine vorgeschriebenen technischen Prüfungen.",
          tasks: ["Bereiten Sie Fotos und Maße des Bereichs vor.", "Geben Sie an, was bleiben und was ersetzt werden soll.", "Beschreiben Sie den gewünschten Zeitraum der Arbeiten."],
          cta: "Videogespräch vereinbaren",
        },
        "site-opportunity": {
          title: "Vor-Ort-Termin bei Gelegenheit",
          teaser: "Ich kann auf einen Besuch von IPC im Rahmen einer anderen Reise warten.",
          lead: "Sie planen eine Modernisierung, brauchen aber keine sofortige Besichtigung vor Ort und sind beim Termin flexibel.",
          body: "Wenn unser Team in Ihrer Region arbeitet, können wir prüfen, ob sich die Besuche verbinden lassen. Ein solcher Termin hängt vom tatsächlichen Zeitplan ab und ist nicht garantiert. Vor der Vereinbarung bestätigen wir den Umfang der Besichtigung und eventuelle Kosten; so können Sie beurteilen, ob sich das Warten lohnt oder ein eigener Termin besser ist.",
          tasks: ["Senden Sie uns den Standort des Objekts.", "Beschreiben Sie den benötigten Umfang der Besichtigung.", "Geben Sie an, wie flexibel der Termin der Modernisierung ist."],
          cta: "Passenden Termin anfragen",
        },
        "site-paid": {
          title: "Vor-Ort-Termin im Auftrag",
          teaser: "Ich brauche einen eigens organisierten Besuch vor Ort.",
          lead: "Ihre Modernisierung erfordert eine Besichtigung der bestehenden Konstruktion, Messungen oder eine Beratung direkt im Objekt.",
          body: "Sie möchten einen eigenen Besuch von IPC vereinbaren, unabhängig von anderen Projekten. Bei der vereinbarten Besichtigung können wir die Informationen sammeln, die für die weitere Beurteilung der geplanten Änderungen und die Organisation der Arbeiten nötig sind. Umfang, Termin und Kosten des Besuchs vereinbaren wir vor der Beauftragung. Fachgutachten und Abnahmen werden, falls erforderlich, gesondert vereinbart.",
          tasks: ["Nennen Sie die Adresse des Objekts und Ihre Kontaktdaten.", "Senden Sie Fotos und eine Beschreibung der vorhandenen Ausstattung.", "Legen Sie Prioritäten und einen Terminvorschlag für den Besuch fest."],
          cta: "Vor-Ort-Termin beauftragen",
        },
      },
    },
    research: {
      title: "Erste Orientierung",
      intro: "Sie interessieren sich für eine Investition in eine Freizeitanlage, haben aber noch keinen konkreten Plan, kein Gebäude und kein Budget.",
      needs: "Zunächst möchten Sie die möglichen Arten von Attraktionen sehen und verstehen, wovon Größe und ungefähre Kosten des Vorhabens abhängen.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ich möchte die Möglichkeiten kennenlernen und eigene Ideen testen.",
          lead: "Sie lernen die Branche gerade erst kennen und möchten sich noch nicht auf einen konkreten Investitionsumfang festlegen.",
          body: "Sie möchten frei ausprobieren, wie ein Indoor-Spielplatz, Trampolinpark oder Ninja-Bereich aussehen kann. Mit dem IPC Planner 3D können Sie mit der Anordnung experimentieren und die ungefähren Preise der Elemente kennenlernen. Betrachten Sie ihn als erste Inspiration, ohne eine Planung beauftragen zu müssen. Wenn Ihre Idee später konkreter wird, fällt der Schritt zum Gespräch über eine reale Investition leichter.",
          tasks: ["Wählen Sie die Art der Anlage, die Sie interessiert.", "Testen Sie Beispielanordnungen und Attraktionen.", "Notieren Sie Fragen und Ideen für die nächste Etappe."],
          cta: "Ihr Projekt beginnen",
        },
      },
    },
    express: {
      title: "Expressweg der Zusammenarbeit",
      intro:
        "Möchten Sie einen Indoor-Spielplatz, Trampolinpark oder Ninja-Bereich noch günstiger umsetzen? Sie erstellen die Planung und organisieren die Montage selbst, IPC liefert Materialien, Unterlagen und Unterstützung. Gemeinsam senken wir die Kosten der Umsetzung.",
      needs:
        "Sie müssen kein Budget angeben. Beginnen Sie mit dem IPC Planner 3D und prüfen Sie Ihre Idee und die ungefähren Preise. Wählen Sie dann ein komplettes Materialset für die eigenständige Umsetzung. Sie übernehmen einen Teil der Aufgaben, wir liefern technischen Rückhalt und Wissen — so kann die Zusammenarbeit zweier unabhängiger Partner deutlich wirtschaftlicher sein.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ich möchte die Möglichkeiten selbst prüfen und die Planung vorbereiten.",
          lead: "Sie möchten ohne Budgetangabe beginnen und selbst entscheiden, wie Ihre Investition aussehen soll.",
          body: "Im IPC Planner 3D können Sie die Maße der Fläche eingeben, Attraktionen in der 2D/3D-Ansicht anordnen und die ungefähren Kosten ausgewählter Elemente prüfen. So entsteht ein Konzept, das Sie IPC als Ausgangspunkt für die Abstimmung des kompletten Materialsets, der Unterlagen und des Unterstützungsumfangs übergeben können. Sie müssen nicht gleich zu Beginn eine separate Planung beauftragen.",
          tasks: [
            "Bereiten Sie Maße und grundlegende Informationen zur Fläche vor.",
            "Ordnen Sie die Attraktionen selbst an und speichern Sie die gewählte Variante.",
            "Übergeben Sie die Planung an IPC, wenn Sie bereit sind, die Materialien zu bestellen.",
          ],
          cta: "IPC Planner 3D öffnen",
        },
        "express-kit": {
          title: "Komplettset für die eigenständige Umsetzung",
          teaser: "Ich möchte Materialien, Unterlagen und Montageunterstützung von IPC bestellen.",
          lead: "Wir bündeln unsere Kräfte: Sie planen und organisieren die Montage selbst, IPC liefert Materialien und Unterstützung. Mit dieser Aufgabenteilung lassen sich die Kosten der gesamten Umsetzung deutlich senken.",
          body: "Sie erhalten ein komplettes Materialset mit vollständigen Unterlagen, und während der Montage unterstützt Sie ein Online-Koordinator. Bei Bedarf können Sie zusätzlich den Besuch eines Fachmanns vor Ort bestellen. Wir bieten attraktive Einkaufsbedingungen, und Händlern bieten wir individuell verhandelte Konditionen der Zusammenarbeit an. Sie müssen kein Budget angeben. Der Endpreis hängt vom gewählten Set und den vereinbarten Bedingungen ab.",
          tasks: [
            "Senden Sie Ihre Planung aus dem IPC Planner 3D oder beschreiben Sie die geplante Konstruktion.",
            "Nennen Sie den Lieferort und den Umfang der benötigten Materialien.",
            "Vereinbaren Sie Unterlagen, Unterstützung durch den Online-Koordinator und eventuelle Besuche vor Ort.",
          ],
          cta: "Ihr Projekt beginnen",
        },
      },
    },
  },
});
