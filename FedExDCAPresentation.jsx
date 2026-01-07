import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, Shield, Zap, Database, BarChart3, Users, FileCheck, Award, ArrowRight, CheckCircle2, Target, Layers, Globe, Bell, MessageSquare, Clock, Lock, Smartphone, Code, LineChart, RefreshCw, AlertTriangle, DollarSign, GitBranch, Cpu, Phone, Mail, Calendar, Download, Video, Play } from 'lucide-react';

export default function FedExDCAPresentation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [animatedStats, setAnimatedStats] = useState({ recovery: 0, speed: 0, automation: 0, compliance: 0 });
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ recovery: 40, speed: 60, automation: 80, compliance: 100 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'problem', label: 'Problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'tech', label: 'Tech Stack' },
    { id: 'features', label: 'Features' },
    { id: 'demo', label: 'Demo' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'impact', label: 'Impact' }
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black bg-opacity-50 backdrop-blur-lg z-50 border-b border-purple-500 border-opacity-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl animate-pulse">
              F
            </div>
            <span className="font-bold text-xl">SMART DCA Platform</span>
          </div>
          <div className="hidden md:flex gap-6">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`text-sm transition-all ${
                  activeSection === section.id 
                    ? 'text-purple-400 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section - Enhanced */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20 relative">
        <div className="max-w-6xl text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-purple-500 bg-opacity-20 rounded-full border border-purple-400 border-opacity-30 animate-pulse">
            <span className="text-purple-300 font-semibold">🏆 FedEx SMART Hackathon 2025 - India</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent leading-tight">
            Reimagining Debt Collection
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-4">
            AI-Powered DCA Management Platform
          </p>
          <p className="text-lg text-gray-400 mb-8">
            🇮🇳 Made in India | Built for Enterprise Scale
          </p>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            Transform manual, fragmented debt collection into an intelligent, automated ecosystem with predictive analytics, real-time governance, and blockchain-verified audit trails.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => scrollToSection('solution')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500 transition-all flex items-center gap-2"
            >
              Explore Solution <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => scrollToSection('demo')}
              className="px-8 py-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-full font-semibold text-lg hover:bg-opacity-20 transition-all flex items-center gap-2 border border-white border-opacity-20"
            >
              Watch Demo <Download size={20} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            {[
              { icon: Brain, label: 'AI-Driven', value: 'Smart Prioritization', color: 'text-purple-400' },
              { icon: Zap, label: 'Automated', value: '80% Faster', color: 'text-pink-400' },
              { icon: Shield, label: 'Secure', value: 'Enterprise Grade', color: 'text-blue-400' },
              { icon: TrendingUp, label: 'Impact', value: '40% ↑ Recovery', color: 'text-green-400' }
            ].map((stat, i) => (
              <div key={i} className="text-center bg-white bg-opacity-5 backdrop-blur-sm rounded-xl p-4 border border-white border-opacity-10 hover:border-opacity-30 transition-all">
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-sm text-gray-400">{stat.label}</div>
                <div className="text-lg font-bold text-white">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="min-h-screen flex items-center px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-6 text-center">The Challenge</h2>
          <p className="text-xl text-gray-300 text-center mb-12">Manual processes cost enterprises millions annually</p>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Manual & Fragmented',
                description: 'Excel sheets, emails, and scattered follow-ups create chaos. 20+ hours wasted weekly on coordination.',
                icon: FileCheck,
                color: 'from-red-500 to-orange-500',
                stat: '₹50L+ annual loss'
              },
              {
                title: 'Zero Visibility',
                description: 'No audit trails, unclear ownership, delayed feedback loops. Compliance risks skyrocket.',
                icon: BarChart3,
                color: 'from-orange-500 to-yellow-500',
                stat: '45% cases lost'
              },
              {
                title: 'Poor Accountability',
                description: 'Limited performance tracking and weak governance controls. DCA performance varies wildly.',
                icon: Users,
                color: 'from-yellow-500 to-green-500',
                stat: '60% SLA breaches'
              },
              {
                title: 'Scaling Crisis',
                description: 'Rising volumes lead to escalations and recovery delays. System breaks at scale.',
                icon: AlertTriangle,
                color: 'from-green-500 to-blue-500',
                stat: '3x volume growth'
              }
            ].map((problem, i) => (
              <div key={i} className="bg-white bg-opacity-5 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 hover:border-opacity-30 hover:scale-105 transition-all">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${problem.color} flex items-center justify-center mb-4`}>
                  <problem.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{problem.title}</h3>
                <p className="text-gray-400 text-lg mb-4">{problem.description}</p>
                <div className="inline-block px-4 py-2 bg-red-500 bg-opacity-20 rounded-full text-red-300 text-sm font-semibold">
                  💥 {problem.stat}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section - Enhanced */}
      <section id="solution" className="min-h-screen flex items-center px-6 py-20 bg-black bg-opacity-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-6 text-center">Our Solution</h2>
          <p className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto">
            An end-to-end intelligent platform that centralizes, automates, and optimizes every aspect of DCA management with cutting-edge AI/ML
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: 'AI-Powered Intelligence',
                items: ['Smart case prioritization', 'Recovery prediction models', 'Risk scoring algorithms', 'NLP-based case analysis', 'Sentiment analysis', 'Fraud detection AI'],
                icon: Brain,
                gradient: 'from-purple-600 to-pink-600'
              },
              {
                title: 'Workflow Automation',
                items: ['SOP-driven workflows', 'Auto case allocation', 'RPA integration', 'SLA monitoring', 'Smart escalations', 'Multi-channel comms'],
                icon: Zap,
                gradient: 'from-pink-600 to-orange-600'
              },
              {
                title: 'Analytics & Governance',
                items: ['Real-time dashboards', 'Performance tracking', 'Blockchain audit trails', 'Compliance reporting', 'Predictive insights', 'Custom KPI engine'],
                icon: Shield,
                gradient: 'from-orange-600 to-purple-600'
              }
            ].map((pillar, i) => (
              <div key={i} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 hover:scale-105 transition-all">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center mb-6`}>
                  <pillar.icon className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                <ul className="space-y-2">
                  {pillar.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                      <CheckCircle2 size={16} className="mt-1 text-green-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="min-h-screen flex items-center px-6 py-20 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-5xl font-bold mb-6 text-center">System Architecture</h2>
          <p className="text-xl text-gray-300 text-center mb-16">Microservices-based, cloud-native, AI-first design</p>
          
          <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-sm rounded-3xl p-12 border border-purple-500 border-opacity-30">
            <div className="space-y-8">
              {/* Presentation Layer */}
              <div className="bg-white/5 rounded-2xl p-6 border border-blue-400/30 hover:border-blue-400/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Layers className="text-blue-400" size={24} />
                  <h3 className="text-xl font-bold">Presentation Layer</h3>
                  <span className="ml-auto text-sm text-gray-400">React + Next.js</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  {['Enterprise Dashboard', 'DCA Portal', 'Mobile App (iOS/Android)', 'Admin Console'].map((item, i) => (
                    <div key={i} className="bg-blue-500/10 rounded-lg p-4 border border-blue-400/20 text-center hover:border-blue-400/50 transition-all">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* AI/ML Layer */}
              <div className="bg-white/5 rounded-2xl p-6 border border-purple-400/30 hover:border-purple-400/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="text-purple-400" size={24} />
                  <h3 className="text-xl font-bold">AI/ML & Automation Engine</h3>
                  <span className="ml-auto text-sm text-gray-400">TensorFlow + PyTorch</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  {['Prioritization AI', 'Recovery Prediction', 'NLP Engine', 'Sentiment Analysis', 'Fraud Detection', 'Auto Workflows', 'RPA Bots', 'Smart Routing'].map((item, i) => (
                    <div key={i} className="bg-purple-500/10 rounded-lg p-4 border border-purple-400/20 text-center hover:border-purple-400/50 transition-all text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Logic Layer */}
              <div className="bg-white/5 rounded-2xl p-6 border border-pink-400/30 hover:border-pink-400/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="text-pink-400" size={24} />
                  <h3 className="text-xl font-bold">Core Microservices</h3>
                  <span className="ml-auto text-sm text-gray-400">Node.js + Python</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  {['Case Management', 'Workflow Engine', 'Analytics Service', 'Notification Hub', 'Payment Gateway', 'Communication Service', 'Reporting Engine', 'Integration Hub'].map((item, i) => (
                    <div key={i} className="bg-pink-500/10 rounded-lg p-4 border border-pink-400/20 text-center hover:border-pink-400/50 transition-all text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Layer */}
              <div className="bg-white/5 rounded-2xl p-6 border border-green-400/30 hover:border-green-400/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="text-green-400" size={24} />
                  <h3 className="text-xl font-bold">Data & Integration Layer</h3>
                  <span className="ml-auto text-sm text-gray-400">Multi-database Architecture</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  {['PostgreSQL', 'MongoDB', 'Redis Cache', 'Elasticsearch', 'S3 Storage', 'Kafka Queue', 'GraphQL API', 'Legacy Systems'].map((item, i) => (
                    <div key={i} className="bg-green-500/10 rounded-lg p-4 border border-green-400/20 text-center hover:border-green-400/50 transition-all text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Layer */}
              <div className="bg-white/5 rounded-2xl p-6 border border-orange-400/30 hover:border-orange-400/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="text-orange-400" size={24} />
                  <h3 className="text-xl font-bold">Security & Compliance</h3>
                  <span className="ml-auto text-sm text-gray-400">Zero Trust Architecture</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  {['OAuth 2.0 / SSO', 'Blockchain Audit', 'AES-256 Encryption', 'RBAC System', 'API Gateway', 'WAF Protection', 'GDPR Compliance', 'ISO 27001'].map((item, i) => (
                    <div key={i} className="bg-orange-500/10 rounded-lg p-4 border border-orange-400/20 text-center hover:border-orange-400/50 transition-all text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cloud Infrastructure */}
              <div className="bg-white/5 rounded-2xl p-6 border border-cyan-400/30 hover:border-cyan-400/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="text-cyan-400" size={24} />
                  <h3 className="text-xl font-bold">Cloud Infrastructure</h3>
                  <span className="ml-auto text-sm text-gray-400">AWS / Azure / GCP Ready</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  {['Kubernetes', 'Docker', 'CI/CD Pipeline', 'Auto-scaling', 'Load Balancer', 'CDN', 'Monitoring', 'Disaster Recovery'].map((item, i) => (
                    <div key={i} className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-400/20 text-center hover:border-cyan-400/50 transition-all text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section - New */}
      <section id="tech" className="min-h-screen flex items-center px-6 py-20 bg-black bg-opacity-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-6 text-center">Technology Stack</h2>
          <p className="text-xl text-gray-300 text-center mb-16">Modern, scalable, and battle-tested technologies</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                category: 'Frontend',
                icon: Code,
                color: 'from-blue-500 to-cyan-500',
                techs: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'React Query', 'Framer Motion', 'Chart.js']
              },
              {
                category: 'Backend',
                icon: Cpu,
                color: 'from-green-500 to-emerald-500',
                techs: ['Node.js', 'Python FastAPI', 'GraphQL', 'REST APIs', 'Microservices', 'WebSockets', 'gRPC', 'Message Queues']
              },
              {
                category: 'AI/ML',
                icon: Brain,
                color: 'from-purple-500 to-pink-500',
                techs: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Hugging Face', 'OpenAI GPT', 'LangChain', 'MLflow', 'Keras']
              },
              {
                category: 'Database',
                icon: Database,
                color: 'from-orange-500 to-red-500',
                techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Neo4j', 'TimescaleDB', 'Cassandra', 'S3']
              },
              {
                category: 'DevOps',
                icon: GitBranch,
                color: 'from-indigo-500 to-purple-500',
                techs: ['Kubernetes', 'Docker', 'Jenkins', 'GitHub Actions', 'Terraform', 'Prometheus', 'Grafana', 'ELK Stack']
              },
              {
                category: 'Security',
                icon: Lock,
                color: 'from-pink-500 to-rose-500',
                techs: ['OAuth 2.0', 'JWT', 'Blockchain', 'AES-256', 'SSL/TLS', 'Vault', 'WAF', 'SIEM']
              }
            ].map((stack, i) => (
              <div key={i} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 hover:border-opacity-30 hover:scale-105 transition-all">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stack.color} flex items-center justify-center mb-4`}>
                  <stack.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{stack.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {stack.techs.map((tech, j) => (
                    <span key={j} className="px-3 py-1 bg-white bg-opacity-10 rounded-full text-xs border border-white border-opacity-20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section id="features" className="min-h-screen flex items-center px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-6 text-center">Advanced Features</h2>
          <p className="text-xl text-gray-300 text-center mb-16">Built for enterprise scale with cutting-edge capabilities</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: 'AI Prioritization', desc: 'ML models rank cases by recovery probability, customer value, and risk score using ensemble methods', badge: 'AI-Powered' },
              { icon: Zap, title: 'Smart Workflows', desc: 'Low-code automation with SLA enforcement, dynamic escalations, and approval chains', badge: 'Automated' },
              { icon: BarChart3, title: 'Live Analytics', desc: 'Real-time dashboards with KPIs, predictive insights, and custom report builder', badge: 'Real-time' },
              { icon: Shield, title: 'Blockchain Audit', desc: 'Immutable audit trails with smart contracts for compliance and transparency', badge: 'Secure' },
              { icon: Target, title: 'Recovery Forecasting', desc: 'Predict collection outcomes and optimize strategies using time-series ML models', badge: 'Predictive' },
              { icon: MessageSquare, title: 'Omnichannel Comms', desc: 'WhatsApp, SMS, Email, Voice calls with sentiment analysis and auto-responses', badge: 'Multi-channel' },
              { icon: Globe, title: 'Multi-language NLP', desc: 'Support for 15+ Indian languages with regional compliance rules', badge: '🇮🇳 India-ready' },
              { icon: Smartphone, title: 'Mobile-first', desc: 'Native iOS/Android apps with offline mode and biometric authentication', badge: 'Mobile' },
              { icon: RefreshCw, title: 'Auto-reconciliation', desc: 'Payment gateway integration with automatic case closure and notifications', badge: 'Smart' },
              { icon: Bell, title: 'Intelligent Alerts', desc: 'Context-aware notifications with priority routing and escalation triggers', badge: 'Proactive' },
              { icon: DollarSign, title: 'Payment Plans', desc: 'AI-suggested EMI options with dynamic pricing and approval workflows', badge: 'Flexible' },
              { icon: FileCheck, title: 'Compliance Engine', desc: 'Automated SOP checks, regulatory reporting, and policy enforcement', badge: 'Compliant' }
            ].map((feature, i) => (
              <div key={i} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-10 hover:border-purple-400 transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <feature.icon className="w-10 h-10 text-purple-400 group-hover:scale-110 transition-transform" />
                  <span className="text-xs px-2 py-1 bg-purple-500 bg-opacity-20 rounded-full text-purple-300 border border-purple-400 border-opacity-30">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section - New */}
      <section id="demo" className="min-h-screen flex items-center px-6 py-20 bg-black bg-opacity-20 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Interactive Demo</h2>
          <p className="text-xl text-gray-300 mb-16">Experience the platform in action</p>
          
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-3xl p-12 border border-purple-500 border-opacity-30">
            {!showDemo ? (
              <div className="text-center py-20">
                <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <Phone className="w-16 h-16" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Live Demo Dashboard</h3>
                <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                  Click below to explore an interactive demo of the DCA management dashboard with real-time data visualization, AI insights, and workflow automation.
                </p>
                <button 
                  onClick={() => setShowDemo(true)}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500 transition-all"
                >
                  Launch Demo Dashboard
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold">Dashboard Overview</h3>
                  <button 
                    onClick={() => setShowDemo(false)}
                    className="px-4 py-2 bg-white bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-all"
                  >
                    Close Demo
                  </button>
                </div>
                
                <div className="grid md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-blue-500 bg-opacity-20 rounded-xl p-6 border border-blue-400 border-opacity-30">
                    <div className="text-3xl font-bold mb-2">₹2.4Cr</div>
                    <div className="text-sm text-gray-300">Total Outstanding</div>
                    <div className="text-xs text-green-400 mt-2">↑ 12% recovery</div>
                  </div>
                  <div className="bg-purple-500 bg-opacity-20 rounded-xl p-6 border border-purple-400 border-opacity-30">
                    <div className="text-3xl font-bold mb-2">847</div>
                    <div className="text-sm text-gray-300">Active Cases</div>
                    <div className="text-xs text-orange-400 mt-2">234 high priority</div>
                  </div>
                  <div className="bg-pink-500 bg-opacity-20 rounded-xl p-6 border border-pink-400 border-opacity-30">
                    <div className="text-3xl font-bold mb-2">23</div>
                    <div className="text-sm text-gray-300">DCAs Active</div>
                    <div className="text-xs text-blue-400 mt-2">98% SLA met</div>
                  </div>
                  <div className="bg-green-500 bg-opacity-20 rounded-xl p-6 border border-green-400 border-opacity-30">
                    <div className="text-3xl font-bold mb-2">68%</div>
                    <div className="text-sm text-gray-300">Recovery Rate</div>
                    <div className="text-xs text-green-400 mt-2">↑ 15% vs last month</div>
                  </div>
                </div>

                <div className="bg-white bg-opacity-5 rounded-xl p-8 text-left">
                  <h4 className="text-xl font-bold mb-4">🤖 AI Insights</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-purple-500 bg-opacity-10 rounded-lg">
                      <CheckCircle2 className="text-green-400 mt-1" size={20} />
                      <div>
                        <div className="font-semibold">High Recovery Probability</div>
                        <div className="text-sm text-gray-400">87 cases predicted to close this week (₹45L)</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-500 bg-opacity-10 rounded-lg">
                      <AlertTriangle className="text-orange-400 mt-1" size={20} />
                      <div>
                        <div className="font-semibold">SLA Risk Alert</div>
                        <div className="text-sm text-gray-400">34 cases need immediate attention to avoid breach</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-blue-500 bg-opacity-10 rounded-lg">
                      <TrendingUp className="text-blue-400 mt-1" size={20} />
                      <div>
                        <div className="font-semibold">DCA Performance</div>
                        <div className="text-sm text-gray-400">Top performer: DCA-07 with 84% recovery rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 text-left">
              <Video className="w-12 h-12 mb-4 text-purple-400" />
              <h3 className="text-2xl font-bold mb-3">Video Walkthrough</h3>
              <p className="text-gray-400 mb-4">5-minute product demo showcasing key features and user flows</p>
              <button className="px-6 py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 transition-all">
                Watch Video
              </button>
            </div>
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 text-left">
              <Code className="w-12 h-12 mb-4 text-pink-400" />
              <h3 className="text-2xl font-bold mb-3">GitHub Repository</h3>
              <p className="text-gray-400 mb-4">Full source code, documentation, and deployment guides</p>
              <button className="px-6 py-3 bg-pink-600 rounded-lg font-semibold hover:bg-pink-700 transition-all">
                View Code
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section - New */}
      <section id="roadmap" className="min-h-screen flex items-center px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-6 text-center">Product Roadmap</h2>
          <p className="text-xl text-gray-300 text-center mb-16">Our vision for the future</p>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 to-pink-500"></div>
            
            <div className="space-y-12">
              {[
                {
                  phase: 'Phase 1 - MVP',
                  timeline: 'Month 1-2',
                  items: ['Core case management', 'Basic AI prioritization', 'DCA portal', 'Real-time dashboards'],
                  status: 'In Progress',
                  color: 'from-green-500 to-emerald-500'
                },
                {
                  phase: 'Phase 2 - Enhancement',
                  timeline: 'Month 3-4',
                  items: ['Advanced ML models', 'WhatsApp integration', 'Payment gateway', 'Mobile apps'],
                  status: 'Planned',
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  phase: 'Phase 3 - Scale',
                  timeline: 'Month 5-6',
                  items: ['Blockchain audit', 'Multi-language NLP', 'Auto-reconciliation', 'Regional compliance'],
                  status: 'Future',
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  phase: 'Phase 4 - Innovation',
                  timeline: 'Month 7+',
                  items: ['Voice AI assistant', 'Predictive analytics 2.0', 'Global expansion', 'API marketplace'],
                  status: 'Vision',
                  color: 'from-orange-500 to-red-500'
                }
              ].map((phase, i) => (
                <div key={i} className={`relative ${i % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto md:text-left'}`}>
                  <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 hover:border-opacity-30 transition-all">
                    <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${phase.color} text-white font-semibold mb-4`}>
                      {phase.status}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{phase.phase}</h3>
                    <div className="text-gray-400 mb-4">{phase.timeline}</div>
                    <ul className={`space-y-2 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      {phase.items.map((item, j) => (
                        <li key={j} className="text-gray-300">• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={`absolute top-1/2 ${i % 2 === 0 ? 'right-0 md:-right-4' : 'left-0 md:-left-4'} transform -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-r ${phase.color} border-4 border-gray-900`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section - Enhanced */}
      <section id="impact" className="min-h-screen flex items-center px-6 py-20 bg-black bg-opacity-20 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Business Impact</h2>
          <p className="text-xl text-gray-300 mb-16">Transforming debt collection from cost center to strategic advantage</p>
          
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { value: animatedStats.recovery, label: 'Recovery Rate Increase', icon: TrendingUp, suffix: '%' },
              { value: animatedStats.speed, label: 'Faster Case Resolution', icon: Zap, suffix: '%' },
              { value: animatedStats.automation, label: 'Manual Work Reduction', icon: Target, suffix: '%' },
              { value: animatedStats.compliance, label: 'Audit Compliance', icon: Shield, suffix: '%' }
            ].map((metric, i) => (
              <div key={i} className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-400 border-opacity-30 hover:scale-105 transition-all">
                <metric.icon className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {metric.value}{metric.suffix}
                </div>
                <div className="text-gray-300">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 text-left">
              <DollarSign className="w-12 h-12 mb-4 text-green-400" />
              <h3 className="text-3xl font-bold mb-4">₹12 Cr+ Annual Savings</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• ₹8 Cr from improved recovery rates</li>
                <li>• ₹2.5 Cr from operational efficiency</li>
                <li>• ₹1.5 Cr from reduced escalations</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 text-left">
              <Clock className="w-12 h-12 mb-4 text-blue-400" />
              <h3 className="text-3xl font-bold mb-4">2,400+ Hours Saved/Month</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 80% reduction in manual data entry</li>
                <li>• 60% faster case allocation</li>
                <li>• 50% less time on reporting</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12">
            <Award className="w-16 h-16 mx-auto mb-6" />
            <h3 className="text-4xl font-bold mb-6">Why This Solution Wins</h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8 text-left">
              {[
                { 
                  title: 'Enterprise-Ready', 
                  desc: 'Scalable microservices architecture with 99.9% uptime SLA, disaster recovery, and multi-region deployment' 
                },
                { 
                  title: 'AI-First Approach', 
                  desc: 'Advanced ML models with continuous learning, ensemble methods, and explainable AI for transparency' 
                },
                { 
                  title: 'Measurable ROI', 
                  desc: 'Clear KPIs with real-time tracking, ₹12Cr+ annual savings, and 6-month payback period' 
                },
                { 
                  title: 'India-Focused', 
                  desc: '15+ Indian languages, regional compliance, UPI integration, and Aadhaar verification' 
                },
                { 
                  title: 'Innovation Stack', 
                  desc: 'Blockchain audit trails, NLP sentiment analysis, voice AI, and predictive forecasting' 
                },
                { 
                  title: 'Future-Proof', 
                  desc: 'Modular design, API-first architecture, and ready for global expansion beyond India' 
                }
              ].map((point, i) => (
                <div key={i} className="bg-white bg-opacity-10 rounded-xl p-6">
                  <h4 className="text-xl font-bold mb-2">{point.title}</h4>
                  <p className="text-purple-100 text-sm">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white border-opacity-10">
            <h3 className="text-3xl font-bold mb-8">Get in Touch</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-4 justify-center">
                <Mail className="w-6 h-6 text-purple-400" />
                <span>team@smartdca.in</span>
              </div>
              <div className="flex items-center gap-4 justify-center">
                <Phone className="w-6 h-6 text-purple-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-4 justify-center">
                <Calendar className="w-6 h-6 text-purple-400" />
                <span>Schedule Demo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black bg-opacity-50 py-8 text-center border-t border-purple-500 border-opacity-30 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center gap-8 mb-6">
            <button className="text-gray-400 hover:text-white transition-all">Documentation</button>
            <button className="text-gray-400 hover:text-white transition-all">API</button>
            <button className="text-gray-400 hover:text-white transition-all">GitHub</button>
            <button className="text-gray-400 hover:text-white transition-all">Contact</button>
          </div>
          <p className="text-gray-400">FedEx SMART Hackathon 2025 • Built with ❤️ in India using AI & Innovation</p>
          <p className="text-gray-500 text-sm mt-2">© 2025 SMART DCA Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}