'use client';

import { usePortfolio } from '@/context/PortfolioContext';
import { topics } from '@/data/contact';
import { useNoteForm } from '@/hooks/useNoteForm';
import { cx } from '@/lib/dom';

export default function NoteForm() {
  const { t, lang } = usePortfolio();
  const {
    values, errors, filled, length, score, complete, topic, setTopic, placeholder,
    sending, sent, change, blur, submit, reset, addPreset,
    nameRef, emailRef, messageRef, successRef,
  } = useNoteForm();

  return (
    <div id="connect-note-card" className="connect-fade-item spotlight-card relative lg:col-span-7 rounded-sm bg-dark-surface-low border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-6">
      <span className="manifesto-corner pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-dark-outline-variant" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-dark-outline-variant" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-dark-outline-variant" aria-hidden="true" />
      <span className="manifesto-corner pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-dark-outline-variant" aria-hidden="true" />
      <div className="flex flex-col gap-3 border-b border-dark-outline-variant pb-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-title text-title-lg text-dark-primary">{t.form_title}</h3>
          <span id="form-readiness-label" className={cx("font-mono text-mono-sm uppercase tabular-nums", complete ? 'text-status-active' : 'text-dark-outline')}>{complete ? `100% // ${t.form_ready}` : `${score}% // ${t.form_eta}`}</span>
        </div>
        <div className="h-0.5 w-full bg-dark-outline-variant/50 rounded-full overflow-hidden">
          <div id="form-readiness-bar" className={cx("h-full w-full origin-left transition-transform duration-300 ease-out", complete ? 'bg-status-active' : 'bg-dark-accent')} style={{ transform: `scaleX(${score / 100})` }} />
        </div>
      </div>
      <form id="note-form" className="flex flex-col gap-5" onSubmit={submit} noValidate hidden={sent !== null}>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-dark-outline">{t.form_topic}</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.form_topic_aria}>
            {topics.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === topic}
                onClick={() => setTopic(value)}
                className={cx(
                  'topic-chip btn-tactile px-3 py-1.5 rounded-sm border font-mono text-mono-sm uppercase',
                  value === topic
                    ? 'bg-dark-accent border-dark-accent text-dark-on-accent'
                    : 'bg-dark-surface border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-accent',
                )}
              >
                {label[lang]}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm uppercase text-dark-outline transition-colors">{t.form_name}</span>
              <span id="dot-name" className={cx("w-1.5 h-1.5 rounded-full transition-colors", filled.name ? 'bg-status-active' : 'bg-dark-outline-variant')} aria-hidden="true" />
            </div>
            <input type="text" id="note-name" required autoComplete="name" className={cx("w-full rounded-sm bg-dark-surface border px-4 py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-accent focus:ring-0 transition-colors", errors.name ? 'border-red-400' : 'border-dark-outline-variant')} ref={nameRef} value={values.name} onChange={(event) => change('name', event.target.value)} onBlur={() => blur('name')} aria-invalid={Boolean(errors.name)} placeholder={t.form_name_placeholder} />
            <span id="err-name" className="font-mono text-mono-sm text-red-400" hidden={!errors.name}>{errors.name && t[errors.name]}</span>
          </label>
          <label className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm uppercase text-dark-outline transition-colors">{t.form_email}</span>
              <span id="dot-email" className={cx("w-1.5 h-1.5 rounded-full transition-colors", filled.email ? 'bg-status-active' : 'bg-dark-outline-variant')} aria-hidden="true" />
            </div>
            <input type="email" id="note-email" inputMode="email" required autoComplete="email" className={cx("w-full rounded-sm bg-dark-surface border px-4 py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-accent focus:ring-0 transition-colors", errors.email ? 'border-red-400' : 'border-dark-outline-variant')} ref={emailRef} value={values.email} onChange={(event) => change('email', event.target.value)} onBlur={() => blur('email')} aria-invalid={Boolean(errors.email)} placeholder="name@company.com" />
            <span id="err-email" className="font-mono text-mono-sm text-red-400" hidden={!errors.email}>{errors.email && t[errors.email]}</span>
          </label>
        </div>
        <label className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-mono-sm uppercase text-dark-outline transition-colors">{t.form_msg}</span>
              <span id="dot-msg" className={cx("w-1.5 h-1.5 rounded-full transition-colors", filled.message ? 'bg-status-active' : 'bg-dark-outline-variant')} aria-hidden="true" />
            </div>
            <span id="msg-count" className={cx("font-mono text-mono-sm tabular-nums", filled.message ? 'text-status-active' : 'text-dark-outline')}>{length} / 10+</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" className="msg-preset-chip px-2.5 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-[11px] uppercase text-dark-outline hover:border-dark-accent hover:text-dark-accent transition-colors" onClick={() => addPreset('timeline')}>
              + Timeline
            </button>
            <button type="button" className="msg-preset-chip px-2.5 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-[11px] uppercase text-dark-outline hover:border-dark-accent hover:text-dark-accent transition-colors" onClick={() => addPreset('scope')}>
              + Scope
            </button>
            <button type="button" className="msg-preset-chip px-2.5 py-1 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-[11px] uppercase text-dark-outline hover:border-dark-accent hover:text-dark-accent transition-colors" onClick={() => addPreset('intro')}>
              + Intro
            </button>
          </div>
          <textarea id="note-message" rows={4} required className={cx("w-full rounded-sm bg-dark-surface border px-4 py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-accent focus:ring-0 transition-colors", errors.message ? 'border-red-400' : 'border-dark-outline-variant')} ref={messageRef} value={values.message} onChange={(event) => change('message', event.target.value)} onBlur={() => blur('message')} aria-invalid={Boolean(errors.message)} placeholder={placeholder} />
          <span id="err-message" className="font-mono text-mono-sm text-red-400" hidden={!errors.message}>{errors.message && t[errors.message]}</span>
        </label>
        <div id="connect-packet-preview" className={cx("rounded-sm bg-dark-surface/70 border border-dark-outline-variant/70 px-3.5 py-2 font-mono text-[11px] uppercase truncate tabular-nums", complete ? 'text-status-active border-status-active/40' : 'text-dark-outline')}>PACKET // {(topics.find((item) => item.value === topic)?.label[lang] ?? topic).toUpperCase()} · {filled.name ? values.name.trim().toUpperCase().slice(0, 18) : 'ANON'} · {complete ? 'READY' : `${score}%`}</div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <span className="font-mono text-mono-sm text-dark-outline">{t.form_direct}</span>
          <button type="submit" id="form-submit-btn" className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-md uppercase hover:opacity-90 transition-opacity disabled:opacity-60" disabled={sending} style={complete ? { boxShadow: '0 0 22px rgba(224, 177, 92, 0.32)' } : undefined}>
            <span id="form-submit-label">{sending ? t.form_sending : t.form_submit}</span>
            <span id="form-submit-arrow">→</span>
          </button>
        </div>
      </form>
      <div id="form-success-state" className="rounded-sm bg-dark-surface border border-status-active/50 p-6 flex flex-col gap-5" ref={successRef} hidden={sent === null}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-outline-variant pb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface-low border border-status-active/40 font-mono text-mono-sm uppercase text-status-active">
            <span className="w-2 h-2 rounded-full bg-status-active animate-pulse" aria-hidden="true" />
            <span>{sent?.delivered ? 'SENT' : 'DRAFT'}</span>
          </span>
          <span id="success-timestamp" className="font-mono text-mono-sm text-dark-outline tabular-nums">{sent?.time}</span>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="font-display text-headline-md text-dark-primary">{sent?.delivered ? t.sent_title : t.draft_title}</h4>
          <p className="font-body text-body-md text-dark-on-surface-variant">{sent?.delivered ? t.sent_desc : t.draft_desc}</p>
        </div>
        <div className="rounded-sm bg-dark-surface-low border border-dark-outline-variant p-4 flex flex-col gap-2.5 font-mono text-mono-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-dark-outline uppercase">TOPIC</span>
            <span id="success-topic" className="text-dark-accent uppercase">{sent?.topic}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-dark-outline uppercase">FROM</span>
            <span id="success-sender" className="text-dark-primary text-right">{sent?.sender}</span>
          </div>
          <div className="flex flex-col gap-1 pt-2 border-t border-dark-outline-variant">
            <span className="text-dark-outline uppercase">PAYLOAD</span>
            <p id="success-message" className="font-body text-body-sm text-dark-on-surface-variant line-clamp-3">{sent?.message}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button type="button" id="form-reset-btn" className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-dark-surface-low border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-primary hover:border-dark-accent hover:text-dark-accent transition-colors" onClick={reset}>
            <span>←</span>
            <span>{t.form_success_reset}</span>
          </button>
          <a id="form-mailto-btn" href={sent?.mailto} className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-dark-accent text-dark-on-accent font-mono text-mono-sm uppercase hover:opacity-90 transition-opacity">
            <span>{t.form_success_mailto}</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
