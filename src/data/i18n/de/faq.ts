// FAQ der deutschen Version – Texte 1:1 aus indoorplayconcept.com/de/faq-fur-investoren/ (zwei Spalten mit Akkordeons).

export type FaqEntry = { question: string; answer: string };

export const faqIntro = [
  "Jede neue Investition in eine Spielzone beginnt mit Fragen – zu Normen, Dokumentation, Projektablauf und dazu, wie man sich am besten auf die Eröffnung vorbereitet.",
  "In diesem FAQ haben wir praxisnahe Hinweise aus der täglichen Arbeit an Soft-Play-Umsetzungen gesammelt – von Planung und Kalkulation bis hin zu Abnahmen, Prüfungen und Inbetriebnahme.",
  "Ohne Marketing, dafür aus Erfahrung – damit sich jede Phase leichter planen lässt und Fehler vermieden werden, die den Start der Anlage verzögern können.",
];

export const faqColumns: FaqEntry[][] = [
  [
    {
      question: "Womit beginnt man bei der Planung einer neuen Spielzone?",
      answer: "Definieren Sie zunächst das Alter der Nutzer, die Fläche und die Raumhöhe. Darauf basierend wählen wir Konzept, einen ersten Grundriss und das Budget aus.",
    },
    {
      question: "Wie lange dauert die Umsetzung eines Soft-Play-Projekts?",
      answer: "Im Durchschnitt 6 bis 10 Wochen: Konzeptentwurf 2 bis 3 Wochen, Produktion 3 bis 5 Wochen, Montage 3 bis 14 Tage – je nach Umfang und Zugang zum Objekt.",
    },
    {
      question: "Muss ich einen fertigen Architektenentwurf haben?",
      answer: "Nein. Ein Grundriss mit Maßen und Höhenangaben reicht aus. Unser Planungsteam erstellt das Konzept und die Montagezeichnungen.",
    },
    {
      question: "Wie läuft der Kalkulationsprozess ab?",
      answer: "Auf Basis der Grundrisse und eines Gesprächs über Ihre Erwartungen erstellen wir eine Kostenkalkulation und eine Visualisierung.",
    },
    {
      question: "Welche Normen gelten beim Bau einer Spielzone?",
      answer: "Alle Konstruktionen planen und fertigen wir gemäß EN 1176 und EN 1177 – den europäischen Sicherheitsnormen für Spielplatz- und Freizeiteinrichtungen.",
    },
    {
      question: "Sind technische Abnahmen erforderlich?",
      answer: "Ja. Nach Abschluss der Montage durchläuft jedes Objekt die sogenannte Erstabnahme, die von einer Zertifizierungsstelle durchgeführt wird. Nach der Prüfung der Konformität mit EN 1176/EN 1177 erhalten Sie einen vollständigen Dokumentensatz für den Versicherer und Ihre eigene Dokumentation.",
    },
    {
      question: "Welche Unterlagen erhalte ich nach der Montage?",
      answer: "Bericht der Erstprüfung, Materialzertifikate, Gebrauchsanweisungen, Prüfplan sowie Bestandsdokumentation in PDF-Form.",
    },
    {
      question: "Helfen Sie bei der Vorbereitung des Raums?",
      answer: "Ja. Vor der Montage senden wir Vorgaben zu Boden, Beleuchtung, Steckdosen und Wandschutz. Dadurch läuft die Montage ohne Stillstände ab.",
    },
    {
      question: "Welche Mindest-Raumhöhen sind erforderlich?",
      answer: "Empfohlen sind mindestens 300 cm. Für niedrigere Räume entwerfen wir ein horizontales Layout ohne Ebenen.",
    },
    {
      question: "Kann man Soft Play mit einem Café oder einer Elternzone kombinieren?",
      answer: "Natürlich. Wir helfen bei der Planung eines ergonomischen Layouts – so, dass die Bereiche visuell zusammenpassen und für Kinder sicher sind.",
    },
  ],
  [
    {
      question: "Wie ist es mit der Garantie?",
      answer: "Standardmäßig gewähren wir 24 Monate Garantie auf die Konstruktion und die gepolsterten Elemente.",
    },
    {
      question: "Bieten Sie Unterstützung nach der Eröffnung an?",
      answer: "Ja. Wir bieten Personalschulungen, einen Plan für tägliche Kontrollen sowie Serviceunterstützung während der gesamten Betriebszeit.",
    },
    {
      question: "Wie plant man Prüfungen nach der Eröffnung?",
      answer: "Wir empfehlen eine Prüfung alle 6 oder 12 Monate – abhängig von der Nutzungsintensität.",
    },
    {
      question: "Kann man einen Konzeptentwurf unverbindlich beauftragen?",
      answer: "Ja. Wir erstellen ein 2D-Konzept inklusive Kalkulation – erst nach Ihrer Freigabe gehen wir in die weitere Planung.",
    },
    {
      question: "Setzen Sie auch Projekte im Ausland um?",
      answer: "Ja, wir liefern, montieren und warten Konstruktionen in allen Ländern der Europäischen Union.",
    },
    {
      question: "Welche ungefähren Investitionskosten sind zu erwarten?",
      answer: "Die Kosten hängen vor allem von Größe und Komplexität des Projekts ab – von der Anzahl der Ebenen, der Art der Attraktionen und der Ausführung.",
    },
    {
      question: "Kann ich Referenzen vor Ort ansehen?",
      answer: "Ja. Sie können ausgewählte Soft-Play-Umsetzungen besuchen, um unsere Konstruktionen und den Ausführungsstandard in betriebenen Objekten zu sehen.",
    },
    {
      question: "Wie laufen Transport und Montage ab?",
      answer: "Wir liefern alle Elemente montagefertig an. Das IPC-Montageteam führt die Installation durch.",
    },
    {
      question: "Helfen Sie bei der Bewerbung einer neuen Anlage?",
      answer: "Ja, wir können Foto- und Videomaterial von der Montage zur Verfügung stellen oder bei der Vorbereitung von Materialien zur Eröffnung helfen.",
    },
    {
      question: "Was passiert nach der Eröffnung?",
      answer: "Wir unterstützen Sie in den ersten Monaten – mit Erinnerungen an Prüfungen, Zugang zum Service und der Möglichkeit zur Modernisierung, wenn sich die Zone weiterentwickelt.",
    },
  ],
];
