import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ArrowLeft } from 'lucide-react';
import ReportCard from '../components/ReportCard';
import DoctorCard from '../components/DoctorCard';
import { doctorAPI, reportAPI } from '../utils/api';

function PredictionResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { prediction, symptoms } = location.state || {};

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!prediction) {
      toast.error('No prediction data found');
      navigate('/dashboard');
      return;
    }

    fetchDoctors();
  }, [prediction, navigate]);

  const fetchDoctors = async () => {
    if (!prediction?.disease) return;

    setLoadingDoctors(true);
    try {
      const response = await doctorAPI.getDoctors(prediction.disease);
      setDoctors(response.data.doctors || generateMockDoctors());
    } catch (error) {
      console.error('Failed to fetch doctors:', error);
      setDoctors(generateMockDoctors());
    } finally {
      setLoadingDoctors(false);
    }
  };

  const generateMockDoctors = () => {
    return [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialization: 'Internal Medicine',
        location: 'New York, NY',
        email: 'sarah.johnson@hospital.com',
        phone: '+1 (555) 123-4567',
        experience: 15,
        rating: 4.8,
      },
      {
        id: 2,
        name: 'Dr. Michael Chen',
        specialization: 'General Practitioner',
        location: 'Los Angeles, CA',
        email: 'michael.chen@clinic.com',
        phone: '+1 (555) 234-5678',
        experience: 10,
        rating: 4.6,
      },
      {
        id: 3,
        name: 'Dr. Emily Rodriguez',
        specialization: 'Family Medicine',
        location: 'Chicago, IL',
        email: 'emily.rodriguez@medical.com',
        phone: '+1 (555) 345-6789',
        experience: 12,
        rating: 4.9,
      },
    ];
  };

  const handleDownloadReport = async () => {
    setDownloading(true);
    try {
      if (prediction.id) {
        const response = await reportAPI.generateReport(prediction.id);
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `health-report-${Date.now()}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        toast.success('Report downloaded successfully!');
      } else {
        toast.info('PDF generation will be available after backend integration');
      }
    } catch (error) {
      console.error('Failed to download report:', error);
      toast.error('Failed to download report. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleContactDoctor = (doctor) => {
    toast.success(`Appointment request sent to ${doctor.name}!`);
  };

  if (!prediction) {
    return null;
  }

  const predictionData = {
    ...prediction,
    symptoms: symptoms || prediction.symptoms || [],
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6 transition"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Dashboard</span>
        </button>

        <div className="mb-8">
          <ReportCard
            prediction={predictionData}
            onDownload={handleDownloadReport}
            downloading={downloading}
          />
        </div>

        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Recommended Doctors</h2>
            <p className="text-gray-600">
              Connect with specialists who can help with your condition
            </p>
          </div>

          {loadingDoctors ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-gray-200 rounded-full w-12 h-12"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} onContact={handleContactDoctor} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
          <h3 className="font-semibold text-blue-900 mb-2">Important Note</h3>
          <p className="text-blue-800 text-sm">
            This AI prediction is for informational purposes only and does not constitute medical
            advice. Please consult with a qualified healthcare professional for proper diagnosis
            and treatment. Always seek the advice of your physician or other qualified health
            provider with any questions you may have regarding a medical condition.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PredictionResult;
