/**
 * Teksty wspólne formularzy wersji es. Oryginał es nie ma odpowiedników (stany, błędy API, temat maila, zgoda RODO ze
 * linkiem) – wszystko to PROPOZYCJE tłumaczeń (uwagi/braki/es-widoki.md). Tematy maili trafiają do zespołu IPC.
 */
import type { FormsViewContent } from "@/data/content/forms-view";

export const formsView: FormsViewContent = {
  // Tematy maili do zespołu IPC po polsku z kodem języka formularza (decyzja 21.12.2026).
  subjects: {
    "zgloszenie-serwisowe": "Zgłoszenie serwisowe (ES)",
    dostawcy: "Zgłoszenie dostawcy / partnera (ES)",
    media: "Zapytanie od mediów (ES)",
    "projekty-3d": "Zapytanie o projekt 3D (ES)",
    "kalkulator-roi": "Wynik kalkulatora ROI (ES)",
    kariera: "Aplikacja – kariera (ES)",
  },
  sending: "Enviando…",
  defaultSuccess: "¡Gracias! El mensaje ha sido enviado.",
  sendFailed: "No se pudo enviar el formulario.",
  honeypotLabel: "Sitio web",
  selectPlaceholder: "Selecciona…",
  consent: {
    text: "Doy mi consentimiento para el tratamiento de mis datos personales con el fin de gestionar la consulta de acuerdo con la",
    linkLabel: "Política de privacidad",
    suffix: ". *",
  },
  errors: {
    unknown_form: "Formulario desconocido.",
    bad_origin: "Origen de la solicitud no permitido.",
    rate_limited: "Demasiados envíos. Inténtalo de nuevo dentro de unos minutos o llámanos.",
    bad_request: "Datos del formulario no válidos.",
    missing_fields: "Rellena los campos obligatorios.",
    invalid_email: "Introduce una dirección de correo electrónico válida.",
    too_many_fields: "Demasiados campos.",
    field_too_long: "El contenido del campo es demasiado largo.",
    too_many_files: "Máximo {max} archivos adjuntos.",
    bad_file_type: "Solo se admiten fotos y vídeos.",
    files_too_large: "Los archivos adjuntos son demasiado grandes (máx. 4 MB en total). Envía los archivos más grandes por correo o por WhatsApp.",
    invalid_roi: "Datos de la calculadora no válidos.",
    delivery_failed: "No se pudo enviar. Inténtalo de nuevo o llámanos.",
  },
};
