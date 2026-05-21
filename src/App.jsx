import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import RoomList from './components/RoomList';
import ReservationForm from './components/ReservationForm';
import ReservationList from './components/ReservationList';
import Login from './components/Login';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <div className='bg-light min-vh-100'>
      <Navbar />
      <div className='container py-4'>
        <Routes>
          <Route path='/' element={<RoomList />} />
          <Route path='/login' element={<Login />} />
          <Route path='/reservation' element={<PrivateRoute><ReservationForm /></PrivateRoute>} />
          <Route path='/reservations' element={<PrivateRoute><ReservationList /></PrivateRoute>} />
        </Routes>
      </div>
    </div>
  )
}
