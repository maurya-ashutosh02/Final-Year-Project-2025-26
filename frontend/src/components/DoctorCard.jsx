import { Phone, Mail, MapPin, Stethoscope } from 'lucide-react';

function DoctorCard({ doctor, onContact }) {
  const { name, specialization, location, email, phone, experience, rating } = doctor;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-100 rounded-full p-3">
            <Stethoscope className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{name}</h3>
            <p className="text-blue-600 font-medium">{specialization}</p>
          </div>
        </div>
        {rating && (
          <div className="bg-yellow-100 px-3 py-1 rounded-full">
            <span className="text-yellow-700 font-semibold">⭐ {rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      <div className="space-y-3 mb-4">
        {location && (
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="text-sm">{location}</span>
          </div>
        )}
        {email && (
          <div className="flex items-center text-gray-600">
            <Mail className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="text-sm">{email}</span>
          </div>
        )}
        {phone && (
          <div className="flex items-center text-gray-600">
            <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="text-sm">{phone}</span>
          </div>
        )}
        {experience && (
          <div className="flex items-center text-gray-600">
            <span className="text-sm font-medium">Experience: {experience} years</span>
          </div>
        )}
      </div>

      <button
        onClick={() => onContact && onContact(doctor)}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
      >
        Book Appointment
      </button>
    </div>
  );
}

export default DoctorCard;
