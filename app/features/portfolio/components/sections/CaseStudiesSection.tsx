'use client';

import { useState } from 'react';
import { portfolioContent } from '../../../content/data';

interface CaseStudiesSectionProps {
  caseStudies: typeof portfolioContent.caseStudies;
}

export default function CaseStudiesSection({ caseStudies }: CaseStudiesSectionProps) {
  const [activeStudy, setActiveStudy] = useState(1);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Resultados reales, transformaciones reales
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Así ayudé a negocios como el tuyo a recuperar tiempo y aumentar ingresos
          </p>
        </div>

        {/* Study Selector */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {caseStudies.map((study) => (
            <button
              key={study.id}
              onClick={() => setActiveStudy(study.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeStudy === study.id
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {study.client.name}
            </button>
          ))}
        </div>

        {/* Active Study Detail */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {caseStudies
            .filter(study => study.id === activeStudy)
            .map(study => (
              <div key={study.id} className="grid lg:grid-cols-2">
                {/* Left Column - Client Info */}
                <div className="p-8 lg:p-12 bg-gradient-to-br from-blue-50 to-white">
                  <div className="mb-8">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                      {study.client.industry} • {study.client.size}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{study.client.name}</h3>
                  </div>

                  {/* Challenge */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="text-red-500 mr-2">⚠️</span>
                      El Desafío
                    </h4>
                    <p className="text-gray-600">{study.client.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="text-blue-500 mr-2">⚡</span>
                      La Solución
                    </h4>
                    <p className="text-gray-600 mb-4">{study.solution.type}</p>
                    <div className="flex flex-wrap gap-2">
                      {study.solution.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Implementado en {study.solution.timeline}
                  </div>
                </div>

                {/* Right Column - Results */}
                <div className="p-8 lg:p-12 bg-white">
                  <h4 className="text-xl font-bold text-gray-900 mb-8">Resultados Cuantificables</h4>

                  {/* Results Grid */}
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="text-center p-6 bg-green-50 rounded-xl">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        {study.results.timeReduction}
                      </div>
                      <p className="text-sm text-gray-600">Tiempo reducido</p>
                    </div>
                    <div className="text-center p-6 bg-blue-50 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {study.results.costSavings}
                      </div>
                      <p className="text-sm text-gray-600">Ahorro de costos</p>
                    </div>
                    <div className="text-center p-6 bg-purple-50 rounded-xl">
                      <div className="text-3xl font-bold text-purple-600 mb-2">
                        {study.results.customerSatisfaction}
                      </div>
                      <p className="text-sm text-gray-600">Satisfacción cliente</p>
                    </div>
                    <div className="text-center p-6 bg-orange-50 rounded-xl">
                      <div className="text-3xl font-bold text-orange-600 mb-2">
                        {study.results.revenue}
                      </div>
                      <p className="text-sm text-gray-600">Incremento ingresos</p>
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-start mb-4">
                      <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                      <div>
                        <p className="text-gray-700 italic mb-4">
                          "{study.testimonial.quote}"
                        </p>
                        <div>
                          <p className="font-semibold text-gray-900">{study.testimonial.author}</p>
                          <p className="text-sm text-gray-600">{study.testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: "50+", label: "Negocios transformados" },
            { number: "10K+", label: "Horas ahorradas" },
            { number: "95%", label: "Clientes satisfechos" },
            { number: "7 días", label: "Tiempo promedio de implementación" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}