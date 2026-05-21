import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

export default function Navbar(){
  const {isAuth} = useSelector(s=>s.auth)
  const dispatch = useDispatch()
  const nav = useNavigate()

  const logout = ()=>{
    dispatch({type:'LOGOUT'})
    nav('/login')
  }

  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
      <div className='container'>
        <Link className='navbar-brand fw-bold' to='/'>HotelMS</Link>
        <div className='navbar-nav ms-auto gap-2'>
          <Link className='nav-link text-white' to='/'>Rooms</Link>
          <Link className='nav-link text-white' to='/reservation'>Book Room</Link>
          <Link className='nav-link text-white' to='/reservations'>Reservations</Link>
          {
            isAuth ? <button className='btn btn-danger btn-sm' onClick={logout}>Logout</button>
            : <Link className='btn btn-success btn-sm' to='/login'>Login</Link>
          }
        </div>
      </div>
    </nav>
  )
}
