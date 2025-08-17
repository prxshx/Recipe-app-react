import React from 'react'
import { NavLink } from 'react-router-dom'
import { GiKnifeFork } from "react-icons/gi";
const Logo = () => {
  return (
    <div className='mt-10 pb-5'>
      <div className='flex items-center justify-between'>
       <NavLink to='/'>
         <div className='flex items-center'>
          <GiKnifeFork size={30} />
          <i className='font-semibold'>delicious</i>
         </div>
       </NavLink>

       <NavLink to={`favourites/id`}>
     <div className=' flex items-center justify-end'>
        <i className='font-semibold'>favourites</i>
         <img src={`https://img.icons8.com/?size=160&id=sGQrCz1ti5x7&format=png`} className='w-[40px]' alt="" />
     </div>
      </NavLink>
      </div>
    </div>
  )
}

export default Logo
