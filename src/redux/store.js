import { legacy_createStore as createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk';

const initialState = {
  rooms:[],
  reservations:[],
  loading:false
}

const hotelReducer=(state=initialState,action)=>{
  switch(action.type){
    case 'LOADING':
      return {...state,loading:true}
    case 'ROOMS_SUCCESS':
      return {...state,rooms:action.payload,loading:false}
    case 'RESERVATION_SUCCESS':
      return {...state,reservations:action.payload}
    default:
      return state
  }
}

const authReducer=(state={isAuth:false},action)=>{
  switch(action.type){
    case 'LOGIN':
      return {isAuth:true}
    case 'LOGOUT':
      return {isAuth:false}
    default:
      return state
  }
}

const rootReducer = combineReducers({
  hotel:hotelReducer,
  auth:authReducer
})

const store = createStore(rootReducer,applyMiddleware(thunk))

export default store
