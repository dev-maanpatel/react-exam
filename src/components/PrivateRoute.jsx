import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function PrivateRoute({children}){
  const {isAuth} = useSelector(s=>s.auth)
  return isAuth ? children : <Navigate to='/login' />
}
