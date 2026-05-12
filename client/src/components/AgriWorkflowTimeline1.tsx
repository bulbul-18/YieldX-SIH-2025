"use client";

import React from "react";

export default function AgriWorkflowAnimated() {
  const steps = [
    { number: "1", icon: "🌱", title: "Farm Analysis", description: "Comprehensive soil and climate analysis", delay: 0 },
    { number: "2", icon: "🤖", title: "AI Prediction", description: "Smart yield forecasting using AI", delay: 3 },
    { number: "3", icon: "💡", title: "Optimization", description: "Data-driven crop recommendations", delay: 6 },
    { number: "4", icon: "💰", title: "Govt Schemes", description: "Access to subsidies and support", delay: 9 },
    { number: "5", icon: "🚜", title: "Implementation", description: "Practical AI implementation", delay: 12 },
    { number: "6", icon: "📈", title: "Monitoring", description: "Continuous success tracking", delay: 15 },
  ];

  const pathData = "M 0 200 Q 300 50, 600 200 T 1200 200";

  // Calculate positions for floating cards to avoid overlap
  const getCardPosition = (index) => {
    const positions = [
      { left: "1%", top: "10%" },
      { left: "20%", top: "75%" },
      { left: "40%", top: "10%" },
      { left: "60%", top: "80%" },
      { left: "80%", top: "20%" },
      { left: "103%", top: "70%" }
    ];
    return positions[index];
  };

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Header */}
      
      <div className="relative max-w-6xl mx-auto">
        {/* Main animated road section */}


        {/* Horizontal step progress indicator */}
        <div className="relative">
          {/* Progress line */}
          <div className="absolute top-5 left-0 w-full h-1 bg-green-300 z-0"></div>
          
          {/* Step circles and labels */}
          <div className="relative flex justify-between z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* Step circle */}
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white mb-2">
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </div>
                
                {/* Step content */}
                <div className="text-center max-w-[150px]">
                  <div className="text-2xl mb-1">{step.icon}</div>
                  <h1 className="font-bold text-white text-sm mb-1">{step.title}</h1>
                  <p className="text-xs text-white leading-tight">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}