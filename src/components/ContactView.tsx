import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import {
  COMPACT_TECH_STACK,
  CONTACT_CHANNELS,
  PROFILE,
} from '../data/portfolioData';
import { Footer } from './Footer';

interface ContactViewProps {
  prefilledTopic: string;
  onClearTopic: () => void;
}

export function ContactView({ prefilledTopic, onClearTopic }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefilledTopic) {
      setMessage(
        `Halo Wisnu, saya tertarik berdiskusi terkait project "${prefilledTopic}" atau kolaborasi serupa.`
      );
      setSubmitted(false);
      onClearTopic();
    }
  }, [prefilledTopic, onClearTopic]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Mohon lengkapi nama, email, dan pesan terlebih dahulu.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Kolaborasi Web — dari ${name.trim() || 'Pengunjung Portfolio'}`
  )}&body=${encodeURIComponent(
    `Nama: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-pure-alabaster">
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Intro + Direct Channels */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-[13px] font-medium text-primary tracking-[0.02em]">
              Let&apos;s Collaborate
            </span>
            <h1 className="font-headline text-[26px] lg:text-[34px] leading-tight tracking-[-0.015em] font-bold text-deep-ink text-balance">
              Punya project web atau butuh Front-End Dev? Gas ngobrol.
            </h1>
            <p className="font-body text-[14px] lg:text-[15px] leading-relaxed text-muted-slate text-pretty">
              Terbuka untuk kolaborasi project web, posisi Front-End Web Developer, maupun IT
              Support. Pilih channel yang paling nyaman buat kamu.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="group rounded-[10px] border border-outline-subtle bg-surface-muted hover:border-primary hover:bg-mist-olive transition-colors duration-150 flex items-center justify-between gap-2 pr-3"
              >
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="flex-1 min-w-0 p-4 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary rounded-[10px]"
                >
                  <div className="min-w-0">
                    <h2 className="font-label text-[12px] font-medium text-muted-slate">
                      {channel.label}
                    </h2>
                    <p className="font-body text-[14px] text-deep-ink truncate">{channel.value}</p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                {channel.copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, channel.value)}
                    aria-label={`Salin ${channel.label}`}
                    title={`Salin ${channel.label}`}
                    className="w-9 h-9 rounded-[6px] border border-outline-subtle bg-pure-alabaster text-muted-slate hover:text-primary hover:border-primary flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {copiedId === channel.id ? (
                      <Check className="w-4 h-4 text-primary" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Right Column: Contact Form */}
        <section className="lg:col-span-7">
          {submitted ? (
            <div className="p-6 sm:p-8 rounded-[12px] border border-outline-subtle bg-surface-muted flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-mist-olive text-primary flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-[22px] leading-7 font-bold text-deep-ink">
                    Pesan siap dikirim!
                  </h2>
                  <p className="font-body text-[14px] leading-relaxed text-muted-slate">
                    Terima kasih, <span className="text-deep-ink font-medium">{name}</span>. Pesan
                    kamu sudah dirangkum—klik tombol di bawah untuk langsung meneruskannya ke email
                    Wisnu atau salin isinya.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-[8px] border border-outline-subtle bg-pure-alabaster flex flex-col gap-1.5 text-[14px]">
                <p className="font-mono text-[12px] text-muted-slate">{email}</p>
                <p className="font-body text-deep-ink whitespace-pre-line">{message}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[4px] bg-primary text-on-primary hover:bg-sage-olive-deep transition-colors duration-150 font-label text-[14px] font-semibold"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Buka di Aplikasi Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-[4px] border border-outline-subtle bg-pure-alabaster text-deep-ink hover:bg-mist-olive transition-colors duration-150 font-label text-[14px] font-medium cursor-pointer"
                >
                  Tulis Pesan Baru
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-[12px] border border-outline-subtle bg-pure-alabaster flex flex-col gap-5"
            >
              <h2 className="font-headline text-[24px] leading-8 tracking-[-0.015em] font-bold text-deep-ink">
                Kirim Pesan Singkat
              </h2>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-medium text-deep-ink">
                  Nama Lengkap
                </span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama kamu atau perusahaan"
                  className="w-full px-4 py-2.5 rounded-[4px] border border-outline-subtle bg-pure-alabaster text-deep-ink placeholder:text-muted-slate focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-medium text-deep-ink">Email</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kamu@email.com"
                  className="w-full px-4 py-2.5 rounded-[4px] border border-outline-subtle bg-pure-alabaster text-deep-ink placeholder:text-muted-slate focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-medium text-deep-ink">Pesan</span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritain singkat kebutuhan web, kolaborasi, atau posisi yang dibuka..."
                  className="w-full px-4 py-2.5 rounded-[4px] border border-outline-subtle bg-pure-alabaster text-deep-ink placeholder:text-muted-slate focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-[14px] resize-y"
                />
              </label>

              {errorMsg && (
                <p role="alert" className="font-body text-[13px] text-error font-medium">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[4px] bg-primary text-on-primary hover:bg-sage-olive-deep transition-colors duration-150 font-label text-[14px] font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim Pesan</span>
                </button>
                <span className="font-body text-[12px] text-muted-slate">
                  Respon cepat via Email atau WhatsApp
                </span>
              </div>
            </form>
          )}
        </section>
      </main>

      <Footer items={COMPACT_TECH_STACK} className="mt-8" />
    </div>
  );
}
