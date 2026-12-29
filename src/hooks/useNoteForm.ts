import { useEffect, useRef, useState, type FormEvent } from 'react';
import { gsap } from 'gsap';
import { usePortfolio } from '@/context/PortfolioContext';
import { EMAIL, WEB3FORMS_KEY, presets, topics } from '@/data/contact';
import { prefersReducedMotion } from '@/lib/dom';
import { i18n, type Dictionary } from '@/data/i18n';

type Field = 'name' | 'email' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, keyof Dictionary>>;

interface Sent {
  time: string;
  topic: string;
  sender: string;
  message: string;
  mailto: string;
  delivered: boolean;
}

const EMPTY: Values = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELDS: Field[] = ['name', 'email', 'message'];

function validate(field: Field, value: string): keyof Dictionary | undefined {
  const v = value.trim();
  if (field === 'name') return !v ? 'err_name_req' : v.length < 2 ? 'err_name_min' : undefined;
  if (field === 'email') return !v ? 'err_email_req' : !EMAIL_PATTERN.test(v) ? 'err_email_inv' : undefined;
  return !v ? 'err_msg_req' : v.length < 10 ? 'err_msg_min' : undefined;
}

export function useNoteForm() {
  const { lang, showToast, playSfx } = usePortfolio();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [topic, setTopic] = useState(topics[0].value);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent && !prefersReducedMotion()) {
      gsap.fromTo(successRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
    }
  }, [sent]);

  const length = values.message.trim().length;
  const filled = {
    name: values.name.trim().length > 0,
    email: EMAIL_PATTERN.test(values.email.trim()),
    message: length >= 10,
  };
  const score =
    (filled.name ? 30 : 0) + (filled.email ? 35 : 0) + (filled.message ? 35 : Math.round((length / 10) * 20));

  const change = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: validate(field, value) }));
  };
  const blur = (field: Field) => setErrors((current) => ({ ...current, [field]: validate(field, values[field]) }));

  const addPreset = (key: keyof typeof presets) => {
    const snippet = presets[key][lang];
    const current = values.message.trim();
    change('message', current ? `${current}\n${snippet}` : snippet);
    messageRef.current?.focus();
    playSfx('switch');
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Errors = {
      name: validate('name', values.name),
      email: validate('email', values.email),
      message: validate('message', values.message),
    };
    setErrors(next);
    const firstBad = FIELDS.find((field) => next[field]);
    if (firstBad) {
      ({ name: nameRef, email: emailRef, message: messageRef })[firstBad].current?.focus();
      showToast(lang === 'id' ? 'PERIKSA KOLOM // VALIDASI GAGAL' : 'CHECK FIELDS // VALIDATION ERROR');
      return;
    }

    setSending(true);
    void send();
  };

  const send = async () => {
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const subject = `[${topic}] Note from ${name}`;
    const body = `From: ${name} <${email}>\nTopic: ${topic}\n\n${message}`;
    let delivered = false;
    if (WEB3FORMS_KEY) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, name, email, message: body }),
          signal: AbortSignal.timeout(10000),
        });
        delivered = response.ok && (await response.json()).success === true;
      } catch {
        delivered = false;
      }
    }
    setSent({
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      topic,
      sender: `${name} (${email})`,
      message,
      mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      delivered,
    });
    setSending(false);
    if (delivered) showToast(lang === 'id' ? 'PESAN TERKIRIM' : 'MESSAGE SENT');
    else if (WEB3FORMS_KEY) showToast(i18n[lang].send_fail);
    else showToast(i18n[lang].draft_title);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setSent(null);
    window.requestAnimationFrame(() => nameRef.current?.focus());
  };

  return {
    values, errors, filled, length, score, complete: score === 100, topic, setTopic,
    placeholder: (topics.find((item) => item.value === topic) ?? topics[0]).placeholder[lang],
    sending, sent, change, blur, submit, reset, addPreset,
    nameRef, emailRef, messageRef, successRef,
  };
}
