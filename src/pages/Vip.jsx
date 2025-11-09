import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PLANS = [
  {
    id: 'Silver',
    subtitle: 'Entrada al club',
    month: 79,
    annual: 806,
    featured: false,
    variant: '', // base
    features: [
      'Invitación a 2 eventos al año',
      'Acceso anticipado a stock',
      'Asesoría prioritaria por WhatsApp',
    ],
  },
  {
    id: 'Gold',
    subtitle: 'Experiencia completa',
    month: 149,
    annual: 1520,
    featured: true,
    variant: 'plan-card--featured',
    features: [
      'Track Days (2 por año)',
      'Eventos privados trimestrales',
      'Concierge 24/7',
      'Prioridad 48h en preventas',
    ],
  },
  {
    id: 'Black',
    subtitle: 'Todo y más',
    month: 299,
    annual: 3050,
    featured: false,
    variant: 'plan-card--black',
    features: [
      'Eventos ilimitados y pases VIP',
      'Gestión de compra/venta premium',
      'Vehículo de cortesía en service',
      'Atención en showroom fuera de horario',
    ],
  },
];

export default function Vip() {
  // Billing toggle (false = mensual, true = anual)
  const [annual, setAnnual] = useState(false);

  // Modal
  const [open, setOpen] = useState(false);
  const [chosenPlan, setChosenPlan] = useState('Gold');

  // Form (controlado)
  const [form, setForm] = useState({
    plan: 'Gold',
    nombre: '',
    email: '',
    telefono: '',
    preferencia: 'whatsapp',
  });
  const [status, setStatus] = useState('');

  const toggleBilling = () => setAnnual(a => !a);

  const openModal = (plan) => {
    setChosenPlan(plan);
    setForm(f => ({ ...f, plan }));
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setStatus('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Enviando...');
    setTimeout(() => {
      setStatus('✅ ¡Gracias! Te contactaremos a la brevedad.');
      // Reseteo amable pero dejo el plan elegido
      setForm(f => ({
        ...f,
        nombre: '',
        email: '',
        telefono: '',
        preferencia: 'whatsapp',
      }));
    }, 1000);
  };

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="vip-hero" role="img" aria-label="Experiencia VIP exclusiva">
          <div className="vip-hero__overlay" />
          <div className="container vip-hero__content">
            <p className="overline">Membresía</p>
            <h1>VIP <span>PLATINUM</span></h1>
            <p className="lead">
              Acceso prioritario a unidades, eventos privados y atención concierge 24/7.
            </p>
          </div>
        </section>

        {/* PERKS */}
        <section className="container perks">
          <article className="perk">
            <div className="perk__icon">🏎️</div>
            <h3>Track Days</h3>
            <p>Invitaciones a jornadas de pista exclusivas con instructores.</p>
          </article>

          <article className="perk">
            <div className="perk__icon">🕰️</div>
            <h3>Prioridad</h3>
            <p>Lista preferencial para reservas y lanzamientos.</p>
          </article>

          <article className="perk">
            <div className="perk__icon">🥂</div>
            <h3>Eventos</h3>
            <p>After-hours, previews y experiencias con marcas aliadas.</p>
          </article>

          <article className="perk">
            <div className="perk__icon">🤝</div>
            <h3>Concierge</h3>
            <p>Asesor dedicado para compras, trámites y logística.</p>
          </article>
        </section>

        {/* PLANS */}
        <section className="container plans">
          <h2 className="section-title">Elegí tu nivel</h2>

          <div className="billing-toggle center" aria-label="Selector de facturación">
            <span className="muted">Mensual</span>
            <label className="switch" aria-live="polite">
              <input
                type="checkbox"
                checked={annual}
                onChange={toggleBilling}
                aria-label="Cambiar a facturación anual"
              />
              <span className="slider" />
            </label>
            <span className="muted">
              Anual <small className="badge-save">-15%</small>
            </span>
          </div>

          <div className="plans-grid">
            {PLANS.map(p => {
              const price = annual ? p.annual : p.month;
              const period = annual ? '/año' : '/mes';
              return (
                <article key={p.id} className={`plan-card ${p.variant}`}>
                  <div className="plan-card__edge" />
                  {p.featured && <div className="badge">Más elegido</div>}

                  <header className="plan-card__head">
                    <h3>{p.id}</h3>
                    <p className="subtitle">{p.subtitle}</p>
                  </header>

                  <div className="plan-card__price">
                    <span className="amount">$</span>
                    <strong className="price-val">{price}</strong>
                    <span className="period">{period}</span>
                  </div>

                  <ul className="plan-card__features">
                    {p.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>

                  <button className="btn-cta" onClick={() => openModal(p.id)}>
                    Elegir plan
                  </button>
                </article>
              );
            })}
          </div>

          <p className="small muted center">
            * Los precios son referenciales y pueden variar según beneficios y disponibilidad.
          </p>
        </section>
      </main>

      {/* MODAL */}
      <div
        className="modal"
        role="dialog"
        aria-labelledby="vipModalTitle"
        aria-hidden={open ? 'false' : 'true'}
        style={{ display: open ? 'flex' : 'none' }}
      >
        <div className="modal__dialog">
          <button className="modal__close" aria-label="Cerrar" onClick={closeModal}>✕</button>

          <header className="modal__header">
            <h3 id="vipModalTitle">Quiero el plan <span>{chosenPlan}</span></h3>
            <p className="muted">Dejanos tus datos y te contactamos para abonarlo.</p>
          </header>

          <form className="form grid" onSubmit={handleSubmit}>
            <input type="hidden" name="plan" value={form.plan} />

            <label>
              Nombre y apellido
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre completo"
                required
                value={form.nombre}
                onChange={handleChange}
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                placeholder="tu@email.com"
                required
                value={form.email}
                onChange={handleChange}
              />
            </label>

            <label>
              Teléfono
              <input
                type="tel"
                name="telefono"
                placeholder="+54 9 ..."
                required
                value={form.telefono}
                onChange={handleChange}
              />
            </label>

            <label>
              Preferencia de contacto
              <select
                name="preferencia"
                required
                value={form.preferencia}
                onChange={handleChange}
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="llamada">Llamada</option>
                <option value="email">Email</option>
              </select>
            </label>

            <button className="btn-cta" type="submit">Enviar</button>
            <span className="form-status" aria-live="polite">{status}</span>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
