import "../estilos/sobreMi.css";
import AnimatedSection from "../componentes/AnimatedSection";

import { FaDiagramProject, FaCode, FaBug } from "react-icons/fa6";

function SobreMi() {
  return (
    <AnimatedSection className="sobre-mi">
      <section className="presentacion">
        <h1>Sobre mí</h1>

        <p>
          Soy estudiante avanzada de la{" "}
          <strong> Licenciatura en Sistemas de la Información </strong>
          en la Universidad Nacional del Nordeste (UNNE), con formación como
          <strong> Analista Programadora Universitaria</strong>.
        </p>

        <p>
          Mi formación académica abarca distintas áreas de la informática, entre
          ellas ingeniería de software, análisis y diseño de sistemas,
          programación, bases de datos, redes de computadoras y sistemas
          operativos. A través de proyectos académicos pude aplicar estos
          conocimientos en el diseño y desarrollo de soluciones tecnológicas.
          Además, complementé mi formación con capacitaciones en testing de
          software, metodologías ágiles y accesibilidad web.
        </p>

        <p>
          Me interesa comprender los problemas, analizar distintas alternativas
          y participar en la creación de soluciones tecnológicas funcionales y
          centradas en el usuario. Disfruto aprender nuevas herramientas,
          trabajar en equipo y enfrentar desafíos que me permitan seguir
          ampliando mis conocimientos.
        </p>

        <p>
          Actualmente me encuentro en la búsqueda de mi primera experiencia
          profesional, donde pueda aportar lo aprendido durante mi formación,
          involucrarme en proyectos reales y continuar creciendo
          profesionalmente.
        </p>
      </section>

      <section className="areas-interes">
        <h2>Áreas de interés</h2>

        <div className="columnas">
          <article>
            <h3>
              <FaDiagramProject /> Análisis y Diseño de Sistemas
            </h3>
            <p>
              Análisis de requerimientos, modelado de procesos y diseño de
              soluciones informáticas para comprender y resolver necesidades
              concretas.
            </p>
          </article>

          <article>
            <h3>
              <FaCode /> Desarrollo de Software
            </h3>
            <p>
              Creación de aplicaciones web y APIs, integración de servicios y
              conexión con bases de datos para construir soluciones funcionales.
            </p>
          </article>

          <article>
            <h3>
              <FaBug /> Testing y Calidad de Software
            </h3>
            <p>
              Diseño y ejecución de pruebas funcionales, identificación de
              defectos y aplicación de criterios de calidad y accesibilidad para
              mejorar la confiabilidad y la experiencia de uso.
            </p>
          </article>
        </div>
      </section>

      <section className="complementario">
        <p className="destacado">
          Disfruto aprender, crear y transformar ideas en soluciones.
        </p>
      </section>
    </AnimatedSection>
  );
}

export default SobreMi;
