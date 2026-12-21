/**
 * Teksty wspólne formularzy (fr). Oryginał fr ma tylko część tych komunikatów (formularze Elementora i wtyczki
 * nie pokazują ich w statycznym HTML) – wszystko poniżej to propozycje tłumaczeń prostych elementów interfejsu,
 * wypisane w uwagi/braki/fr-widoki.md. Struktura jak src/data/content/forms-view.ts.
 */
import type { FormsViewContent } from "@/data/content/forms-view";

export const formsView: FormsViewContent = {
  // Tematy maili do zespołu IPC po polsku z kodem języka formularza (decyzja 21.12.2026).
  subjects: {
    "zgloszenie-serwisowe": "Zgłoszenie serwisowe (FR)",
    dostawcy: "Zgłoszenie dostawcy / partnera (FR)",
    media: "Zapytanie od mediów (FR)",
    "projekty-3d": "Zapytanie o projekt 3D (FR)",
    "kalkulator-roi": "Wynik kalkulatora ROI (FR)",
    kariera: "Aplikacja – kariera (FR)",
  },
  sending: "Envoi en cours…",
  defaultSuccess: "Merci ! Votre message a bien été envoyé.",
  sendFailed: "L’envoi du formulaire a échoué.",
  honeypotLabel: "Site web",
  selectPlaceholder: "Choisissez…",
  consent: {
    text: "Je consens au traitement de mes données personnelles afin de traiter ma demande conformément à la",
    linkLabel: "Politique de confidentialité",
    suffix: ". *",
  },
  errors: {
    unknown_form: "Formulaire inconnu.",
    bad_origin: "Source de la requête non autorisée.",
    rate_limited: "Trop de demandes. Réessayez dans quelques minutes ou appelez-nous.",
    bad_request: "Données du formulaire incorrectes.",
    missing_fields: "Veuillez remplir les champs obligatoires.",
    invalid_email: "Veuillez saisir une adresse e-mail valide.",
    too_many_fields: "Trop de champs.",
    field_too_long: "Le contenu du champ est trop long.",
    too_many_files: "{max} pièces jointes maximum.",
    bad_file_type: "Seules les photos et les vidéos sont acceptées.",
    files_too_large: "Les pièces jointes sont trop volumineuses (4 Mo maximum au total). Envoyez les fichiers plus volumineux par e-mail ou via WhatsApp.",
    invalid_roi: "Données du calculateur incorrectes.",
    delivery_failed: "L’envoi a échoué. Réessayez ou appelez-nous.",
  },
};
