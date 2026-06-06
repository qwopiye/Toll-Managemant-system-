import React from 'react'
import './Navber.css'
import{NavLink} from 'react-router-dom'
const navber = () => {
  return (
    <nav>
     <NavLink to={"/home"} className='nav_link'>Home</NavLink>
     <NavLink to={"/registration"} className='nav_link'>Resgistration</NavLink>
     <NavLink to={"/payment"} className='nav_link'>Payment</NavLink>
     <NavLink to={"/report"} className={'nav_link'}> Report</NavLink>

      
    </nav>
  )
}

export default navber
