"use client";

import React, { useRef, useEffect, useState } from "react";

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
  const pathRef = useRef(null);

  // Restore the original card positions as before
  const getCardPosition = (index) => {
    const positions = [
      { left: "3%", top: "12%" },
      { left: "23%", top: "65%" },
      { left: "40%", top: "12%" },
      { left: "58%", top: "90%" },
      { left: "77%", top: "40%" },
      { left: "98%", top: "80%" },
    ];
    return positions[index];
  };

  return (
    <section className="relative overflow-hidden">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">
          AI-Powered Farming Workflow
        </h2>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Main animated road section */}
        <div className="relative h-64 md:h-96 mb-20">
          <svg viewBox="0 0 1200 400" className="w-full h-full" fill="none">
            <path
              ref={pathRef}
              d={pathData}
              stroke="#047857"
              strokeWidth="20"
              fill="transparent"
            />
            <path
              d={pathData}
              stroke="white"
              strokeWidth="6"
              strokeDasharray="25 15"
              fill="transparent"
            />

            {steps.map((step, index) => (
              <g key={index}>
                <circle r="20" fill="white" stroke="#047857" strokeWidth="2">
                  <animateMotion dur="20s" repeatCount="indefinite" begin={`${step.delay}s`} path={pathData} rotate="auto" />
                </circle>
                <text textAnchor="middle" dominantBaseline="middle" fontSize="20" fill="#047857" fontWeight="bold">
                  <animateMotion dur="20s" repeatCount="indefinite" begin={`${step.delay}s`} path={pathData} rotate="auto" />
                  {step.icon}
                </text>
              </g>
            ))}
          </svg>

          {/* Floating step cards */}
          {steps.map((step, index) => {
            const position = getCardPosition(index);

            return (
              <div
                key={index}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: position.left,
                  top: position.top,
                }}
              >
                <div className="rounded-xl p-4 shadow-2xl min-w-[180px] text-center flex flex-col items-center">
                  {![0, 2, 4].includes(index) && (
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold text-lg">{step.number}</span>
                    </div>
                  )}
                  <div className="text-2xl mb-1">{step.icon}</div>
                  <h3 className="font-bold text-white text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-white">{step.description}</p>
                  {[0, 2, 4].includes(index) && (
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mt-2">
                      <span className="text-white font-bold text-lg">{step.number}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}