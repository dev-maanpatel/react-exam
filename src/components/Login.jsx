import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [user,setUser] = useState('')
  const [pass,setPass] = useState('')
  const dispatch = useDispatch()
  const nav = useNavigate()

  const handleSubmit=(e)=>{
    e.preventDefault()
    if(user && pass){
      dispatch({type:'LOGIN'})
      nav('/')
    }
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-4'>
        <div className='card shadow p-4'>
          <h3 className='mb-3'>User Login</h3>
          <form onSubmit={handleSubmit}>
            <input className='form-control mb-3' placeholder='Username' onChange={(e)=>setUser(e.target.value)} />
            <input type='password' className='form-control mb-3' placeholder='Password' onChange={(e)=>setPass(e.target.value)} />
            <button className='btn btn-primary w-100'>Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}
