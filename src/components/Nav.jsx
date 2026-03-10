import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dark, light } from '../redux/slices/themeSlice'

const Nav = () => {

    const theme = useSelector((state) => state.theme.value)
    const dispatch = useDispatch()
  return (
    <div>
        <h1>current theme is {theme}</h1>
        <button onClick={()=>{
            dispatch(light())
        }}>Change theme to light</button>
        <button onClick={()=>{
            dispatch(dark())
        }}>Change theme to dark</button>
    </div>
  )
}

export default Nav