import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRooms } from '../redux/actions';
import RoomDetails from './RoomDetails';

export default function RoomList(){
  const dispatch = useDispatch()
  const {rooms,loading} = useSelector(s=>s.hotel)
  const [filter,setFilter] = useState('all')
  const [sort,setSort] = useState('default')

  useEffect(()=>{dispatch(fetchRooms())},[dispatch])

  let filtered = [...rooms]

  if(filter !== 'all') filtered = filtered.filter(r=>r.type === filter)
  if(sort === 'low') filtered.sort((a,b)=>a.price-b.price)
  if(sort === 'high') filtered.sort((a,b)=>b.price-a.price)

  return (
    <div>
      <div className='d-flex justify-content-between mb-3'>
        <h2>Hotel Rooms</h2>
        <div className='d-flex gap-2'>
          <select className='form-select' onChange={(e)=>setFilter(e.target.value)}>
            <option value='all'>All Types</option>
            <option value='Deluxe'>Deluxe</option>
            <option value='Suite'>Suite</option>
          </select>
          <select className='form-select' onChange={(e)=>setSort(e.target.value)}>
            <option value='default'>Sort</option>
            <option value='low'>Low to High</option>
            <option value='high'>High to Low</option>
          </select>
        </div>
      </div>
      {loading && <h4>Loading...</h4>}
      <div className='row g-3'>
        {filtered.map(room=>(
          <div className='col-md-4' key={room.id}>
            <RoomDetails room={room} />
          </div>
        ))}
      </div>
    </div>
  )
}
