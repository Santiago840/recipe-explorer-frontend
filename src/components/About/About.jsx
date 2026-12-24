import './About.css';

function About() {
  return (
    <section className="about">
      <div className="about__content">
        <p className="about__eyebrow">SOBRE NOSOTROS</p>

        <h2 className="about__title">
          Cocinar algo delicioso nunca fue tan fácil
        </h2>

        <p className="about__description">
          Recipe Explorer te ayuda a descubrir recetas de
          diferentes partes del mundo. Explora ingredientes,
          conoce nuevas preparaciones y guarda tus recetas
          favoritas para disfrutarlas cuando quieras.
        </p>
      </div>
    </section>
  );
}

export default About;