// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from 'react';
import './Page.css';

const Page = () => {
  const [hoveredButton, setHoveredButton] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [predictions, setPredictions] = useState({
    careerMatch: 87,
    skillGap: 32,
    growthPotential: 94,
    marketDemand: 78
  });

  // Real-time clock animation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate live prediction updates
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setPredictions(prev => ({
        careerMatch: Math.min(98, Math.max(65, prev.careerMatch + (Math.random() - 0.5) * 3)),
        skillGap: Math.min(45, Math.max(15, prev.skillGap + (Math.random() - 0.5) * 2)),
        growthPotential: Math.min(98, Math.max(70, prev.growthPotential + (Math.random() - 0.5) * 2)),
        marketDemand: Math.min(95, Math.max(55, prev.marketDemand + (Math.random() - 0.5) * 3))
      }));
    }, 5000);
    return () => clearInterval(updateInterval);
  }, []);

  // Button configuration
  const buttons = [
    { 
      id: 'career', 
      label: 'Career Guide', 
      icon: '🚀',
      link: 'https://psychometric-test-irtd.vercel.app/', 
      color: '#667eea',
      prediction: '87% Match'
    },
    { 
      id: 'tutor', 
      label: 'AI Tutor', 
      icon: '🤖',
      link: 'http://localhost:3000/', 
      color: '#4ECDC4',
      prediction: 'Active Now'
    },
    { 
      id: 'notes', 
      label: 'AI Notes Generator', 
      icon: '📝',
      link: 'https://ainotesgenrater-1.onrender.com', 
      color: '#45B7D1',
      prediction: '2.4K Generated'
    },
    { 
      id: 'study', 
      label: 'Study Notes', 
      icon: '📚',
      link: 'http://localhost:5174/', 
      color: '#96CEB4',
      prediction: '15+ Topics'
    },
    { 
      id: 'project', 
      label: 'Project Management', 
      icon: '📊',
      link: 'https://project-management-gs.vercel.app/', 
      color: '#DDA0DD',
      prediction: '12 Active'
    }
  ];

  const [particles] = useState(() =>
    Array.from({ length: 15 }, () => ({
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 6 + 3}px`,
      x: `${Math.random() * 100}%`,
      duration: `${Math.random() * 10 + 10}s`
    }))
  );

  const handleButtonClick = (link) => {
    window.open(link, '_blank');
  };

  return (
    <div className="page-container">
      {/* Animated Background Particles */}
      <div className="particles">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="particle"
            style={{
              '--delay': particle.delay,
              '--size': particle.size,
              '--x': particle.x,
              '--duration': particle.duration
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="content-wrapper">
        {/* Left Side - Information */}
        <div className="left-section">
          <div className="header">
            <div className="badge">✨ AI-POWERED INSIGHTS</div>
            <h1 className="main-title">
              <span className="gradient-text">AI Career Mapping</span>
              <br />
              <span className="sub-title">& Predictive Guide</span>
            </h1>
            <p className="description">
              Our AI analyzes millions of career data points to provide 
              personalized predictions and guidance for your professional journey.
            </p>
            
            {/* Real AI Predictions */}
            <div className="predictions-grid">
              <div className="prediction-card">
                <div className="prediction-header">
                  <span className="prediction-icon">🎯</span>
                  <span className="prediction-label">Career Match</span>
                </div>
                <div className="prediction-value">{Math.round(predictions.careerMatch)}%</div>
                <div className="prediction-bar">
                  <div className="prediction-fill" style={{ width: `${predictions.careerMatch}%`, background: '#667eea' }}></div>
                </div>
                <div className="prediction-status">AI Recommended</div>
              </div>

              <div className="prediction-card">
                <div className="prediction-header">
                  <span className="prediction-icon">⚡</span>
                  <span className="prediction-label">Skill Gap</span>
                </div>
                <div className="prediction-value">{Math.round(predictions.skillGap)}%</div>
                <div className="prediction-bar">
                  <div className="prediction-fill" style={{ width: `${predictions.skillGap}%`, background: '#f093fb' }}></div>
                </div>
                <div className="prediction-status">Needs Improvement</div>
              </div>

              <div className="prediction-card">
                <div className="prediction-header">
                  <span className="prediction-icon">📈</span>
                  <span className="prediction-label">Growth Potential</span>
                </div>
                <div className="prediction-value">{Math.round(predictions.growthPotential)}%</div>
                <div className="prediction-bar">
                  <div className="prediction-fill" style={{ width: `${predictions.growthPotential}%`, background: '#4ECDC4' }}></div>
                </div>
                <div className="prediction-status">High Growth</div>
              </div>

              <div className="prediction-card">
                <div className="prediction-header">
                  <span className="prediction-icon">🏷️</span>
                  <span className="prediction-label">Market Demand</span>
                </div>
                <div className="prediction-value">{Math.round(predictions.marketDemand)}%</div>
                <div className="prediction-bar">
                  <div className="prediction-fill" style={{ width: `${predictions.marketDemand}%`, background: '#FF6B6B' }}></div>
                </div>
                <div className="prediction-status">In Demand</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Buttons */}
        <div className="right-section">
          <div className="right-header">
            <span className="clock">{currentTime.toLocaleTimeString()}</span>
            <span className="greeting">Welcome Back! 👋</span>
          </div>
          
          <div className="buttons-grid">
            {buttons.map((btn, index) => (
              <div
                key={btn.id}
                className={`button-wrapper ${hoveredButton === btn.id ? 'hovered' : ''}`}
                style={{ '--delay': `${index * 0.1}s` }}
                onMouseEnter={() => setHoveredButton(btn.id)}
                onMouseLeave={() => setHoveredButton(null)}
              >
                <button
                  className="feature-button"
                  style={{
                    '--btn-color': btn.color,
                    borderColor: hoveredButton === btn.id ? btn.color : '#e5e7eb',
                  }}
                  onClick={() => handleButtonClick(btn.link)}
                >
                  <span className="button-icon">{btn.icon}</span>
                  <div className="button-content">
                    <span className="button-text">{btn.label}</span>
                    <span className="button-prediction">{btn.prediction}</span>
                  </div>
                  <span className="button-arrow">→</span>
                  <span className="button-glow" style={{ background: btn.color }} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;