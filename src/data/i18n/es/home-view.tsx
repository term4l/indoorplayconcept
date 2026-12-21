/** Teksty strony głównej (/es/) – 1:1 z oryginału es (propozycje: patrz uwagi/braki/es-widoki.md). */
import type { ReactNode } from "react";
import type { ArrangementScale } from "@/data/content/home";

export type Arrangement = {
  scale: ArrangementScale;
  eyebrow: string;
  title: string;
  body: ReactNode;
  alt: string;
};

const arrangements: Arrangement[] = [
  {
    scale: "s",
    eyebrow: "salas de juego pequeñas",
    title: "Espacios pequeños (30 a 100 m²)",
    alt: "",
    body: (
      <>
        <p>Una zona compacta de juegos es un complemento discreto que atrae de forma natural a familias con niños pequeños. Los niños tienen un espacio seguro para jugar, y los padres pueden disfrutar tranquilamente de la oferta, en un restaurante, una cafetería u otro establecimiento de servicios. Es una estrategia simple y eficaz: los niños juegan, los padres se quedan más tiempo, consumen más y vuelven con mayor frecuencia. Un <strong>fabricante de parques infantiles interiores</strong> puede diseñarlo para maximizar ese efecto.</p>
        <p>En 30 a 100 m² se puede crear una zona modular y estética que ocupa poco espacio y, al mismo tiempo, ofrece movimiento y diversión a los niños. Es una inversión que funciona casi sola: aumenta el tiempo de permanencia, impulsa las ventas y atrae a familias con niños, sin necesidad de una atracción principal ni de un gran marketing. Como <strong>fabricante de parques infantiles interiores</strong>, lo planteamos para que sea rentable desde el inicio.</p>
        <p>En este formato, la sala de juegos es una herramienta de negocio: no es la estrella del local, pero apoya los ingresos de forma eficaz al ofrecer a las familias comodidad y seguridad, y a ti, un retorno de inversión medible. Un <strong>fabricante de parques infantiles interiores</strong> traduce esto en decisiones concretas de diseño.</p>
      </>
    ),
  },
  {
    scale: "m",
    eyebrow: "salas de juego medianas",
    title: "Instalaciones medianas (100 a 700 m²)",
    alt: "",
    body: (
      <>
        <p>Las estructuras en esta escala pueden funcionar con éxito como instalaciones de ocio independientes, y también encajan muy bien como parte de un complejo mayor, generando ingresos independientemente de otros elementos de la inversión. Un <strong>fabricante de parques infantiles interiores</strong> dimensiona el proyecto para que opere de forma eficiente.</p>
        <p>En proyectos de este tipo conviene planificar desde el inicio una estrategia de ampliación para los próximos años, así la instalación mantiene su atractivo y sigue atrayendo visitantes, en lugar de exponerse al riesgo de que la comunidad local se “aburra”. La incorporación regular de nuevos módulos o atracciones ayuda a construir fidelidad y mantener una alta afluencia. Un <strong>fabricante de parques infantiles interiores</strong> puede preparar esta evolución de forma modular.</p>
        <p>En superficies de 100 a 700 m² es posible diseñar una amplia gama de atracciones deportivas y de entretenimiento, desde zonas de actividad física hasta espacios temáticos. La forma final del proyecto depende principalmente de la altura del edificio, pero a esta escala las limitaciones son mucho menores que en instalaciones pequeñas. Con un <strong>fabricante de parques infantiles interiores</strong>, la altura y el flujo se aprovechan mejor.</p>
        <p>Antes de elegir la ubicación de la inversión, conviene asegurarse de que el edificio ofrece suficientes plazas de aparcamiento, un acceso cómodo al transporte público y una infraestructura capaz de atender eficazmente a un gran número de visitantes. Un <strong>fabricante de parques infantiles interiores</strong> también puede validar requisitos operativos.</p>
        <p>Son elementos clave que influyen en la comodidad de los visitantes y, por tanto, en un retorno de inversión estable y rápido. Un <strong>fabricante de parques infantiles interiores</strong> los tiene en cuenta desde la fase de auditoría.</p>
      </>
    ),
  },
  {
    scale: "xl",
    eyebrow: "salas de juego grandes",
    title: "Grandes naves (700 a 2000+ m²)",
    alt: "",
    body: (
      <>
        <p>Las grandes naves de 700 a 2000+ m² son inversiones de alcance nacional que pueden convertirse en un icono de entretenimiento y prestigio, atrayendo clientes de un área amplia y generando un flujo estable de visitantes. Un <strong>fabricante de parques infantiles interiores</strong> ayuda a estructurar esa ambición.</p>
        <p>Ya en la fase de planificación es necesario crear un plan maestro que incluya una combinación atractiva de zonas para niños, adolescentes y adultos, espacio para futuras ampliaciones e integración de sistemas modernos de gestión, colas y analítica. Un <strong>fabricante de parques infantiles interiores</strong> coordina estos elementos para que funcionen como un todo.</p>
        <p>Este tipo de instalaciones requiere una logística de flujos bien pensada, alta capacidad, una infraestructura de soporte desarrollada y los máximos estándares de seguridad, lo que garantiza un funcionamiento fluido y comodidad para los visitantes. Un <strong>fabricante de parques infantiles interiores</strong> lo asegura desde el diseño.</p>
        <p>En esta escala de inversión también es clave, ya en el diseño, cuidar la arquitectura del edificio y prever espacios funcionales como guardarropas o zonas con taquillas para los visitantes, lo que eleva significativamente el estándar de servicio. Un <strong>fabricante de parques infantiles interiores</strong> lo traduce en recorridos y zonas operativas claras.</p>
        <p>Para diferenciarse de la competencia, también son clave los elementos premium: atracciones interactivas, escenografía y diseño cuidados, una marca única y una experiencia integral del cliente, respaldada por una estrategia de marketing y una puesta en escena prestigiosa de eventos. Un <strong>fabricante de parques infantiles interiores</strong> puede construir esa coherencia de marca.</p>
      </>
    ),
  },
];

export const homeView = {
  hero: {
    title: "fabricante de parques infantiles interiores",
    kicker: "Costes reales • Decisiones compartidas • Resultados alcanzables",
    heading: (
      <>
        Fabricante de parques infantiles interiores
        <br /> Soluciones personalizadas <br />
        para tu negocio
      </>
    ),
    sub: "Desde cafeterías hasta grandes parques FEC",
    lead: (
      <>
        En nuestra base encontrarás proyectos de áreas de juego interiores tipo soft play en distintas escalas. Como <strong>fabricante de parques infantiles interiores</strong>, también prepararemos un concepto de sala de juegos adaptado a tu presupuesto y a tu espacio, y presentaremos todos los costes de forma transparente, opción por opción.
      </>
    ),
    cta: "Conoce proyectos de ejemplo y su coste de ejecución",
  },
  projects: {
    eyebrow: "IPC fabricante de parques infantiles interiores - nuestros proyectos",
    title: "Productos y módulos: los combinamos en un sistema coherente de áreas de juego interiores, creado por un fabricante de parques infantiles interiores",
    aside: "Decide qué necesitas",
    cta: "Descubre proyectos creados por nuestros diseñadores",
  },
  arrangements: {
    title: "Arreglos de ejemplo: fabricante de parques infantiles interiores desde microespacios hasta grandes FEC",
    aside: "Comprueba cómo puedes aprovechar el potencial de tu local con un fabricante de parques infantiles interiores",
    carouselLabel: "Arreglos de ejemplo",
    cta: "PROYECTOS ADECUADOS PARA ESTA ESCALA",
    mediaLabel: "Concepto 3D",
    items: arrangements,
  },
  process: {
    title: "Proceso de colaboración",
    aside: "Una ruta clara desde la auditoría hasta el desarrollo del local: decisiones compartidas y control de costes en cada etapa con un fabricante de parques infantiles interiores",
    carouselLabel: "Proceso de colaboración",
    ctaText: (
      <>
        Empecemos con una breve llamada, tras la cual en 48 h recibirás una primera variante con costes.
      </>
    ),
    cta: "Ver el proceso de colaboración",
  },
  faq: {
    title: "Primero diagnóstico y variantes, después decisión conjunta",
    aside: "Cero sorpresas en los costes. Respuestas concretas a las dudas más frecuentes",
    carouselLabel: "Preguntas frecuentes",
    cta: "Encuentra respuestas a tus preguntas",
  },
  caseStudies: {
    eyebrow: "fabricante de parques infantiles interiores - nuestras realizaciones",
    title: "Estudios de caso",
    before: { src: "/images/home/przed.webp", alt: "FEC Bélgica — modernización del parque de trampolines — antes" },
    after: { src: "/images/home/po.webp", alt: "FEC Bélgica — modernización del parque de trampolines — después" },
    cardTitle: "FEC Bélgica - modernización del parque de trampolines",
    tags: "Seguridad • nuevas zonas • oferta más diversa",
    body: (
      <>
        <p><strong>Objetivo del inversor</strong>: mejorar la seguridad y aumentar el atractivo de la oferta del parque de trampolines, cuya distribución era parcialmente incorrecta. La falta de suelos seguros y el número limitado de atracciones provocaban una caída de la satisfacción de los visitantes y dificultaban mantener la ventaja competitiva. Un <strong>fabricante de parques infantiles interiores</strong> debe resolver estos aspectos con enfoque operativo.</p>
        <p><strong>Nuestra solución</strong>: desmontamos parte de los trampolines existentes y creamos dos zonas, una para los más pequeños y otra para los niños mayores. Incorporamos juegos interactivos Rugged Interactive en la zona de mayores y añadimos una cancha deportiva con complementos interactivos y un AirCourt de AirTrack Factory en la zona de trampolines. Este planteamiento encaja con el estándar de un <strong>fabricante de parques infantiles interiores</strong> orientado a resultados.</p>
        <p><strong>Resultado de negocio</strong>: el centro obtuvo una oferta completa y diversa adaptada a distintos grupos de edad, aumentó el tiempo de permanencia de los visitantes y mejoró la rotación de clientes. La modernización reforzó la imagen del FEC como un lugar seguro e innovador, apoyado por un <strong>fabricante de parques infantiles interiores</strong> con experiencia.</p>
      </>
    ),
    cta: "Hablemos de un proyecto de este estilo con un fabricante de parques infantiles interiores",
  },
  testimonials: {
    title: "Opiniones de nuestros clientes",
    aside: "Los resultados importan más que las declaraciones",
    carouselLabel: "Opiniones de nuestros clientes",
  },
  magazine: {
    title: "Play Magazine / Inspiración / Conocimiento / Consejos",
    aside: "Mantente al día: una fuente práctica de conocimiento sobre salas de juego de un fabricante de parques infantiles interiores",
    cta: "ver cómo prepararse para la inversión",
  },
  about: {
    title: "Sobre nosotros",
    aside: "Fabricante de parques infantiles interiores y de zonas soft play. Diseñamos, producimos e instalamos soluciones que influyen de forma real en la afluencia, las celebraciones de cumpleaños y los ingresos",
    eyebrow: "líder en el sector de salas de juego interiores",
    cardTitle: "Indoor Play Concept",
    body: (
      <>
        <p>Diseñamos espacios que trabajan para tu éxito. Combinamos un diseño atractivo con una construcción segura y un ROI medible. Empezamos con una auditoría detallada y un concepto 3D con presupuesto, y después asumimos la responsabilidad total de cada etapa, desde la producción y el montaje hasta la puesta en marcha del centro, como <strong>fabricante de parques infantiles interiores</strong>.</p>
        <p>No terminamos la colaboración el día del montaje: también te apoyamos después de la apertura, ofreciendo servicio, asesoramiento y soporte técnico continuo. Así tienes la seguridad de que tu sala de juegos se mantiene moderna y rentable durante años, con un <strong>fabricante de parques infantiles interiores</strong> comprometido.</p>
        <p>No inviertes solo en un proyecto, sino en una relación en la que estamos del mismo lado, desde el primer boceto hasta el apoyo diario, junto a un <strong>fabricante de parques infantiles interiores</strong>.</p>
      </>
    ),
    cta: "Descubre quiénes somos y cómo trabajamos",
  },
  contact: {
    eyebrow: "¿Tienes una pregunta sobre salas de juego?",
    title: "¿Tienes espacio libre? Conviértelo en una inversión con los resultados deseados",
    lead: "Reserva una llamada de 30 minutos. Definiremos prioridades y te recomendaremos qué acciones conviene realizar primero.",
  },
};
