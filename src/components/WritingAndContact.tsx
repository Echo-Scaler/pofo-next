'use client';

import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Send } from 'lucide-react';
import React, { useCallback, useState } from 'react';

import { usePreferences } from '@/context/PreferencesContext';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdenjqgn';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function WritingAndContact() {
  const { content } = usePreferences();
  const { writingSection, contactSection } = content;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contactSection.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${contactSection.email}`;
    }
  }, [contactSection.email]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      const trimmedMessage = message.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

      if (!trimmedName || !emailValid || !trimmedMessage) {
        setErrorMessage(contactSection.form.validationError);
        setStatus('error');
        return;
      }

      setStatus('submitting');
      setErrorMessage('');

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 12000);

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
          signal: controller.signal,
        });

        if (res.ok) {
          setStatus('success');
          setName('');
          setEmail('');
          setMessage('');
        } else {
          setErrorMessage(contactSection.form.errorFallbackMessage);
          setStatus('error');
        }
      } catch {
        setErrorMessage(contactSection.form.errorFallbackMessage);
        setStatus('error');
      } finally {
        window.clearTimeout(timeoutId);
      }
    },
    [name, email, message, contactSection.form.validationError, contactSection.form.errorFallbackMessage],
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-surface-elevated/50 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Clean Medium Articles List */}
        <div className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-ink">{writingSection.title}</h2>
            <a
              href={writingSection.mediumProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline">
              <span>{writingSection.viewAllMediumLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-4 divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface shadow-card">
            {writingSection.articles.map(article => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-1 px-5 py-4 transition-colors hover:bg-surface-elevated sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{article.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">{article.description}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                  {article.date}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Clean Contact Section */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {contactSection.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {contactSection.subtitle}
            </p>

            <div className="mt-6 space-y-3 rounded-xl border border-border-subtle bg-surface p-5 shadow-card">
              <p className="text-xs font-semibold text-ink-muted">{contactSection.emailLabel}</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${contactSection.email}`}
                  className="font-mono text-sm font-semibold text-ink hover:text-accent">
                  {contactSection.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-2.5 py-1 text-xs font-semibold text-ink hover:bg-surface-muted">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-status-success" aria-hidden="true" />
                      <span>{contactSection.copiedEmailLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contactSection.copyEmailLabel}</span>
                    </>
                  )}
                </button>
              </div>
              <p className="border-t border-border-subtle pt-3 text-xs text-ink-muted">
                {contactSection.locationValue} · {contactSection.availabilityValue}
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={status === 'submitting'}
              className="rounded-xl border border-border-subtle bg-surface p-6 shadow-card">
              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-4 flex items-start gap-2.5 rounded-lg border border-status-success/40 bg-status-success-soft p-3.5 text-sm font-medium text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />
                  <span>{contactSection.form.successMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  id="contact-form-error"
                  role="alert"
                  className="mb-4 flex items-start gap-2.5 rounded-lg border border-status-danger/40 bg-status-danger-soft p-3.5 text-sm font-medium text-ink">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-danger" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                    {contactSection.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    disabled={status === 'submitting'}
                    value={name}
                    onChange={e => {
                      setName(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={contactSection.form.namePlaceholder}
                    aria-invalid={status === 'error' && !name.trim() ? true : undefined}
                    aria-describedby={status === 'error' ? 'contact-form-error' : undefined}
                    className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                    {contactSection.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={status === 'submitting'}
                    value={email}
                    onChange={e => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={contactSection.form.emailPlaceholder}
                    aria-invalid={
                      status === 'error' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                        ? true
                        : undefined
                    }
                    aria-describedby={status === 'error' ? 'contact-form-error' : undefined}
                    className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                    {contactSection.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={2000}
                    disabled={status === 'submitting'}
                    value={message}
                    onChange={e => {
                      setMessage(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={contactSection.form.messagePlaceholder}
                    aria-invalid={status === 'error' && !message.trim() ? true : undefined}
                    aria-describedby={status === 'error' ? 'contact-form-error' : undefined}
                    className="mt-1.5 block w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{contactSection.form.submittingLabel}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{contactSection.form.submitLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
