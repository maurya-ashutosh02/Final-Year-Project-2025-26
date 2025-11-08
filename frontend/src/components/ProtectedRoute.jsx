import { Navigate } from 'react-router-dom';
import useUserStore from '../store/userStore';

function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useUserStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.userType !== requiredRole) {
    const redirectTo = user?.userType === 'doctor' ? '/doctor-dashboard' : '/dashboard';
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}

export default ProtectedRoute;
