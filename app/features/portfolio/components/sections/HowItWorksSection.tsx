'use client';

import { portfolioContent } from '../../../content/data';

interface HowItWorksSectionProps {
  content: typeof portfolioContent.howItWorks;
}

export default function HowItWorksSection({ content }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {content.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {content.subtitle}
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {content.steps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Connection line */}
              {index < content.steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full">
                  <div className="flex items-center justify-center">
                    <div className="w-full h-0.5 bg-gradient-to-r from-blue-200 to-transparent"></div>
                  </div>
                </div>
              )}

              {/* Step Card */}
              <div className="relative bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group hover:bg-blue-50">
                {/* Number Badge */}
                <div className="absolute -top-4 left-8 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm group-hover:bg-blue-700 transition-colors">
                  {step.id}
                </div>

                {/* Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6">
                  {step.description}
                </p>

                {/* Duration */}
                <div className="flex items-center text-sm text-blue-600 font-medium">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {step.duration}
                </div>

                {/* Deliverable */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500">
                    <strong>Entregable:</strong> {step.deliverable}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center bg-blue-50 rounded-2xl p-8">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-blue-900">Garantía de Resultados</span>
          </div>
          <p className="text-blue-800 max-w-2xl mx-auto">
            Si en 7 días no ves valor real en la automatización implementada, no pagas.
            Simple como suena.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => {
              document.getElementById('final-cta')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              });
            }}
            className="px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Comenzar mi transformación →
          </button>
        </div>
      </div>
    </section>
  );
}