'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Sparkles, MapPin, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from '@/components/Icons';
import type { Profile } from '@prisma/client';

interface ContactSectionProps {
  profile: Profile | null;
}

export default function ContactSection({ profile }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    consent: true,
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    mailtoUrl?: string;
    gmailWebUrl?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);

    // Save submitted values for guaranteed email link creation
    const currentName = formData.name.trim();
    const currentEmail = formData.email.trim();
    const currentSubject = formData.subject.trim();
    const currentMessage = formData.message.trim();

    const encodedSubject = encodeURIComponent(
      `[Contacto Portafolio] ${currentSubject || 'Mensaje de ' + (currentName || 'Visitante')}`
    );
    const encodedBody = encodeURIComponent(
      `Hola Emmanuel,\n\nSoy ${currentName} (${currentEmail}).\n\nMensaje:\n${currentMessage}\n\n---\nEnviado desde tu portafolio web.`
    );
    const clientMailto = `mailto:emmanuelarchi30@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    const clientGmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=emmanuelarchi30@gmail.com&su=${encodedSubject}&body=${encodedBody}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al enviar el mensaje');
      }

      const targetGmail = data.gmailWebUrl || clientGmailWeb;
      const targetMailto = data.directMailtoUrl || clientMailto;

      setStatus({
        type: 'success',
        message: data.emailDelivered
          ? '¡Mensaje enviado exitosamente a emmanuelarchi30@gmail.com y registrado en Supabase!'
          : '¡Mensaje guardado en Supabase! Abriendo Gmail para envío directo a emmanuelarchi30@gmail.com...',
        mailtoUrl: targetMailto,
        gmailWebUrl: targetGmail,
      });

      // Auto-open Gmail Web compose so the email is dispatched immediately
      if (!data.emailDelivered && typeof window !== 'undefined') {
        window.open(targetGmail, '_blank', 'noopener,noreferrer');
      }

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        consent: true,
      });
    } catch (err: any) {
      const isNetwork =
        err?.name === 'TypeError' ||
        err?.message?.includes('fetch') ||
        err?.message?.includes('NetworkError');

      setStatus({
        type: 'error',
        message: isNetwork
          ? 'Error de conexión temporal con el servidor local. Puedes enviar tu mensaje directamente a mi correo:'
          : (err.message || 'Ocurrió un error al procesar tu solicitud.'),
        mailtoUrl: clientMailto,
        gmailWebUrl: clientGmailWeb,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
          <Mail className="w-3.5 h-3.5" />
          <span>COMUNICACIÓN DIRECTA</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Contacta a Emmanuel
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          ¿Tienes una propuesta, proyecto o vacante? Envíame un mensaje y me pondré en contacto contigo a la brevedad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 bg-slate-900/80 rounded-3xl p-6 sm:p-10 border border-slate-800/80 backdrop-blur-2xl shadow-2xl">
        {/* Left Info Column */}
        <div className="md:col-span-2 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Hablemos</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
              Estoy abierto a posiciones Full Stack, consultoría técnica y desarrollo de soluciones de Inteligencia Artificial.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block uppercase font-mono">Email oficial</span>
                  <a href={`mailto:${profile?.email || 'emmanuelarchi30@gmail.com'}`} className="hover:text-cyan-400 transition-colors">
                    {profile?.email || 'emmanuelarchi30@gmail.com'}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block uppercase font-mono">WhatsApp directo</span>
                  <a
                    href="https://wa.me/573233420309?text=Hola%20Emmanuel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors font-mono font-medium"
                  >
                    +57 323 342 0309
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block uppercase font-mono">Ubicación</span>
                  <span>{profile?.location || 'Colombia (Disponible Remoto)'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/70">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Base de datos segura en Supabase PostgreSQL</span>
            </span>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Nombre *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Tu nombre"
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Correo Electrónico *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="tu@correo.com"
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                Asunto
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Motivo del contacto (opcional)"
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                Mensaje *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Escribe tu mensaje aquí..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
              />
            </div>

            {/* Consent checkbox */}
            <div className="flex items-center gap-2.5 pt-1">
              <input
                id="contact-consent"
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                className="w-4 h-4 rounded text-cyan-500 bg-slate-950 border-slate-700 focus:ring-cyan-500 cursor-pointer"
              />
              <label htmlFor="contact-consent" className="text-xs text-slate-400 cursor-pointer">
                Acepto el procesamiento de estos datos para responder a mi solicitud.
              </label>
            </div>

            {status && (
              <div
                className={`p-3.5 rounded-xl text-xs flex flex-col gap-2 ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  )}
                  <span className="font-medium">{status.message}</span>
                </div>

                {(status.gmailWebUrl || status.mailtoUrl) && (
                  <div
                    className={`pt-2.5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      status.type === 'success' ? 'border-emerald-500/20' : 'border-red-500/20'
                    }`}
                  >
                    <span className="text-[11px] text-slate-300">
                      {status.type === 'success'
                        ? '¿Deseas abrir tu mensaje redactado en Gmail?'
                        : 'Abrir mensaje listo para enviar en tu correo:'}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={status.gmailWebUrl || status.mailtoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          const targetUrl = status.gmailWebUrl || status.mailtoUrl;
                          if (targetUrl && typeof window !== 'undefined') {
                            window.open(targetUrl, '_blank', 'noopener,noreferrer');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Abrir en Gmail</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      {status.mailtoUrl && (
                        <a
                          href={status.mailtoUrl}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] text-slate-400 hover:text-white bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-colors"
                          title="Abrir con tu app de correo instalada (Thunderbird, Outlook, Apple Mail)"
                        >
                          <span>Otra app de correo</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? (
                <span>Enviando mensaje...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Enviar Mensaje</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
