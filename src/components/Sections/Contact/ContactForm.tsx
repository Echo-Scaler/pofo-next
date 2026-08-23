import {FC, memo, useCallback, useMemo, useState} from 'react';

import {useLanguage} from '../../../context/LanguageContext';

interface FormData {
  name: string;
  email: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdenjqgn';

const ContactForm: FC = memo(() => {
  const {language} = useLanguage();
  const defaultData = useMemo(
    () => ({
      name: '',
      email: '',
      message: '',
    }),
    [],
  );

  const [data, setData] = useState<FormData>(defaultData);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const onChange = useCallback(
    <T extends HTMLInputElement | HTMLTextAreaElement>(event: React.ChangeEvent<T>): void => {
      const {name, value} = event.target;

      const fieldData: Partial<FormData> = {[name]: value};

      setData(prev => ({...prev, ...fieldData}));
      if (status !== 'idle' && status !== 'submitting') {
        setStatus('idle');
      }
    },
    [status],
  );

  const handleSendMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setStatus('submitting');
      setErrorMessage('');

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          body: JSON.stringify(data),
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          method: 'POST',
        });

        if (response.ok) {
          setStatus('success');
          setData(defaultData);
        } else {
          const resData = await response.json().catch(() => null);
          const errorMsg =
            resData?.errors?.map((err: {message: string}) => err.message).join(', ') ||
            (language === 'ja'
              ? 'エラーが発生しました。もう一度お試しください。'
              : 'Something went wrong. Please try again.');
          setErrorMessage(errorMsg);
          setStatus('error');
        }
      } catch {
        setErrorMessage(
          language === 'ja'
            ? 'ネットワークエラーが発生しました。インターネット接続をご確認の上、もう一度お試しください。'
            : 'A network error occurred. Please check your connection and try again.',
        );
        setStatus('error');
      }
    },
    [data, defaultData, language],
  );

  const inputClasses =
    'bg-neutral-700 border-0 focus:border-0 focus:outline-none focus:ring-1 focus:ring-orange-600 rounded-md placeholder:text-neutral-400 placeholder:text-sm text-neutral-200 text-sm disabled:opacity-50';

  return (
    <form
      action={FORMSPREE_ENDPOINT}
      className="grid min-h-[320px] grid-cols-1 gap-y-4"
      method="POST"
      onSubmit={handleSendMessage}>
      {status === 'success' && (
        <div className="rounded-md border border-green-500/50 bg-green-900/40 p-3 text-sm text-green-200">
          {language === 'ja'
            ? 'メッセージが正常に送信されました。ありがとうございます！'
            : 'Thank you! Your message has been sent successfully.'}
        </div>
      )}
      {status === 'error' && (
        <div className="rounded-md border border-red-500/50 bg-red-900/40 p-3 text-sm text-red-200">{errorMessage}</div>
      )}
      <input
        className={inputClasses}
        disabled={status === 'submitting'}
        name="name"
        onChange={onChange}
        placeholder={language === 'ja' ? 'お名前' : 'Name'}
        required
        type="text"
        value={data.name}
      />
      <input
        autoComplete="email"
        className={inputClasses}
        disabled={status === 'submitting'}
        name="email"
        onChange={onChange}
        placeholder={language === 'ja' ? 'メールアドレス' : 'Email'}
        required
        type="email"
        value={data.email}
      />
      <textarea
        className={inputClasses}
        disabled={status === 'submitting'}
        maxLength={250}
        name="message"
        onChange={onChange}
        placeholder={language === 'ja' ? 'メッセージ内容' : 'Message'}
        required
        rows={6}
        value={data.message}
      />
      <button
        aria-label="Submit contact form"
        className="w-max rounded-full border-2 border-orange-600 bg-stone-900 px-4 py-2 text-sm font-medium text-white shadow-md outline-none hover:bg-stone-800 focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 focus:ring-offset-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={status === 'submitting'}
        type="submit">
        {status === 'submitting'
          ? language === 'ja'
            ? '送信中...'
            : 'Sending...'
          : language === 'ja'
            ? '送信する'
            : 'Send Message'}
      </button>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;
