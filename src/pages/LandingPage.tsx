import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import lunchPhoto from '../assets/lunch.jpg';
import './LandingPage.scss';

const feedbackEmail = import.meta.env.VITE_FEEDBACK_EMAIL?.trim();
const draftKey = 'food-app:feedback-draft';

const benefits = [
  ['Ланч на ваш вкус', 'Выбирайте суп, горячее, салат, напиток и десерт из меню и составляйте свои комбинации.'],
  ['Стоимость сразу видна', 'Цены указаны у каждого блюда, а итоговая сумма меняется по мере выбора.'],
  ['Доставка по Москве', 'Закажите доставку как можно скорее или выберите удобное время с 7:00 до 23:00.'],
];

function readDraft() {
  const empty = { name: '', email: '', message: '' };
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(draftKey) ?? '{}') } as typeof empty;
  } catch {
    return empty;
  }
}

function FeedbackForm() {
  const [draft] = useState(readDraft);
  const [notice, setNotice] = useState('');

  function handleFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !message) {
      setNotice('Укажите имя и напишите сообщение.');
      return;
    }

    if (feedbackEmail) {
      const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
      window.location.href = 'mailto:' + feedbackEmail + '?subject=' + encodeURIComponent('Обратная связь — Food Construct') + '&body=' + body;
      setNotice('Письмо подготовлено. Отправьте его в почтовом приложении.');
      return;
    }

    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ name, email, message }));
      setNotice('Черновик сохранён в этой вкладке. Сообщение не отправлено.');
    } catch {
      setNotice('Не удалось сохранить черновик в браузере.');
    }
  }

  return (
    <form className="row g-3 p-3 p-sm-4 landing-form" onSubmit={handleFeedback} onChange={() => setNotice('')}>
      <div className="col-md-6">
        <label className="form-label fw-semibold" htmlFor="feedback-name">Имя</label>
        <input className="form-control" id="feedback-name" name="name" autoComplete="name" defaultValue={draft.name} required maxLength={100} />
      </div>
      <div className="col-md-6">
        <label className="form-label fw-semibold" htmlFor="feedback-email">Email</label>
        <input className="form-control" id="feedback-email" name="email" type="email" autoComplete="email" defaultValue={draft.email} required maxLength={254} />
      </div>
      <div className="col-12">
        <label className="form-label fw-semibold" htmlFor="feedback-message">Сообщение</label>
        <textarea className="form-control" id="feedback-message" name="message" rows={4} defaultValue={draft.message} required maxLength={2000} />
      </div>
      <div className="col-12">
        <button className="btn btn-success px-4 py-2 fw-semibold" type="submit">
          {feedbackEmail ? 'Подготовить письмо' : 'Сохранить черновик'}
        </button>
        {!feedbackEmail && <p className="small mt-2"></p>}
        <p className="small mt-2" role="status">{notice}</p>
      </div>
    </form>
  );
}

export default function LandingPage() {
  return (
    <div className="landing-page">
      <section className="landing-hero py-5" aria-labelledby="landing-title">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-5">
              <p className="landing-brand fw-bold mb-3">Food Construct</p>
              <h2 className="landing-title fw-bold mb-3" id="landing-title">Бизнес-ланч с доставкой по Москве</h2>
              <p className="fs-5 mb-4">Выберите любимые блюда и соберите обед на свой вкус. Доставим домой или в офис.</p>
              <Link className="btn btn-success btn-lg px-4 fw-semibold" to="/lunch">Собрать ланч</Link>
            </div>
            <div className="col-lg-7">
              <img className="landing-photo img-fluid w-100" src={lunchPhoto} width="2560" height="1707"
                alt="Горячие блюда, салаты и напитки для обеда" />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="benefits-title">
        <h2 className="fw-bold mb-4" id="benefits-title">Почему Food Construct</h2>
        <div className="row g-3">
          {benefits.map(([title, description]) => (
            <div className="col-12 col-md-4" key={title}>
              <article className="landing-benefit h-100 p-4">
                <h3 className="fs-5 fw-bold mb-2">{title}</h3>
                <p>{description}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      <section className="container" aria-labelledby="lunch-cta-title">
        <div className="landing-cta p-4 p-md-5">
          <div className="row g-3 align-items-center justify-content-between">
            <div className="col-md">
              <h2 className="fw-bold mb-2" id="lunch-cta-title">Что сегодня на обед?</h2>
              <p>Откройте меню и выберите, что добавить в свой ланч.</p>
            </div>
            <div className="col-md-auto">
              <Link className="btn btn-light btn-lg px-4 fw-semibold" to="/lunch">Перейти к меню</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="feedback-title">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-5">
            <h2 className="fw-bold mb-3" id="feedback-title">Контакты и обратная связь</h2>
            <p className="mb-3">Есть вопрос по меню или доставке? Напишите нам.</p>
            <address className="mb-0">
              <span className="d-block fw-semibold">Москва</span>
              <span className="d-block">Доставка с 7:00 до 23:00</span>
              {feedbackEmail ? <a href={'mailto:' + feedbackEmail}>{feedbackEmail}</a> : <span className="d-block">Учебный номер +7 (000) 000-00-00</span>}
            </address>
          </div>
          <div className="col-lg-7"><FeedbackForm /></div>
        </div>
      </section>
    </div>
  );
}
