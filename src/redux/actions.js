const API='http://localhost:3001'

export const fetchRooms = ()=> async(dispatch)=>{
  dispatch({type:'LOADING'})
  const res = await fetch(`${API}/rooms`)
  const data = await res.json()
  dispatch({type:'ROOMS_SUCCESS',payload:data})
}

export const fetchReservations = ()=> async(dispatch)=>{
  const res = await fetch(`${API}/reservations`)
  const data = await res.json()
  dispatch({type:'RESERVATION_SUCCESS',payload:data})
}

export const addReservation = (reservation)=> async(dispatch)=>{
  await fetch(`${API}/reservations`,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(reservation)
  })
  dispatch(fetchReservations())
}

export const updateReservation = (id,reservation)=> async(dispatch)=>{
  await fetch(`${API}/reservations/${id}`,{
    method:'PUT',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(reservation)
  })
  dispatch(fetchReservations())
}

export const deleteReservation = (id)=> async(dispatch)=>{
  await fetch(`${API}/reservations/${id}`,{method:'DELETE'})
  dispatch(fetchReservations())
}
