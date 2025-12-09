
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, QuantumComputerScene } from './components/QuantumScene';
import { HybridWorkflowDiagram, OptimizationLoopDiagram, PerformanceMetricDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, Cpu, Zap } from 'lucide-react';

const AuthorCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-md hover:border-nobel-gold/50" style={{ animationDelay: delay }}>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-nobel-gold mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
      <p className="text-sm text-stone-400 mt-4 italic">Student Researcher</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">H</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              HYBRID<span className="font-normal text-stone-500">QML</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#algorithms" onClick={scrollToSection('algorithms')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Algorithms</a>
            <a href="#optimization" onClick={scrollToSection('optimization')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Optimization</a>
            <a href="#results" onClick={scrollToSection('results')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Results</a>
            <a 
              href="https://doi.org/10.36948/ijfmr.2024.v06i06.33629" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
            >
              Read Paper
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#algorithms" onClick={scrollToSection('algorithms')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Algorithms</a>
            <a href="#optimization" onClick={scrollToSection('optimization')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Optimization</a>
            <a href="#results" onClick={scrollToSection('results')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Results</a>
            <a 
              href="https://doi.org/10.36948/ijfmr.2024.v06i06.33629"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nobel-gold underline"
            >
              View DOI
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.92)_0%,rgba(249,248,244,0.6)_50%,rgba(249,248,244,0.3)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-nobel-gold text-nobel-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            IJFMR • Nov-Dec 2024
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-tight md:leading-[1.1] mb-8 text-stone-900 drop-shadow-sm">
            Optimizing <br/><span className="italic font-normal text-stone-600 block mt-2">Hybrid Algorithms</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            Investigating optimization strategies for combining Quantum Machine Learning and Classical Machine Learning to enhance performance and accuracy.
          </p>
          
          <div className="flex justify-center">
             <a href="#introduction" onClick={scrollToSection('introduction')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>EXPLORE THE RESEARCH</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Introduction */}
        <section id="introduction" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Introduction</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">The Curse of Dimensionality</h2>
              <div className="w-16 h-1 bg-nobel-gold mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-nobel-gold">C</span>lassical machine learning algorithms like SVMs and Neural Networks have been the cornerstone of data analysis. However, as data complexity grows, they face the "curse of dimensionality," struggling with scalability and processing time for high-dimensional data.
              </p>
              <p>
                <strong>Quantum Machine Learning (QML)</strong> offers a paradigm shift using qubits and superposition to perform parallel computations. Yet, current quantum computers (NISQ) face challenges like noise, decoherence, and limited qubit counts.
              </p>
              <p>
                <strong>The Solution:</strong> Hybrid algorithms that synergistically combine the strengths of both. By utilizing quantum circuits for feature mapping in high-dimensional spaces and classical systems for optimization, we can overcome the limitations of both paradigms.
              </p>
            </div>
          </div>
        </section>

        {/* Hybrid Algorithms & Architecture */}
        <section id="algorithms" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200">
                            <Cpu size={14}/> THE ARCHITECTURE
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Task Allocation</h2>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           Key hybrid models include <strong>Quantum Support Vector Machines (QSVM)</strong>, <strong>Quantum Neural Networks (QNN)</strong>, and the <strong>Variational Quantum Eigensolver (VQE)</strong>. These systems allocate tasks based on strength: 
                        </p>
                        <ul className="space-y-4 text-stone-600 mb-6">
                            <li className="flex gap-3">
                                <span className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center text-xs font-serif font-bold flex-shrink-0">1</span>
                                <span><strong>Classical CPU:</strong> Handles data preprocessing, feature selection, and parameter optimization (minimizing cost functions).</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="w-6 h-6 rounded-full bg-nobel-gold text-white flex items-center justify-center text-xs font-serif font-bold flex-shrink-0">2</span>
                                <span><strong>Quantum QPU:</strong> Executes quantum circuits for complex pattern recognition, state preparation, and feature mapping.</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <HybridWorkflowDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Optimization & Error Mitigation */}
        <section id="optimization" className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-stone-600 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-nobel-gold blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="order-2 lg:order-1">
                        <OptimizationLoopDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            <Zap size={14}/> OPTIMIZATION STRATEGIES
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Mitigating Noise</h2>
                        <p className="text-lg text-stone-400 mb-6 leading-relaxed">
                            Quantum noise creates "barren plateaus" where optimization stalls. The research highlights critical strategies to ensure convergence:
                        </p>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-serif text-xl text-nobel-gold mb-2">Error Mitigation (ZNE)</h4>
                                <p className="text-stone-400 text-sm"><strong>Zero-Noise Extrapolation</strong> estimates noise-free results by deliberately increasing noise and extrapolating to zero, avoiding the need for resource-heavy error correction.</p>
                            </div>
                            <div>
                                <h4 className="font-serif text-xl text-nobel-gold mb-2">Iterative Feedback Loops</h4>
                                <p className="text-stone-400 text-sm">Algorithms like QAOA use a classical feedback loop to iteratively tune quantum gate parameters, minimizing a cost function despite environmental noise.</p>
                            </div>
                            <div>
                                <h4 className="font-serif text-xl text-nobel-gold mb-2">Circuit Optimization</h4>
                                <p className="text-stone-400 text-sm">Minimizing circuit depth and using efficient gate decomposition to reduce error accumulation.</p>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </section>

        {/* Results */}
        <section id="results" className="py-24 bg-[#F9F8F4]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Performance & Efficiency</h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        The comparative analysis reveals that Hybrid Algorithms offer superior computational efficiency for large datasets compared to classical methods, while maintaining better stability than pure quantum approaches.
                    </p>
                </div>
                <div className="max-w-5xl mx-auto">
                    <PerformanceMetricDiagram />
                </div>
            </div>
        </section>

        {/* Future / Impact */}
        <section id="impact" className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 relative">
                    <div className="aspect-square bg-[#F5F4F0] rounded-xl overflow-hidden relative border border-stone-200 shadow-inner">
                        <QuantumComputerScene />
                        <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-stone-400 font-serif italic">Visualization of Hybrid Architecture</div>
                    </div>
                </div>
                <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">APPLICATIONS & FUTURE</div>
                    <h2 className="font-serif text-4xl mb-6 text-stone-900">Real-World Impact</h2>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                        Hybrid algorithms are revolutionizing fields requiring complex optimization and high-dimensional analysis:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                            <h4 className="font-bold text-stone-800 mb-1">Cryptography</h4>
                            <p className="text-sm text-stone-500">Developing quantum-resistant algorithms to secure data against future threats.</p>
                        </div>
                        <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                            <h4 className="font-bold text-stone-800 mb-1">Robotics</h4>
                            <p className="text-sm text-stone-500">Improving decision-making and path planning in autonomous systems.</p>
                        </div>
                        <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                            <h4 className="font-bold text-stone-800 mb-1">Finance</h4>
                            <p className="text-sm text-stone-500">Portfolio optimization and risk assessment with high-dimensional data.</p>
                        </div>
                         <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                            <h4 className="font-bold text-stone-800 mb-1">Drug Discovery</h4>
                            <p className="text-sm text-stone-500">Molecular simulation and generative chemistry.</p>
                        </div>
                    </div>
                    
                    <div className="p-6 bg-[#F9F8F4] border border-stone-200 rounded-lg border-l-4 border-l-nobel-gold">
                        <p className="font-serif italic text-xl text-stone-800 mb-4">
                            "By integrating the interpretability and efficiency of traditional algorithms with the adaptability of machine learning models... hybrid algorithms can address complex problems that would be challenging to solve using either approach alone."
                        </p>
                        <span className="text-sm font-bold text-stone-500 tracking-wider uppercase">— Manthan Jindal, IJFMR (2024)</span>
                    </div>
                </div>
             </div>
        </section>

        {/* Authors */}
        <section id="authors" className="py-24 bg-[#F5F4F0] border-t border-stone-300">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">THE RESEARCHER</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Author</h2>
                </div>
                
                <div className="flex justify-center">
                    <AuthorCard 
                        name="Manthan Jindal" 
                        role="Bal Bharti Public School Pitampura" 
                        delay="0s" 
                    />
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2">HybridQML</div>
                <p className="text-sm">Based on "How Can Hybrid Algorithms Combining Quantum Machine Learning and Classical Machine Learning be Optimised..."</p>
            </div>
            <div className="flex gap-6 text-xs font-bold tracking-widest uppercase">
                <a href="https://doi.org/10.36948/ijfmr.2024.v06i06.33629" className="hover:text-white transition-colors">IJFMR</a>
                <a href="#" className="hover:text-white transition-colors">Volume 6, Issue 6</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600">
            IJFMR240633629 • November-December 2024
        </div>
      </footer>
    </div>
  );
};

export default App;
