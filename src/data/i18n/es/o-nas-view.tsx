/** Teksty strony /es/sobre-nosotros/ (nagłówki sekcji, trzy akapity z ikonami, wstęp, CTA) – 1:1 z oryginału es. */
import type { ReactNode } from "react";

export type IconBoxIcon = "puzzle" | "cog" | "users";

const boxes: { icon: IconBoxIcon; body: ReactNode }[] = [
  {
    icon: "puzzle",
    body: (
      <>
        <b>Indoor Play Concept </b>es una empresa familiar que nació de una convicción sencilla: que cada espacio puede
        ser único si se aborda con corazón y atención. Tratamos cada proyecto de forma individual, escuchando la visión
        del inversor, porque creemos que la conversación y la comprensión de las necesidades son la clave para crear un
        buen diseño. Nunca prometemos lo imposible. Preferimos hablar con honestidad, aunque eso suponga un camino más
        difícil. Para nosotros cuentan la palabra cumplida, la calidad y el cumplimiento de plazos. Son tres valores a
        los que nunca renunciamos.
      </>
    ),
  },
  {
    icon: "cog",
    body: (
      <>
        <b>Nos dedicamos al diseño, la producción y el montaje de zonas de juego blandas para interiores.</b> Todo lo
        que creamos se produce con nosotros, en Polonia, desde la idea hasta el módulo final. No optamos por medias
        tintas ni utilizamos materiales de origen desconocido. Creemos que la seguridad y la solidez no son un extra,
        sino la base. Hemos trabajado en muchos proyectos diferentes, desde pequeños rincones hasta grandes zonas, pero
        para nosotros cada uno tiene el mismo valor. Independientemente de la escala, cada cliente está al mismo nivel,
        porque el respeto en la colaboración no depende del tamaño del proyecto.
      </>
    ),
  },
  {
    icon: "users",
    body: (
      <>
        Con los años hemos aprendido que en este sector no se puede quedarse quieto. Por eso evolucionamos
        constantemente: aprendemos, probamos nuevas soluciones, perfeccionamos procesos y buscamos formas aún mejores
        de combinar seguridad, estética y funcionalidad. Nuestro lema es dejar siempre una buena impresión. Una que no
        requiera explicaciones y deje tranquilidad y satisfacción por un trabajo bien hecho. Consideramos un proyecto
        terminado solo cuando el cliente tiene en sus manos la documentación completa, la certificación y la certeza de
        que puede contar con nosotros. Aunque en realidad sabemos que la colaboración nunca termina, porque las buenas
        relaciones siempre llevan a nuevas historias compartidas.
      </>
    ),
  },
];

export const oNasView = {
  intro: {
    kicker: "Sobre nosotros",
    title: "Conoce Indoor Play Concept",
    lead: "Creamos zonas de juego seguras, innovadoras y fiables. Descubre más sobre nuestra misión, valores y equipo.",
  },
  whoWeAre: {
    heading: "¿Quiénes somos?",
    boxes,
  },
  mission: { heading: "Nuestra misión" },
  why: { heading: "¿Por qué elegir IPC?" },
  offer: { heading: "Qué ofrecemos" },
  safety: { heading: "Seguridad y calidad" },
  team: {
    eyebrow: "EQUIPO",
    heading: "Las personas que crean Indoor Play Concept",
    imageTitle: "Indoor Play Concept Team (1)",
  },
  founder: {
    eyebrow: "FUNDADOR",
    heading: "Rafał Nowicki",
    imageTitle: "Rafał Nowicki",
  },
  cta: {
    heading: "Hablemos de tu idea",
    text: "Si estás pensando en crear o modernizar una zona de juego, simplemente escríbenos. Con gusto hablaremos de las posibilidades, te indicaremos por dónde empezar y pensaremos juntos qué tiene más sentido en tu instalación. Sin compromisos, pero con plena implicación y conocimiento concreto.",
    button: "Agenda una llamada",
  },
};
