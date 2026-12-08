import { Arrow } from './Icons';
import React, { useState } from 'react';
import { Language, translations, paths } from '../translations';
import { trackEvent } from './GA4Tracker';

const WEB3FORMS_KEY = '1e86e7b5-86c4-4a5f-a558-35879d3aecc3';

/** The inquiry section: dark ground, closes every main page. */
export const Inquiry: React.FC<{ language: Language; headingLevel?: 'h1' | 'h2' }> = ({ language, headingLevel = 'h2' }) => {
  const t = translations[language].inquiry;
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'done'>('idle');
  const Heading = headingLevel;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_KEY,
          subject: `Neue Anfrage über metaforma-ai.com (${language.toUpperCase()})`,
          from_name: data.name,
          botcheck: data.botcheck || undefined,
        }),
        signal: controller.signal,
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        setStatus('done');
        trackEvent('generate_lead', { form: 'inquiry', project_type: data.type });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <section className="inquiry wrap grid" id="anfrage" aria-labelledby="inquiry-title">
      <div className="inquiry__head">
        <Heading id="inquiry-title" className="h2">{t.title}</Heading>
        <p className="body">{t.text}</p>
        <div className="inquiry__direct">
          <span className="label label--mute" style={{ display: 'block', marginBottom: 10 }}>{t.direct}</span>
          <a href="mailto:info@metaforma-ai.com">info@metaforma-ai.com</a>
        </div>
      </div>

      <div className="inquiry__form">
        {status === 'done' ? (
          <div className="form__done" role="status">
            <p className="h3">{t.doneTitle}</p>
            <p className="body">{t.doneText}</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="field">
              <label htmlFor="f-name">{t.name}</label>
              <input id="f-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="f-email">{t.email}</label>
              <input id="f-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field field--full">
              <label htmlFor="f-company">{t.company}</label>
              <input id="f-company" name="company" autoComplete="organization" />
            </div>
            <fieldset className="field field--full">
              <legend>{t.type}</legend>
              <div className="chips" style={{ marginTop: 8 }}>
                {t.types.map((type, i) => (
                  <label className="chip" key={type}>
                    <input type="radio" name="type" value={type} defaultChecked={i === 0} />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field field--full">
              <label htmlFor="f-message">{t.message}</label>
              <textarea id="f-message" name="message" required placeholder={t.messagePlaceholder} rows={4} />
            </div>
            <label className="consent">
              <input type="checkbox" name="consent" value="yes" required />
              <span dangerouslySetInnerHTML={{ __html: t.consent.replace('{privacy}', paths.privacy[language]) }} />
            </label>
            {status === 'error' && <p className="form__error" role="alert">{t.error}</p>}
            <div className="form__submit">
              <button className="btn" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? t.sending : t.submit}
                <Arrow className="btn__arrow" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
