import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from './redux/slices/counterSlice'
import Nav from './components/Nav'

const App = () => {
  const num = useSelector((state)=> state.counter.value)
  const theme = useSelector((state)=> state.theme.value)
const dispatch = useDispatch()
  return (
    
    <div className='main'>
      <Nav />
      <h1>{num}</h1>
      <div>
      <button onClick={()=>{
        dispatch(increment())
      }}>increment</button>
      <button onClick={()=>{
        dispatch(decrement())
      }}>decrement</button>
      </div>
    </div>
  )
}

export default App