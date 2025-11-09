import { Metadata } from 'next';
import { portfolioContent } from './features/portfolio/content/data';
import HeroSection from './features/portfolio/components/sections/HeroSection';
import ProblemsSolutionsSection from './features/portfolio/components/sections/ProblemsSolutionsSection';
import HowItWorksSection from './features/portfolio/components/sections/HowItWorksSection';
import CaseStudiesSection from './features/portfolio/components/sections/CaseStudiesSection';
import FinalCTASection from './features/portfolio/components/sections/FinalCTASection';

export const metadata: Metadata = {
  title: portfolioContent.seo.title,
  description: portfolioContent.seo.description,
  keywords: portfolioContent.seo.keywords,
  openGraph: {
    title: portfolioContent.seo.title,
    description: portfolioContent.seo.description,
    images: [portfolioContent.seo.ogImage],
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section - Lo más importante primero */}
      <HeroSection content={portfolioContent.hero} />

      {/* Sección de Problemas-Soluciones - Valor inmediato */}
      <ProblemsSolutionsSection problemsSolutions={portfolioContent.problemsSolutions} />

      {/* Cómo funciona - Proceso transparente */}
      <HowItWorksSection content={portfolioContent.howItWorks} />

      {/* Casos de estudio - Prueba social */}
      <CaseStudiesSection caseStudies={portfolioContent.caseStudies} />

      {/* CTA Final - Conversión */}
      <FinalCTASection content={portfolioContent.finalCTA} />
    </main>
  );
}