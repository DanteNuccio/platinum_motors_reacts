import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function DriveTest() {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phone: '',
    model: '',
    city: '',
    date: '',
    time: '',
    message: '',
    policy: false,
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.policy) {
      setStatus('⚠️ Debes aceptar la política de privacidad.');
      return;
    }
    setStatus('Enviando...');
    setTimeout(() => {
      setStatus('✅ Solicitud enviada con éxito.');
      setFormData({
        fullname: '',
        email: '',
        phone: '',
        model: '',
        city: '',
        date: '',
        time: '',
        message: '',
        policy: false,
      });
    }, 1500);
  };

  return (
    <>
      <Header />
      <main className="container narrow" role="main">
        <header className="page-head">
          <h1>Agendar Drive Test</h1>
          <p>Coordiná tu prueba en 24 hs.</p>
        </header>

        <div className="banner-img">
          <img src="/img/drive_banner.jpg" alt="Drive Test banner" />
        </div>

        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="grid">
            <div className="field">
              <label htmlFor="fullname">Nombre y Apellido</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="Ej: Sara Jiménez"
                value={formData.fullname}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Ej: sara@mail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Ej: +54 9 351 123 4567"
                pattern="^[+\d][\d\s()-]{6,}$"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <small className="hint">Podés usar +54, espacios o guiones.</small>
            </div>

            <div className="field">
              <label htmlFor="model">Modelo</label>
              <select
                id="model"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
              >
                <option value="">Seleccioná un modelo</option>
                <option>Ferrari 296 GTB</option>
                <option>Ferrari Roma</option>
                <option>Porsche 911 Turbo S</option>
                <option>Aston Martin DB12</option>
                <option>Aston Martin Vantage</option>
                <option>Pagani Huayra</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="city">Ciudad</label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              >
                <option value="">Seleccioná tu ciudad</option>
                <option>Córdoba</option>
                <option>Buenos Aires</option>
                <option>Rosario</option>
                <option>Mendoza</option>
                <option>Salta</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="date">Fecha</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="time">Horario</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                min="10:00"
                max="18:00"
                required
              />
              <small className="hint">Atención: 10:00–18:00 hs</small>
            </div>

            <div className="field field--full">
              <label htmlFor="message">Comentarios (opcional)</label>
              <textarea
                id="message"
                name="message"
                placeholder="Contanos si preferís transmisión, color, etc."
                rows="4"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <label className="checkbox field--full">
              <input
                type="checkbox"
                id="policy"
                name="policy"
                checked={formData.policy}
                onChange={handleChange}
                required
              />
              <span>
                Acepto la <a href="#">política de privacidad</a>
              </span>
            </label>
          </div>

          <div className="cta-row">
            <button className="btn btn-primary" type="submit">
              Solicitar turno
            </button>
            <span aria-live="polite" className="form-status">
              {status}
            </span>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
