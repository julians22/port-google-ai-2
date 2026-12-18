import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const TOPICS = [
  'Posisi Head of Programming / Tech Lead',
  'Proyek Pengembangan Sistem Full-Stack',
  'Audit Arsitektur & Integrasi ERP',
  'Konsultasi Tim Engineering & Tech Spec',
] as const;

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'email' | null>(null);
  const [copiedType, setCopiedType] = useState<'email' | 'draft' | null>(null);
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

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();
  const isFormValid = Boolean(trimmedName && trimmedEmail && trimmedMessage);

  const formattedBody = [
    `Halo ${PROFILE.name},`,
    '',
    `Nama: ${trimmedName || '-'}`,
    `Email / Kontak: ${trimmedEmail || '-'}`,
    `Topik: ${topic}`,
    '',
    'Ringkasan Kebutuhan:',
    trimmedMessage || '-',
  ].join('\n');

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(formattedBody)}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Kolaborasi] ${topic}${trimmedName ? ` — ${trimmedName}` : ''}`,
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopy = async (text: string, type: 'email' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2500);
    } catch {
      setCopiedType(null);
    }
  };

  const handleChannelClick = (
    event: MouseEvent<HTMLAnchorElement>,
    channel: 'whatsapp' | 'email',
  ) => {
    if (!isFormValid) {
      event.preventDefault();
      setError('Mohon lengkapi nama, email/kontak, dan ringkasan kebutuhan Anda terlebih dahulu.');
      return;
    }
    setError('');
    setSubmittedChannel(channel);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid) {
      setError('Mohon lengkapi nama, email/kontak, dan ringkasan kebutuhan Anda terlebih dahulu.');
      return;
    }
    setError('');
    setSubmittedChannel('whatsapp');
  };

  const handleResetAndClose = () => {
    setSubmittedChannel(null);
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
              Siapkan pesan Anda lalu teruskan langsung via WhatsApp atau aplikasi email terformat.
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
              Email Profesional
            </span>
            <span className="font-mono text-body-sm text-on-surface truncate">
              {PROFILE.email}
            </span>
          </div>
          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] bg-surface border border-outline font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {copiedType === 'email' ? 'check' : 'content_copy'}
              </span>
              <span>{copiedType === 'email' ? 'Tersalin' : 'Salin Email'}</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Diskusi Kolaborasi: ${topic}`)}`}
              className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] bg-surface border border-outline font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              <span>Email Cepat</span>
            </a>
          </div>
        </div>

        {submittedChannel ? (
          <div className="p-lg rounded-[8px] bg-surface-container border border-outline flex flex-col gap-md">
            <div className="flex items-center gap-md">
              <div className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-[8px] bg-primary text-on-primary">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  check
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  Draf Pesan Siap Dikirim
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {submittedChannel === 'whatsapp'
                    ? 'Pesan terformat sudah disiapkan untuk WhatsApp. Gunakan tombol di bawah bila jendela belum terbuka.'
                    : 'Pesan terformat sudah disiapkan untuk aplikasi email Anda.'}
                </p>
              </div>
            </div>

            <pre className="p-md rounded-[8px] bg-surface border border-outline-variant font-mono text-body-sm text-on-surface whitespace-pre-wrap break-words">
              {formattedBody}
            </pre>

            <div className="flex flex-wrap items-center gap-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded-[8px] bg-primary text-on-primary font-label text-label-sm transition-colors duration-state-change ease-state-change hover:bg-primary-hover whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chat
                </span>
                <span>Buka WhatsApp</span>
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded-[8px] bg-surface border border-outline text-on-surface font-label text-label-sm transition-colors duration-state-change ease-state-change hover:border-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  mail
                </span>
                <span>Buka Email Terformat</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(formattedBody, 'draft')}
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded-[8px] bg-surface border border-outline text-on-surface font-label text-label-sm transition-colors duration-state-change ease-state-change hover:border-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {copiedType === 'draft' ? 'check' : 'content_copy'}
                </span>
                <span>{copiedType === 'draft' ? 'Draf Tersalin' : 'Salin Draf'}</span>
              </button>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="ml-auto px-md py-sm rounded-[8px] text-on-surface-variant hover:text-on-surface font-label text-label-sm whitespace-nowrap"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
            {error && (
              <p
                role="alert"
                className="p-sm rounded-[8px] bg-surface-container border border-primary font-body text-body-sm text-on-surface"
              >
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
                <span className="font-label text-label-sm text-on-surface">Email / Perusahaan</span>
                <input
                  type="text"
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
                placeholder="Ceritakan kebutuhan peran, proyek sistem web, atau jadwal konsultasi yang diharapkan."
                required
                className="px-md py-sm rounded-[8px] bg-surface-container border border-outline font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={onClose}
                className="px-md py-sm rounded-[8px] border border-outline bg-surface font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container whitespace-nowrap"
              >
                Batal
              </button>

              <a
                href={mailtoUrl}
                onClick={(event) => handleChannelClick(event, 'email')}
                className="inline-flex items-center justify-center gap-xs px-md py-sm rounded-[8px] border border-outline bg-surface text-on-surface font-label text-label-sm transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-surface-container whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  mail
                </span>
                <span>Kirim via Email</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => handleChannelClick(event, 'whatsapp')}
                className="inline-flex items-center justify-center gap-xs px-lg py-sm rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chat
                </span>
                <span>Kirim via WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
