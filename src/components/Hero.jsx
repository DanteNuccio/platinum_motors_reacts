export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Lujo que se conduce.</h1>
          <p>Descubrí superdeportivos Ferrari, Aston Martin, Pagani y Porsche.</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="descubrir.html">Descubrir modelos</a>
            <a className="btn btn-primary" href="drive-test.html">Agendar Drive Test</a>
          </div>
        </div>

        <div className="hero-art">
          <img src="/img/hero.jpg" alt="Showcase Platinium Motors" />
        </div>
      </div>
    </section>
  );
}
