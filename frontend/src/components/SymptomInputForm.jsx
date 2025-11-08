import { useState } from 'react';
import { Search, Loader } from 'lucide-react';

const commonSymptoms = [
  'Fever', 'Cough', 'Headache', 'Fatigue', 'Nausea', 'Vomiting',
  'Diarrhea', 'Abdominal Pain', 'Chest Pain', 'Shortness of Breath',
  'Dizziness', 'Muscle Pain', 'Joint Pain', 'Sore Throat', 'Runny Nose',
  'Skin Rash', 'Sweating', 'Chills', 'Loss of Appetite', 'Weight Loss',
  'Confusion', 'Weakness', 'Back Pain', 'Constipation', 'Swelling',
];

function SymptomInputForm({ onPredict, loading }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [customSymptom, setCustomSymptom] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleAddCustomSymptom = () => {
    if (customSymptom.trim() && !selectedSymptoms.includes(customSymptom.trim())) {
      setSelectedSymptoms([...selectedSymptoms, customSymptom.trim()]);
      setCustomSymptom('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedSymptoms.length > 0) {
      onPredict(selectedSymptoms);
    }
  };

  const filteredSymptoms = commonSymptoms.filter((symptom) =>
    symptom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Select Your Symptoms</h3>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search symptoms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6 max-h-64 overflow-y-auto p-2">
        {filteredSymptoms.map((symptom) => (
          <button
            key={symptom}
            type="button"
            onClick={() => handleSymptomToggle(symptom)}
            className={`p-3 rounded-lg border-2 transition-all ${
              selectedSymptoms.includes(symptom)
                ? 'bg-blue-100 border-blue-500 text-blue-700'
                : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-blue-300'
            }`}
          >
            {symptom}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Add custom symptom
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Enter symptom..."
            value={customSymptom}
            onChange={(e) => setCustomSymptom(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomSymptom())}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="button"
            onClick={handleAddCustomSymptom}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            Add
          </button>
        </div>
      </div>

      {selectedSymptoms.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Selected Symptoms ({selectedSymptoms.length}):
          </h4>
          <div className="flex flex-wrap gap-2">
            {selectedSymptoms.map((symptom) => (
              <span
                key={symptom}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center space-x-1"
              >
                <span>{symptom}</span>
                <button
                  type="button"
                  onClick={() => handleSymptomToggle(symptom)}
                  className="ml-1 text-blue-500 hover:text-blue-700"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={selectedSymptoms.length === 0 || loading}
        className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
          selectedSymptoms.length === 0 || loading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
        }`}
      >
        {loading ? (
          <>
            <Loader className="h-5 w-5 animate-spin" />
            <span>Analyzing Symptoms...</span>
          </>
        ) : (
          <span>Predict Disease</span>
        )}
      </button>
    </form>
  );
}

export default SymptomInputForm;
