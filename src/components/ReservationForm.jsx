import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addReservation, fetchRooms } from '../redux/actions';

export default function ReservationForm(){
  const dispatch = useDispatch()
  const {rooms} = useSelector(s=>s.hotel)
  const [form,setForm] = useState({guest:'',roomId:'',checkIn:'',checkOut:''})

  useEffect(()=>{dispatch(fetchRooms())},[dispatch])

  const submit=(e)=>{
    e.preventDefault()
    dispatch(addReservation(form))
    alert('Reservation Added')
    setForm({guest:'',roomId:'',checkIn:'',checkOut:''})
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6'>
        <div className='card p-4 shadow'>
          <h3 className='mb-3'>Make Reservation</h3>
          <form onSubmit={submit}>
            <input className='form-control mb-3' value={form.guest} placeholder='Guest Name' onChange={(e)=>setForm({...form,guest:e.target.value})} />
            <select className='form-select mb-3' value={form.roomId} onChange={(e)=>setForm({...form,roomId:e.target.value})}>
              <option value=''>Select Room</option>
              {rooms.map(r=><option key={r.id} value={r.name}>{r.name}</option>)}
            </select>
            <input type='date' className='form-control mb-3' value={form.checkIn} onChange={(e)=>setForm({...form,checkIn:e.target.value})} />
            <input type='date' className='form-control mb-3' value={form.checkOut} onChange={(e)=>setForm({...form,checkOut:e.target.value})} />
            <button className='btn btn-primary w-100'>Reserve</button>
          </form>
        </div>
      </div>
    </div>
  )
}
