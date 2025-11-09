'use client';

import { useState } from 'react';
import { portfolioContent } from '../../../content/data';

interface ProblemsSolutionsSectionProps {
  problemsSolutions: typeof portfolioContent.problemsSolutions;
}

export default function ProblemsSolutionsSection({ problemsSolutions }: ProblemsSolutionsSectionProps) {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="section-padding-apple" style={{backgroundColor: 'var(--bg-secondary)'}}>
      <div className="max-w-6xl mx-auto container-padding-apple">
        {/* Header Apple */}
        <div className="text-center mb-16">
          <h2 className="text-3xl-apple lg:text-4xl-apple font-bold-apple mb-6" style={{color: 'var(--gray-900)'}}>
            Problemas que resuelvo en días, no meses
          </h2>
          <p className="text-xl-apple max-w-3xl mx-auto" style={{color: 'var(--gray-600)', lineHeight: '1.6'}}>
            Transformo tus frustraciones diarias en automatizaciones que funcionan mientras duermes
          </p>
        </div>

        {/* Tabs mobile Apple */}
        <div className="flex flex-wrap gap-apple-sm justify-center mb-12 lg:hidden">
          {problemsSolutions.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-4 py-2 rounded-full text-xs-apple font-semibold-apple transition-all duration-200 button-apple ${
                activeTab === item.id
                  ? ''
                  : ''
              }`}
              style={{
                backgroundColor: activeTab === item.id ? 'var(--system-blue)' : 'var(--bg-tertiary)',
                color: activeTab === item.id ? 'white' : 'var(--gray-700)',
                border: activeTab === item.id ? 'none' : '1px solid var(--gray-200)'
              }}
            >
              {item.problem.icon} {item.problem.title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Cards Desktop Apple */}
        <div className="grid lg:grid-cols-3 gap-apple-lg mb-16">
          {problemsSolutions.map((item, index) => (
            <div
              key={item.id}
              className={`card-apple p-8 cursor-pointer transition-all duration-300 ${
                activeTab === item.id || index === 0
                  ? 'ring-2 ring-opacity-50 scale-105'
                  : 'hover:ring-1 hover:ring-opacity-20'
              } ${index === 0 && !activeTab ? 'lg:col-span-3 lg:flex lg:items-center lg:justify-between' : ''}`}
              style={{
                ringColor: activeTab === item.id || index === 0 ? 'var(--system-blue)' : 'var(--gray-200)'
              }}
              onMouseEnter={() => setActiveTab(item.id)}
            >
              {/* Problem Apple */}
              <div className={`${index === 0 && !activeTab ? 'lg:flex-1 lg:pr-8' : ''}`}>
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-4">{item.problem.icon}</span>
                  <h3 className="text-xl-apple font-bold-apple" style={{color: 'var(--gray-900)'}}>{item.problem.title}</h3>
                </div>
                <p className="text-base-apple mb-4" style={{color: 'var(--gray-600)'}}>{item.problem.description}</p>
                <p className="text-sm-apple font-semibold-apple rounded-xl p-3"
                   style={{color: 'var(--system-red)', backgroundColor: 'rgba(255, 59, 48, 0.08)'}}>
                  🔴 {item.problem.pain}
                </p>
              </div>

              {/* Arrow Apple (desktop only) */}
              {index === 0 && !activeTab && (
                <div className="hidden lg:block">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{backgroundColor: 'var(--system-blue)'}}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Solution Apple */}
              <div className={`${index === 0 && !activeTab ? 'lg:flex-1 lg:pl-8 lg:border-l' : ''} mt-6 ${index === 0 && !activeTab ? 'lg:mt-0' : ''}`}
                 style={{borderColor: 'var(--gray-200)'}}>
                <h4 className="text-lg-apple font-bold-apple mb-3" style={{color: 'var(--system-blue)'}}>{item.solution.title}</h4>
                <p className="text-base-apple mb-4" style={{color: 'var(--gray-600)'}}>{item.solution.description}</p>
                <p className="text-sm-apple font-semibold-apple rounded-xl p-3"
                   style={{color: 'var(--system-green)', backgroundColor: 'rgba(52, 199, 89, 0.08)'}}>
                  ✅ {item.solution.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile detail Apple */}
        <div className="lg:hidden card-apple p-8" style={{border: '2px solid var(--system-blue)'}}>
          {problemsSolutions
            .filter(item => item.id === activeTab)
            .map(item => (
              <div key={item.id}>
                {/* Problem Detail Apple */}
                <div className="mb-8">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-4">{item.problem.icon}</span>
                    <h3 className="text-xl-apple font-bold-apple" style={{color: 'var(--gray-900)'}}>{item.problem.title}</h3>
                  </div>
                  <p className="text-base-apple mb-4" style={{color: 'var(--gray-600)'}}>{item.problem.description}</p>
                  <p className="text-sm-apple font-semibold-apple rounded-xl p-3"
                     style={{color: 'var(--system-red)', backgroundColor: 'rgba(255, 59, 48, 0.08)'}}>
                    🔴 {item.problem.pain}
                  </p>
                </div>

                {/* Divider Apple */}
                <div className="border-t my-8" style={{borderColor: 'var(--gray-200)'}}></div>

                {/* Solution Detail Apple */}
                <div>
                  <h4 className="text-lg-apple font-bold-apple mb-3" style={{color: 'var(--system-blue)'}}>{item.solution.title}</h4>
                  <p className="text-base-apple mb-4" style={{color: 'var(--gray-600)'}}>{item.solution.description}</p>
                  <p className="text-sm-apple font-semibold-apple rounded-xl p-3"
                     style={{color: 'var(--system-green)', backgroundColor: 'rgba(52, 199, 89, 0.08)'}}>
                    ✅ {item.solution.benefit}
                  </p>
                </div>
              </div>
            ))}
        </div>

        {/* CTA Intermedio Apple */}
        <div className="text-center mt-16">
          <button
            onClick={() => {
              document.getElementById('final-cta')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              });
            }}
            className="btn-primary-apple touch-target-apple"
          >
            Resolver estos problemas ahora →
          </button>
        </div>
      </div>
    </section>
  );
}