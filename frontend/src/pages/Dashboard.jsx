import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Activity, FileText } from 'lucide-react';
import SymptomInputForm from '../components/SymptomInputForm';
import { predictionAPI } from '../utils/api';
import useUserStore from '../store/userStore';

function Dashboard() {
  const { user } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPredictionHistory();
  }, []);

  const fetchPredictionHistory = async () => {
    try {
      const response = await predictionAPI.getPredictionHistory();
      setPredictions(response.data.predictions || []);
    } catch (error) {
      console.error('Failed to fetch prediction history:', error);
    }
  };

  const handlePredict = async (symptoms) => {
    setLoading(true);
    try {
      const response = await predictionAPI.predict(symptoms);
      const prediction = response.data;

      toast.success('Prediction completed successfully!');
      navigate('/prediction-result', { state: { prediction, symptoms } });
    } catch (error) {
      const message = error.response?.data?.message || 'Prediction failed. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.fullName || 'User'}!
          </h1>
          <p className="text-gray-600">
            Enter your symptoms below to get an AI-powered disease prediction
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SymptomInputForm onPredict={handlePredict} loading={loading} />

            {loading && (
              <div className="mt-8 bg-white rounded-xl shadow-lg p-8 text-center">
                <div className="inline-block animate-pulse">
                  <Activity className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  AI is analyzing your symptoms...
                </h3>
                <p className="text-gray-600">
                  Our machine learning model is processing your data to provide accurate predictions
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-4">
                <FileText className="h-5 w-5 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-800">Recent Predictions</h3>
              </div>

              {predictions.length > 0 ? (
                <div className="space-y-3">
                  {predictions.slice(0, 5).map((prediction, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                      onClick={() => navigate('/prediction-result', { state: { prediction } })}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-800">{prediction.disease}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(prediction.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        {prediction.confidence && (
                          <span className="text-sm font-medium text-blue-600">
                            {(prediction.confidence * 100).toFixed(0)}%
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No predictions yet</p>
                  <p className="text-gray-400 text-xs mt-1">Start by entering your symptoms</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
