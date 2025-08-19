import React from 'react'

const Footer = () => {
  return (
    <div className='bottom-0 left-0 bg-slate-800 text-white flex flex-col justify-center items-center w-full '>
        <div className='logo font-bold text=2xl'>
            <span className='text-green-700'>&lt;</span>
            Pass
            <span className='text-green-700'>OP/&gt;</span>
            </div>

            <div className='flex justify-center items-center '>Ctrated with <img className='w-7 m-2' src="/icon/heart.svg" alt="heart-icon" /> by CodeWithAbhi</div>
    </div>
    
  )
}

export default Footer
