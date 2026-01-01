import React from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'
function Header() {
  return (
    <div className='navbar'>
      <NavLink to='/'>Home</NavLink>
      <NavLink to='/login'>Login</NavLink>
      <NavLink to='/contact'>Contact</NavLink>
      <NavLink to='/register'>Register</NavLink>
      <NavLink to='/product'>Product</NavLink>
      <NavLink to='/about'>About</NavLink>
    </div>
  )
}

export default Header

