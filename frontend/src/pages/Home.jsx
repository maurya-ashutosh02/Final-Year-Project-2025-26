import { Link } from 'react-router-dom';
import { Brain, Shield, Clock, Users, CheckCircle, ArrowRight } from 'lucide-react';
import useUserStore from '../store/userStore';

function Home() {
  const { isAuthenticated } = useUserStore();

  const features = [
    { icon: Brain, title: 'AI-Powered Diagnosis', description: 'Advanced machine learning algorithms analyze your symptoms for accurate predictions' },
    { icon: Clock, title: 'Instant Results', description: 'Get immediate disease predictions and health recommendations in seconds' },
    { icon: Users, title: 'Expert Doctors', description: 'Connect with specialized doctors based on your predicted condition' },
    { icon: Shield, title: 'Secure & Private', description: 'Your health data is encrypted and protected with industry-standard security' },
  ];

  const healthTips = [
    'Stay hydrated - drink at least 8 glasses of water daily',
    'Exercise regularly for at least 30 minutes a day',
    'Maintain a balanced diet rich in fruits and vegetables',
    'Get 7-8 hours of quality sleep every night',
    'Practice stress management techniques',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <span className="text-sm font-semibold">AI-Powered Healthcare</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Predict Diseases with <br />
              <span className="text-blue-200">Artificial Intelligence</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Advanced machine learning technology to help you understand your symptoms and connect
              with the right healthcare professionals
            </p>

            {/* ✅ Conditional Rendering */}
            {!isAuthenticated ? (
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/login"
                  className="bg-blue-700/50 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all border border-white/20 flex items-center space-x-2"
                >
                  <span>Sign In</span>
                </Link>
              </div>
            ) : (
              <Link
                to="/dashboard"
                className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose HealthGuard?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with medical expertise to provide you
              with reliable health insights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Health Tips */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
            <ol className="space-y-6 list-decimal list-inside text-gray-700">
              <li>Enter your symptoms and preferences</li>
              <li>AI model analyzes your symptoms instantly</li>
              <li>Get detailed predictions and doctor recommendations</li>
              <li>Book consultations with top specialists</li>
            </ol>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Daily Health Tips</h3>
            <ul className="space-y-4">
              {healthTips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust HealthGuard for their health insights.
          </p>
          {!isAuthenticated && (
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl"
            >
              <span>Create Free Account</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
