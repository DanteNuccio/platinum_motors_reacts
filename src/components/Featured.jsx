import { featuredCars } from '../data/featured';

export default function Featured() {
  return (
    <section className="container featured">
      <header className="section-head">
        <h2>Novedades destacadas</h2>
      </header>

      <div className="cards">
        {featuredCars.map((car) => (
          <article className="card" key={car.name}>
            <img src={car.img} alt={car.alt} />
            <div className="card-body">
              <h3>{car.name}</h3>
              <p>{car.desc}</p>
              <div className="price-row">
                <span className="price">{car.price}</span>
                <a className="btn btn-small" href={car.cta}>Probar</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
