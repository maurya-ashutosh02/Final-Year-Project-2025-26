import { Download, AlertCircle, CheckCircle } from 'lucide-react';

function ReportCard({ prediction, onDownload, downloading }) {
  const { disease, confidence, precautions, recommendedTests, symptoms } = prediction;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="border-b border-gray-200 pb-4 mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-800">Prediction Report</h3>
          <button
            onClick={onDownload}
            disabled={downloading}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            <Download className="h-5 w-5" />
            <span>{downloading ? 'Downloading...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <div className="flex items-start">
            <AlertCircle className="h-6 w-6 text-blue-600 mt-1 mr-3" />
            <div>
              <h4 className="font-semibold text-blue-900 text-lg">Predicted Disease</h4>
              <p className="text-blue-800 text-xl font-bold mt-1">{disease}</p>
              {confidence && (
                <p className="text-blue-600 text-sm mt-1">
                  Confidence: {(confidence * 100).toFixed(1)}%
                </p>
              )}
            </div>
          </div>
        </div>

        {symptoms && symptoms.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Your Symptoms:</h4>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((symptom, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {symptom}
                </span>
              ))}
            </div>
          </div>
        )}

        {precautions && precautions.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              Recommended Precautions:
            </h4>
            <ul className="space-y-2">
              {precautions.map((precaution, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span className="text-gray-700">{precaution}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {recommendedTests && recommendedTests.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Recommended Tests:</h4>
            <ul className="space-y-2">
              {recommendedTests.map((test, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span className="text-gray-700">{test}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <p className="text-yellow-800 text-sm">
            <strong>Disclaimer:</strong> This prediction is based on AI analysis and should not
            replace professional medical advice. Please consult with a healthcare provider for
            accurate diagnosis and treatment.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReportCard;
