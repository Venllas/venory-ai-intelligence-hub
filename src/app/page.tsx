'use client';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Lab from '@/components/sections/Lab';
import Footer from '@/components/layout/Footer';
import NeuralBackground from '@/components/ui/NeuralBackground';

export default function Home() {
  return (
    <main>
      <NeuralBackground />
      <Hero />
      <About />
      <Projects />
      <Lab />
      <Skills />
      <Footer />
    </main>
  );
}
