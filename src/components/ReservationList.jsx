import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteReservation, fetchReservations, updateReservation } from '../redux/actions';

export default function ReservationList(){
  const dispatch = useDispatch()
  const {reservations} = useSelector(s=>s.hotel)
  const [editId,setEditId] = useState(null)
  const [guest,setGuest] = useState('')

  useEffect(()=>{dispatch(fetchReservations())},[dispatch])

  const save=(id,item)=>{
    dispatch(updateReservation(id,{...item,guest}))
    setEditId(null)
  }

  return (
    <div>
      <h2 className='mb-3'>Reservation List</h2>
      <div className='row g-3'>
        {reservations.map(item=>(
          <div className='col-md-6' key={item.id}>
            <div className='card p-3 shadow-sm'>
              {editId === item.id ? (
                <input className='form-control mb-2' value={guest} onChange={(e)=>setGuest(e.target.value)} />
              ) : (
                <h5>{item.guest}</h5>
              )}
              <p>Room: {item.roomId}</p>
              <p>Check In: {item.checkIn}</p>
              <p>Check Out: {item.checkOut}</p>
              <div className='d-flex gap-2'>
                {editId === item.id ? (
                  <button className='btn btn-success btn-sm' onClick={()=>save(item.id,item)}>Save</button>
                ) : (
                  <button className='btn btn-warning btn-sm' onClick={()=>{setEditId(item.id);setGuest(item.guest)}}>Edit</button>
                )}
                <button className='btn btn-danger btn-sm' onClick={()=>dispatch(deleteReservation(item.id))}>Cancel</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
