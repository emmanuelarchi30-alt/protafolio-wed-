'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Sparkles, ShieldCheck, AlertCircle, RefreshCw, Check } from 'lucide-react';
import Strands from '@/components/reactbits/Strands';

interface MessageItem {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export default function EmmanuelAIChat() {
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        '¡Hola! Soy Archie, el asistente de inteligencia artificial oficial de Emmanuel. Consulto en tiempo real su base de datos en Supabase para responder sobre sus proyectos, stack tecnológico, experiencia y formación con información 100% verídica. ¿En qué te puedo ayudar hoy?',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [visitorId, setVisitorId] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Initialize or load unique visitor ID from localStorage
  useEffect(() => {
    let storedId = localStorage.getItem('emmanuel_visitor_id');
    if (!storedId) {
      storedId = 'vis_' + Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
      localStorage.setItem('emmanuel_visitor_id', storedId);
    }
    setVisitorId(storedId);

    const savedConsent = localStorage.getItem('emmanuel_ai_consent');
    if (savedConsent === 'true') {
      setConsentGiven(true);
    }
  }, []);

  const handleConsentToggle = (checked: boolean) => {
    setConsentGiven(checked);
    localStorage.setItem('emmanuel_ai_consent', checked ? 'true' : 'false');
  };

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (messages.length > 1 || loading) {
      scrollToBottom();
    }
  }, [messages.length, loading]);

  const quickPrompts = [
    '¿Cuáles son los proyectos más destacados de Emmanuel?',
    '¿Qué tecnologías domina en Frontend y Backend?',
    '¿Tiene experiencia con Inteligencia Artificial y PostgreSQL?',
    '¿Cómo puedo contactar a Emmanuel para contratarlo?',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || loading) return;

    setErrorMsg(null);
    setInputValue('');

    const userMessage: MessageItem = {
      id: 'msg_' + Date.now(),
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          visitorId: visitorId || 'anonymous-visitor',
          consentGiven,
          history: messages.slice(-5).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Error al conectar con Archie AI');
      }

      const assistantMessage: MessageItem = {
        id: 'msg_ai_' + Date.now(),
        role: 'assistant',
        content: data.answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const isNetwork =
        err?.name === 'TypeError' ||
        err?.message?.includes('fetch') ||
        err?.message?.includes('NetworkError');

      setErrorMsg(
        isNetwork
          ? 'Error de conexión con el servidor. Asegúrate de estar navegando en http://localhost:3001 y vuelve a intentarlo.'
          : (err.message || 'Error de comunicación con el servicio de IA.')
      );
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome_reset',
        role: 'assistant',
        content: 'Conversación reiniciada. ¿Qué otra duda tienes sobre el perfil o proyectos de Emmanuel?',
      },
    ]);
    setErrorMsg(null);
  };

  return (
    <section id="archie-ai" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
          <Bot className="w-3.5 h-3.5 animate-pulse" />
          <span>SISTEMA DE ASISTENCIA INTELIGENTE GROUNDED</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          Archie AI
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Asistente cognitivo con acceso en tiempo real a la base de datos PostgreSQL de Supabase. Información verificada de Emmanuel, cero alucinaciones y guardrails de seguridad activos.
        </p>
      </div>

      {/* Main Container */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800/90 backdrop-blur-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        
        {/* Left Interactive Orb Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-6 flex flex-col justify-between items-center text-center border-b lg:border-b-0 lg:border-r border-slate-800/80">
          <div className="w-full flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              ORB COGNITIVO
            </span>
            <span className="bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
              {loading ? 'Procesando...' : 'En Espera'}
            </span>
          </div>

          {/* React Bits Component: Strands Orb Visualizer */}
          <div className="w-full h-64 sm:h-72 my-4 relative flex items-center justify-center">
            <Strands
              listening={loading}
              energy={loading ? 0.95 : 0.55}
              speed={loading ? 1.4 : 0.8}
              glow={1.4}
              intensity={1.2}
              amplitude={1.1}
              glass={true}
              glassSize={1.05}
              colors={['#38bdf8', '#0ea5e9', '#0284c7', '#38bdf8', '#818cf8', '#6366f1', '#4f46e5']}
            />
          </div>

          {/* Privacy & Guardrails Badges */}
          <div className="w-full space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/70 text-left">
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-emerald-400 block">Solo Lectura & Privacidad</span>
                <span className="text-[11px] text-slate-400">
                  El visitante no tiene permisos de modificación. Respuestas 100% verificadas contra la BD.
                </span>
              </div>
            </div>

            {/* Consent Toggle Switch */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
              <label htmlFor="ai-consent" className="text-[11px] text-slate-300 cursor-pointer flex-1">
                Guardar historial de conversación (con consentimiento)
              </label>
              <input
                id="ai-consent"
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => handleConsentToggle(e.target.checked)}
                className="w-4 h-4 rounded text-cyan-500 bg-slate-800 border-slate-700 focus:ring-cyan-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Chat History & Input Panel */}
        <div className="lg:col-span-7 flex flex-col justify-between p-4 sm:p-6 bg-slate-900/60">
          
          {/* Header toolbar */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-xs font-semibold text-white">Canal Seguro Prisma + Supabase</span>
            </div>
            <button
              type="button"
              onClick={clearChat}
              className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors p-1"
              title="Reiniciar chat"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Limpiar</span>
            </button>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto max-h-[380px] sm:max-h-[420px] space-y-4 pr-1 scrollbar-thin"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-md'
                        : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-bl-none shadow-sm'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>

                  {isUser && (
                    <div className="w-7 h-7 rounded-lg bg-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 justify-start items-center">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0 animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-slate-800/90 text-cyan-400 border border-slate-700/60 rounded-2xl px-4 py-2.5 text-xs flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
                  <span>Consultando base de datos y razonando respuesta...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Quick Prompts Pills */}
          <div className="mt-3 pt-3 border-t border-slate-800/80">
            <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Sugerencias de consulta rápida:</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(prompt)}
                  disabled={loading}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-300 border border-slate-700/60 transition-all text-left disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Pregúntale a Archie sobre los proyectos, stack o experiencia de Emmanuel..."
                disabled={loading}
                className="flex-1 bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading || !inputValue.trim()}
                className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Enviar pregunta"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
