import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Mail } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { CommentsWall } from './CommentsWall';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const CONTACT_TARGET_EMAIL = 'niardy.aditya.rachman.09@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CONTACT_TARGET_EMAIL}`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    tone: 'ok' | 'error';
    needsActivation?: boolean;
    mailtoHref?: string;
  } | null>(null);

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!v.name.trim() || v.name.trim().length > 100) {
      next.name = 'Masukkan nama lengkap kamu (maks. 100 karakter).';
    }
    if (
      !EMAIL_RE.test(v.email.trim()) ||
      v.email.trim().length < 5 ||
      v.email.trim().length > 255
    ) {
      next.email = 'Masukkan alamat email yang valid.';
    }
    if (!v.subject.trim() || v.subject.trim().length > 120) {
      next.subject = 'Masukkan subjek pesan (maks. 120 karakter).';
    }
    if (!v.message.trim() || v.message.trim().length > 1000) {
      next.message = 'Tulis isi pesan kamu (maks. 1000 karakter).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field] && value.trim()) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = (v: FormValues) => {
    const subject = encodeURIComponent(
      `[Portfolio] ${v.subject.trim()} — ${v.name.trim()}`
    );
    const body = encodeURIComponent(
      `Dari: ${v.name.trim()} (${v.email.trim()})\n\n${v.message.trim()}`
    );
    return `mailto:${CONTACT_TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage({
        text: 'Beberapa kolom perlu diperiksa kembali sebelum dikirim.',
        tone: 'error',
      });
      return;
    }

    const senderName = values.name.trim().slice(0, 100);
    const senderEmail = values.email.trim().slice(0, 255);
    const senderSubject = values.subject.trim().slice(0, 120);
    const senderMessage = values.message.trim().slice(0, 1000);
    const mailtoFallback = buildMailtoHref(values);

    setSending(true);
    setStatusMessage({
      text: `Mengirim pesan ke ${CONTACT_TARGET_EMAIL}...`,
      tone: 'ok',
    });

    let emailSent = false;
    let needsActivation = false;
    let savedToDb = false;

    const emailPromise = fetch(FORMSUBMIT_AJAX_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: senderName,
        email: senderEmail,
        _replyto: senderEmail,
        subject: senderSubject,
        _subject: `[Portfolio] ${senderSubject} — dari ${senderName}`,
        message: senderMessage,
        _template: 'table',
        _captcha: 'false',
      }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          success?: string | boolean;
          message?: string;
        };
        const msgLower = String(data.message || '').toLowerCase();
        if (
          msgLower.includes('activate') ||
          msgLower.includes('confirm') ||
          msgLower.includes('activation')
        ) {
          needsActivation = true;
        }
        if (res.ok && (data.success === 'true' || data.success === true || needsActivation)) {
          emailSent = true;
        }
      })
      .catch(() => {
        emailSent = false;
      });

    const firestorePromise = addDoc(collection(db, 'contact_messages'), {
      name: senderName,
      email: senderEmail,
      subject: senderSubject,
      message: senderMessage,
      createdAt: serverTimestamp(),
    })
      .then(() => {
        savedToDb = true;
      })
      .catch((error) => {
        try {
          handleFirestoreError(error, OperationType.CREATE, 'contact_messages');
        } catch {
          // Structured error logged by handleFirestoreError
        }
      });

    await Promise.all([emailPromise, firestorePromise]);
    setSending(false);

    if (emailSent) {
      setStatusMessage({
        text: needsActivation
          ? `✓ Pesan diterima! Cek Gmail (${CONTACT_TARGET_EMAIL}) dan klik tautan aktivasi FormSubmit satu kali agar email langsung masuk ke inbox.`
          : `✓ Pesan berhasil dikirim langsung ke ${CONTACT_TARGET_EMAIL} — terima kasih, ${senderName}!`,
        tone: 'ok',
        needsActivation,
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } else if (savedToDb) {
      setStatusMessage({
        text: `Pesan tersimpan, namun pengiriman email otomatis sedang terblokir jaringan. Klik tombol Gmail di bawah untuk kirim langsung ke ${CONTACT_TARGET_EMAIL}.`,
        tone: 'error',
        mailtoHref: mailtoFallback,
      });
    } else {
      setStatusMessage({
        text: `Gagal mengirim pesan. Silakan kirim langsung via email ke ${CONTACT_TARGET_EMAIL}.`,
        tone: 'error',
        mailtoHref: mailtoFallback,
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-t-4 border-gray-950 dark:border-[#3d444d] bg-[#FAFAFA] dark:bg-[#0d1117]"
    >
      <div className="ax-page">
        <header className="text-center">
          <span className="ax-eyebrow">008 // CONTACT</span>
          <h2 className="ax-title">
            Let&rsquo;s <mark>Build</mark>
            <br />
            Something.
          </h2>
        </header>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-6 flex">
            <div className="ax-card w-full flex flex-col justify-between">
              <div>
                <h3 className="font-oswald text-[26px] font-bold uppercase text-center text-gray-950 dark:text-[#e6edf3] mb-1">
                  Send a Message
                </h3>
                <p className="hint font-mono text-[11.5px] text-center text-gray-500 dark:text-[#9aa7b4] mb-5 break-all">
                  $ ./send --to{' '}
                  <a
                    href={`mailto:${CONTACT_TARGET_EMAIL}`}
                    className="underline font-bold hover:text-[#0038FF] dark:hover:text-[#FACC15]"
                  >
                    {CONTACT_TARGET_EMAIL}
                  </a>
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="ax-field">
                    <label htmlFor="contact-name">Full name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      maxLength={100}
                      placeholder="Your full name"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={errors.name ? '!border-[#e11d48]' : ''}
                    />
                    {errors.name && (
                      <span className="block font-mono text-[11px] font-bold text-[#e11d48] mt-1.5">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="ax-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      maxLength={255}
                      placeholder="you@company.com"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={errors.email ? '!border-[#e11d48]' : ''}
                    />
                    {errors.email && (
                      <span className="block font-mono text-[11px] font-bold text-[#e11d48] mt-1.5">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="ax-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={120}
                      placeholder="Cloud, Web App, or Video Editing Inquiry"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className={errors.subject ? '!border-[#e11d48]' : ''}
                    />
                    {errors.subject && (
                      <span className="block font-mono text-[11px] font-bold text-[#e11d48] mt-1.5">
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="ax-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      maxLength={1000}
                      placeholder="Tell me about your project, timeline, or requirements..."
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className={errors.message ? '!border-[#e11d48]' : ''}
                    />
                    {errors.message && (
                      <span className="block font-mono text-[11px] font-bold text-[#e11d48] mt-1.5">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="flex justify-center">
                    <button type="submit" disabled={sending} className="ax-btn">
                      {sending ? (
                        <span className="inline-block w-3.5 h-3.5 border-2 border-gray-950 border-r-transparent rounded-full animate-spin" />
                      ) : (
                        <span aria-hidden="true">&#9654;</span>
                      )}
                      <span>{sending ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </div>

                  {statusMessage && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`mt-4 font-mono text-xs font-bold p-3 border-2 border-gray-950 rounded-xl text-center space-y-2 ${
                        statusMessage.tone === 'error'
                          ? 'bg-[#ffd3dd] text-gray-950'
                          : 'bg-[#a8f0d0] text-gray-950'
                      }`}
                    >
                      <p>{statusMessage.text}</p>
                      {statusMessage.mailtoHref && (
                        <a
                          href={statusMessage.mailtoHref}
                          className="inline-flex items-center gap-1.5 bg-white text-gray-950 border-2 border-gray-950 px-3 py-1.5 rounded-lg text-[11px] font-black uppercase hover:bg-[#FACC15] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Buka Aplikasi Email</span>
                        </a>
                      )}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full">
              <CommentsWall />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
