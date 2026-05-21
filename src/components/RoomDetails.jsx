export default function RoomDetails({room}){
  return (
    <div className='card h-100 shadow-sm'>
      <div className='card-body'>
        <h5>{room.name}</h5>
        <p>Type: {room.type}</p>
        <p>Price: ₹{room.price}</p>
        <p>Status: <span className={room.available ? 'text-success' : 'text-danger'}>{room.available ? 'Available' : 'Booked'}</span></p>
        <p>Feature: {room.feature}</p>
      </div>
    </div>
  )
}
