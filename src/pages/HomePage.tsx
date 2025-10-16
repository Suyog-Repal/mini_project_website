import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Fingerprint, Smartphone, Users, BarChart3, Lock } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import api from '../api/axiosConfig'; // ✅ Import backend API

const HomePage: React.FC = () => {
  const [backendMessage, setBackendMessage] = useState<string>('');

  // Fetch backend test message
  useEffect(() => {
    const fetchBackendMessage = async () => {
      try {
        const res = await api.get('/test'); // GET http://localhost:3000/api/test
        setBackendMessage(res.data.message);
      } catch (err) {
        console.error('Failed to fetch backend message:', err);
        setBackendMessage('Backend not reachable ❌');
      }
    };

    fetchBackendMessage();
  }, []);

  const features = [
    {
      icon: Fingerprint,
      title: 'Biometric Authentication',
      description: 'Advanced fingerprint recognition using R307 sensor for secure access control.'
    },
    {
      icon: Smartphone,
      title: 'Keypad Integration',
      description: 'Dual-factor security with both biometric and PIN-based authentication.'
    },
    {
      icon: Users,
      title: 'User Management',
      description: 'Comprehensive admin dashboard for managing users and access permissions.'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Live monitoring and detailed analytics of all authentication attempts.'
    },
    {
      icon: Lock,
      title: 'Secure Access Control',
      description: 'Hardware-integrated system ensuring maximum security for sensitive areas.'
    },
    {
      icon: Shield,
      title: 'Advanced Security',
      description: 'Multi-layered security with encrypted data transmission and secure storage.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900 rounded-full mb-6">
              <Shield className="h-12 w-12 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Dual-Factor
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                {' '}Authentication
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Advanced hardware-integrated authentication system combining biometric fingerprint recognition 
              with secure PIN verification for maximum security and user convenience.
            </p>
            {/* Show backend status */}
            <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mt-2">
              {backendMessage || 'Connecting to backend...'}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register">
              <Button size="lg" className="px-8 py-4">
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg" className="px-8 py-4">
                Admin Login
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">99.9%</div>
              <div className="text-gray-600 dark:text-gray-400">Authentication Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">&lt;2s</div>
              <div className="text-gray-600 dark:text-gray-400">Average Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-400">Real-time Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/50 dark:bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our comprehensive authentication system provides everything you need for 
              secure access control and user management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} hover className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mr-4">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Simple three-step process for secure authentication
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Register User
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Register your fingerprint and create a secure PIN through our web portal
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Authenticate
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Use both fingerprint and PIN on the hardware device for dual-factor security
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Access Granted
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Gain secure access with real-time logging and monitoring through our dashboard
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Secure Your Access?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of organizations using our dual-factor authentication system 
            for maximum security and peace of mind.
          </p>
          <Link to="/register">
            <Button variant="secondary" size="lg" className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-50">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
