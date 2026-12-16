import { FormEvent, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const TOPICS = [
  'Peran Eksekutif Teknologi',
  'Audit Arsitektur Sistem',
  'Konsultasi Kepemimpinan Engineering',
  'Kemitraan & Pembicara Teknis',
] as const;

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Mohon lengkapi nama, alamat email, dan ringkasan kebutuhan Anda.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setTopic(TOPICS[0]);
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md md:p-lg bg-charcoal-olive/50 dark:bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-lg bg-surface border border-outline shadow-lg p-lg md:p-xl flex flex-col gap-lg">
        <div className="flex items-start justify-between gap-md pb-md border-b border-outline-variant">
          <div className="flex flex-col gap-xs">
            <h2
              id="contact-modal-title"
              className="font-headline text-headline-md text-on-surface text-balance"
            >
              Diskusikan Kolaborasi
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Kirim pesan langsung atau salin alamat email profesional untuk korespondensi.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir kontak"
            className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-surface-container border border-outline text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-sm p-md rounded-[8px] bg-surface-container border border-outline-variant">
          <div className="flex flex-col gap-xs min-w-0">
            <span className="font-label text-label-sm text-on-surface-variant">
              Email Langsung
            </span>
            <span className="font-mono text-body-sm text-on-surface truncate">
              {PROFILE.email}
            </span>
          </div>
          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] bg-surface border border-outline font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? 'Tersalin' : 'Salin Email'}</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Diskusi Kolaborasi: ${topic}`)}`}
              className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] bg-surface border border-outline font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                open_in_new
              </span>
              <span>Aplikasi Email</span>
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="p-lg rounded-[8px] bg-surface-container border border-outline flex flex-col items-start gap-md">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-primary text-on-primary">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="font-title text-title-lg text-on-surface">
                Pesan Anda Telah Tercatat
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Terima kasih, {name}. Ringkasan terkait <strong className="text-on-surface font-medium">{topic}</strong> telah disiapkan. Anda juga dapat melanjutkan korespondensi melalui <span className="font-mono text-body-sm text-on-surface">{PROFILE.email}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="inline-flex items-center justify-center px-lg py-sm rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
            {error && (
              <p role="alert" className="p-sm rounded-[8px] bg-surface-container border border-primary font-body text-body-sm text-on-surface">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface">Nama Lengkap</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama Anda"
                  required
                  className="px-md py-sm rounded-[8px] bg-surface-container border border-outline font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nama@perusahaan.com"
                  required
                  className="px-md py-sm rounded-[8px] bg-surface-container border border-outline font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface">Topik Diskusi</span>
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="px-md py-sm rounded-[8px] bg-surface-container border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
              >
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface">Ringkasan Pesan</span>
              <textarea
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ceritakan konteks sistem, skala tim, atau jadwal diskusi yang diharapkan."
                required
                className="px-md py-sm rounded-[8px] bg-surface-container border border-outline font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary resize-y"
              />
            </label>

            <div className="flex items-center justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={onClose}
                className="px-lg py-sm rounded-[8px] border border-outline bg-surface font-label text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container whitespace-nowrap"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover whitespace-nowrap"
              >
                <span>Kirim Pesan</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
