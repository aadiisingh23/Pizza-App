import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <>
    <nav  className="navbar container flex justify-between items-center p-14">
      <Link to='/'>
      <img style={{width:'80px'}} src='../../../logo.png' alt="" />
      </Link>

      <ul className=" flex justify-between items-center gap-8 text-[14px]">
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li className='cart-btn flex items-center justify-center'>
          <Link to='/cart'>
          <div className='flex gap-2 items-center justify-center'>
            <span>5</span>
            <img style={{width:'24px' }} src="../../../cart.png" alt="" />
          </div>
          </Link>
        </li>
      </ul>
    </nav>
     
    </>
  )
}

export default Navbar



{/* <nav>
  <NavLink to="/" end style={({ isActive }) => ({
    color: isActive ? 'red' : 'black',
    fontWeight: isActive ? 'bold' : 'normal'
  })}>
    Home
  </NavLink>

  {' | '}

  <NavLink to="/about" style={({ isActive }) => ({
    color: isActive ? 'red' : 'black',
    fontWeight: isActive ? 'bold' : 'normal'
  })}>
    About
  </NavLink>
</nav> */}