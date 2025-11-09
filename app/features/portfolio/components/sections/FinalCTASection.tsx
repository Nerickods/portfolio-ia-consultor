'use client';

import { useState } from 'react';
import { portfolioContent } from '../../../content/data';

interface FinalCTASectionProps {
  content: typeof portfolioContent.finalCTA;
}

export default function FinalCTASection({ content }: FinalCTASectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    email: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      alert('¡Perfecto! Me pondré en contacto contigo en las próximas 24 horas.');
      setFormData({ name: '', business: '', email: '', phone: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <section id="final-cta" className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            {content.title}
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {content.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center">
              <span className="text-2xl mr-4">{benefit.icon}</span>
              <span className="text-lg">{benefit.text}</span>
            </div>
          ))}
        </div>

        {/* Main CTA Container */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12">
          {/* Form Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Agenda tu llamada gratuita</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="px-4 py-3 bg-white/90 text-gray-900 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                  type="text"
                  placeholder="Tu negocio"
                  value={formData.business}
                  onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                  required
                  className="px-4 py-3 bg-white/90 text-gray-900 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email corporativo"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="px-4 py-3 bg-white/90 text-gray-900 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                  type="tel"
                  placeholder="Teléfono (opcional)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="px-4 py-3 bg-white/90 text-gray-900 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Agendando...' : content.cta.primary}
              </button>
            </form>
          </div>

          {/* Divider */}
          <div className="flex items-center mb-8">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="px-4 text-blue-200">o</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          {/* WhatsApp CTA */}
          <div className="text-center">
            <a
              href="https://wa.me/1234567890?text=Hola%20,%20quiero%20agendar%20una%20llamada%20gratuita"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transform hover:scale-105 transition-all duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              {content.cta.secondary}
            </a>
          </div>
        </div>

        {/* Urgency Banner */}
        <div className="mt-12 text-center bg-yellow-400/20 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/30">
          <div className="flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-yellow-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-yellow-300 font-semibold">Última oportunidad</span>
          </div>
          <p className="text-white font-medium">
            {content.urgency.text}
          </p>
          <p className="text-blue-200 text-sm mt-2">
            {content.urgency.reason}
          </p>
        </div>

        {/* Final Trust Message */}
        <div className="mt-12 text-center text-blue-200">
          <p className="text-sm">
            100% libre de compromiso. Tu privacidad es mi prioridad.
          </p>
        </div>
      </div>
    </section>
  );
}