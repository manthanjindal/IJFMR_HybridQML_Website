
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Activity, RefreshCw, Server } from 'lucide-react';

// --- HYBRID WORKFLOW DIAGRAM ---
export const HybridWorkflowDiagram: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setActiveStage(s => (s + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-800">Hybrid System Architecture</h3>
      <p className="text-sm text-stone-500 mb-8 text-center max-w-md">
        Synergistic task allocation between Classical and Quantum processors.
      </p>
      
      <div className="relative w-full max-w-lg">
          {/* Classical CPU Block */}
          <div className={`absolute top-0 left-0 p-4 border-2 rounded-lg w-32 flex flex-col items-center transition-all duration-500 ${activeStage === 0 || activeStage === 3 ? 'border-stone-800 bg-stone-100' : 'border-stone-200 bg-white opacity-50'}`}>
              <Server size={24} className="text-stone-700 mb-2"/>
              <span className="text-xs font-bold text-stone-900">Classical CPU</span>
              <span className="text-[10px] text-stone-500 text-center mt-1">
                  {activeStage === 0 ? "Preprocessing" : activeStage === 3 ? "Optimization" : "Idle"}
              </span>
          </div>

          {/* Quantum QPU Block */}
          <div className={`absolute top-0 right-0 p-4 border-2 rounded-lg w-32 flex flex-col items-center transition-all duration-500 ${activeStage === 1 ? 'border-nobel-gold bg-nobel-gold/10' : 'border-stone-200 bg-white opacity-50'}`}>
              <Cpu size={24} className="text-nobel-gold mb-2"/>
              <span className="text-xs font-bold text-stone-900">Quantum QPU</span>
              <span className="text-[10px] text-stone-500 text-center mt-1">
                  {activeStage === 1 ? "Feature Mapping" : "Idle"}
              </span>
          </div>

          {/* Measurement Block */}
          <div className={`absolute top-28 left-[50%] -translate-x-[50%] p-4 border-2 rounded-lg w-32 flex flex-col items-center transition-all duration-500 ${activeStage === 2 ? 'border-blue-500 bg-blue-50' : 'border-stone-200 bg-white opacity-50'}`}>
              <Activity size={24} className="text-blue-500 mb-2"/>
              <span className="text-xs font-bold text-stone-900">Measurement</span>
              <span className="text-[10px] text-stone-500 text-center mt-1">
                  Collapse State
              </span>
          </div>

          {/* Connectors / Arrows */}
          <svg className="w-full h-48 pointer-events-none absolute top-8 z-[-1]">
              {/* CPU -> QPU */}
              <motion.path 
                d="M 120 20 L 370 20" 
                fill="none" 
                stroke={activeStage === 0 ? "#1c1917" : "#e5e7eb"} 
                strokeWidth="2"
                strokeDasharray="5,5"
                animate={{ strokeDashoffset: activeStage === 0 ? -100 : 0 }}
              />
              {/* QPU -> Measurement */}
              <motion.path 
                d="M 400 60 L 260 120" 
                fill="none" 
                stroke={activeStage === 1 ? "#C5A059" : "#e5e7eb"} 
                strokeWidth="2"
              />
              {/* Measurement -> CPU */}
              <motion.path 
                d="M 240 120 L 100 60" 
                fill="none" 
                stroke={activeStage === 2 ? "#3b82f6" : "#e5e7eb"} 
                strokeWidth="2"
              />
          </svg>
      </div>
      
      <div className="h-48"></div> {/* Spacer for absolute elements */}

      <div className="flex gap-2 mt-4">
          {["Data Prep", "Quantum Circuit", "Measure", "Optimize"].map((label, idx) => (
              <div key={idx} className={`text-[10px] px-2 py-1 rounded-full transition-colors ${activeStage === idx ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-400'}`}>
                  {label}
              </div>
          ))}
      </div>
    </div>
  );
};

// --- OPTIMIZATION LOOP DIAGRAM ---
export const OptimizationLoopDiagram: React.FC = () => {
  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-900">Variational Optimization Loop</h3>
      <p className="text-sm text-stone-600 mb-6 text-center max-w-md">
        Classical optimizers (e.g., Adam) iteratively tune the parameters (θ) of the quantum circuit to minimize the cost function.
      </p>

      <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Circular Path */}
          <div className="absolute inset-0 border-4 border-stone-300 rounded-full border-dashed animate-[spin_10s_linear_infinite]"></div>
          
          {/* Top Node: Classical Optimizer */}
          <div className="absolute top-0 -mt-6 bg-white p-3 rounded-xl shadow-md border border-stone-200 flex flex-col items-center z-10">
              <RefreshCw size={20} className="text-stone-700 mb-1"/>
              <span className="text-xs font-bold">Classical Optimizer</span>
              <span className="text-[9px] font-mono text-stone-500">Update θ</span>
          </div>

          {/* Bottom Node: Quantum Circuit */}
          <div className="absolute bottom-0 -mb-6 bg-stone-900 p-3 rounded-xl shadow-md border border-stone-700 flex flex-col items-center z-10 text-white">
              <Zap size={20} className="text-nobel-gold mb-1"/>
              <span className="text-xs font-bold">Quantum Circuit</span>
              <span className="text-[9px] font-mono text-stone-400">Compute E(θ)</span>
          </div>

          {/* Center Info */}
          <div className="flex flex-col items-center text-center">
             <div className="text-2xl font-serif text-stone-800">VQE / QAOA</div>
             <div className="text-xs text-stone-500 mt-1">Hybrid Feedback</div>
          </div>
          
          {/* Moving Particles */}
          <div className="absolute w-full h-full animate-[spin_4s_linear_infinite]">
              <div className="w-3 h-3 bg-nobel-gold rounded-full absolute top-0 left-1/2 -ml-1.5 -mt-1.5 shadow-sm"></div>
          </div>
      </div>
    </div>
  );
};

// --- PERFORMANCE CHART ---
export const PerformanceMetricDiagram: React.FC = () => {
    const [metric, setMetric] = useState<'accuracy' | 'stability' | 'efficiency'>('accuracy');
    
    // Data based on the research paper descriptions (Pages 22-24)
    const dataPoints = {
        accuracy: {
            classical: [90, 75, 55], // Classical decreases with data size
            quantum: [65, 68, 72], // Quantum stable but limited
            hybrid: [80, 88, 96]  // Hybrid increases with data size
        },
        stability: {
            classical: [95, 92, 90], // High stability
            quantum: [60, 50, 40], // Steep decline
            hybrid: [75, 70, 60]  // Middle ground, declines less than quantum
        },
        efficiency: {
             // Represents Efficiency (Higher is better) or Inverse Time
             classical: [80, 40, 10], // Efficiency drops steep (Time increases)
             quantum: [30, 40, 50],  // Improves with size due to parallelism
             hybrid: [60, 70, 85]   // Best overall efficiency for large data
        }
    };

    const labels = ["Small Data", "Medium Data", "Large Data"];
    const currentData = dataPoints[metric];

    const getDescription = () => {
        switch(metric) {
            case 'accuracy': return "Hybrid algorithms consistently improve accuracy as data complexity increases, while classical methods struggle.";
            case 'stability': return "Classical systems are most stable (90%). Hybrids offer a middle ground (60-75%) compared to unstable pure quantum systems.";
            case 'efficiency': return "Hybrid algorithms show superior computational efficiency for large datasets, balancing quantum parallelism with classical control.";
        }
    }

    return (
        <div className="flex flex-col md:flex-row gap-8 items-center p-8 bg-white text-stone-800 rounded-xl my-8 border border-stone-200 shadow-lg">
            <div className="flex-1 min-w-[240px]">
                <h3 className="font-serif text-xl mb-2 text-stone-900">Performance Metrics</h3>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed min-h-[60px]">
                    {getDescription()}
                </p>
                <div className="flex flex-wrap gap-2 mt-2 bg-stone-100 p-1 rounded-lg">
                    <button 
                        onClick={() => setMetric('accuracy')} 
                        className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-200 flex-1 ${metric === 'accuracy' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
                    >
                        Accuracy
                    </button>
                    <button 
                        onClick={() => setMetric('stability')} 
                        className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-200 flex-1 ${metric === 'stability' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
                    >
                        Stability
                    </button>
                    <button 
                        onClick={() => setMetric('efficiency')} 
                        className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-200 flex-1 ${metric === 'efficiency' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
                    >
                        Efficiency
                    </button>
                </div>
            </div>
            
            <div className="relative w-full max-w-sm h-64 bg-[#F9F8F4] rounded-xl border border-stone-100 p-6 flex justify-between items-end gap-4">
                {/* Chart Bars Grouped */}
                {labels.map((label, idx) => (
                    <div key={idx} className="flex flex-col items-center justify-end h-full gap-1 flex-1">
                        <div className="flex gap-1 items-end h-full w-full justify-center">
                            {/* Classical */}
                            <motion.div 
                                className="w-2 bg-stone-400 rounded-t-sm"
                                initial={{ height: 0 }}
                                animate={{ height: `${currentData.classical[idx]}%` }}
                                transition={{ type: "spring", stiffness: 60 }}
                            />
                            {/* Quantum */}
                            <motion.div 
                                className="w-2 bg-blue-400 rounded-t-sm"
                                initial={{ height: 0 }}
                                animate={{ height: `${currentData.quantum[idx]}%` }}
                                transition={{ type: "spring", stiffness: 60, delay: 0.1 }}
                            />
                            {/* Hybrid */}
                            <motion.div 
                                className="w-2 bg-nobel-gold rounded-t-sm shadow-[0_0_10px_rgba(197,160,89,0.4)]"
                                initial={{ height: 0 }}
                                animate={{ height: `${currentData.hybrid[idx]}%` }}
                                transition={{ type: "spring", stiffness: 60, delay: 0.2 }}
                            />
                        </div>
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-tighter text-center leading-tight">{label.replace(" ", "\n")}</span>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-2 text-xs font-medium text-stone-500">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-stone-400 rounded-sm"></div> Classical</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-400 rounded-sm"></div> Quantum</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-nobel-gold rounded-sm"></div> Hybrid</div>
            </div>
        </div>
    )
}
