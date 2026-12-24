
import './About.css';

function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="about__container">
        <div className="about__content">
          <p className="about__eyebrow">SOBRE EL DESARROLLADOR</p>

          <h2 className="about__title" id="about-title">
            Hola, soy Santiago Chávez
          </h2>

          <p className="about__description">
            Soy desarrollador frontend junior y me apasiona crear
            aplicaciones web funcionales, intuitivas y responsivas.
            Disfruto transformar ideas en experiencias digitales
            mediante tecnologías modernas.
          </p>

          <p className="about__description">
            Recipe Explorer es mi proyecto final de TripleTen.
            Fue desarrollado con React, JavaScript, HTML y CSS,
            integrando TheMealDB para descubrir recetas de cocina
            de diferentes partes del mundo.
          </p>
        </div>

        <div className="about__technologies">
          <h3 className="about__subtitle">Tecnologías utilizadas</h3>

          <ul className="about__list" aria-label="Tecnologías del proyecto">
            <li>React</li>
            <li>JavaScript</li>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>React Router</li>
            <li>REST API</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
