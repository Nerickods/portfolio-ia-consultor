'use client';

import { useState } from 'react';
import { portfolioContent } from '../../../content/data';

interface HeroSectionProps {
  content: typeof portfolioContent.hero;
}

export default function HeroSection({ content }: HeroSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{background: 'var(--bg-primary)'}}>
      {/* Background Pattern sutil Apple */}
      <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 30% 20%, rgba(0, 122, 255, 0.03), transparent 50%)'}} />
      <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 70% 80%, rgba(0, 122, 255, 0.02), transparent 50%)'}} />

      <div className="relative z-10 max-w-6xl mx-auto container-padding-apple text-center">
        {/* Hook inicial - Curiosidad */}
        <div className="mb-8 animate-fade-in-apple">
          <p className="text-xs-apple font-semibold-apple tracking-wider uppercase" style={{color: 'var(--system-blue)'}}>
            🤖 Automatización Inteligente para Negocios
          </p>
        </div>

        {/* Headline principal - Impacto emocional Apple */}
        <h1 className="text-responsive-hero font-extrabold-apple mb-8 tracking-tight" style={{color: 'var(--gray-900)', lineHeight: '1.05'}}>
          <span className="block mb-2">{content.headline}</span>
          <span className="block" style={{color: 'var(--system-blue)'}}>{content.subheadline}</span>
        </h1>

        {/* Descripción - Claridad Apple */}
        <p className="text-xl-apple lg:text-2xl-apple mb-12 max-w-3xl mx-auto" style={{color: 'var(--gray-600)', lineHeight: '1.6'}}>
          {content.description}
        </p>

        {/* Hook interactivo simple Apple */}
        <div className="glass-apple rounded-2xl p-8 max-w-2xl mx-auto mb-12 shadow-apple-md">
          <div className="flex items-center justify-between mb-4">
            <p className="text-lg-apple font-semibold-apple" style={{color: 'var(--gray-900)'}}>{content.hook.question}</p>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="button-apple text-sm-apple font-semibold-apple"
              style={{color: 'var(--system-blue)'}}
            >
              {isExpanded ? 'Ocultar' : 'Ver respuesta'} →
            </button>
          </div>

          {/* Hook expandido con animación Apple */}
          <div className={`overflow-hidden transition-all duration-700 ${isExpanded ? 'max-h-24' : 'max-h-0'}`}>
            <p className="text-lg-apple font-semibold-apple rounded-xl p-4"
               style={{color: 'var(--system-blue)', backgroundColor: 'rgba(0, 122, 255, 0.08)'}}>
              {content.hook.answer}
            </p>
          </div>
        </div>

        {/* CTAs - Conversión Apple */}
        <div className="flex flex-col sm:flex-row gap-apple-md justify-center items-center max-w-md mx-auto mobile-stack">
          <button
            onClick={() => {
              document.getElementById('final-cta')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              });
            }}
            className="btn-primary-apple touch-target-apple mobile-full-width"
          >
            {content.cta.primary}
          </button>

          <button
            onClick={() => {
              document.getElementById('how-it-works')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              });
            }}
            className="btn-secondary-apple touch-target-apple mobile-full-width"
          >
            {content.cta.secondary}
          </button>
        </div>

        {/* Indicador visual de scroll Apple */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2" style={{animation: 'pulse-apple 2s ease-in-out infinite'}}>
          <div className="w-6 h-10 rounded-full flex justify-center" style={{border: '2px solid var(--gray-300)'}}>
            <div className="w-1 h-3 rounded-full mt-2" style={{backgroundColor: 'var(--gray-400)'}}></div>
          </div>
        </div>
      </div>

      {/* Animación CSS */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </section>
  );
}