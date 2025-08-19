import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-slate-800 text-white '>
        <div className='mycontainer flex justify-between items-center px-4 py-5 h-14'>
        <div className='logo font-bold text=2xl'>
            <span className='text-green-700'>&lt;</span>
            Pass
            <span className='text-green-700'>OP/&gt;</span>
            </div>
        {/*<ul>
            <li className='flex gap-4'>
                <a href="#" className='hover:font-bold'>Home</a>
                <a href="#"className='hover:font-bold'>About</a>
                <a href="#"className='hover:font-bold'>Contact</a>
            </li>
        </ul>*/}
        <button className='text-white bg-green-500 my-5 rounded-full flex gap-1.5 justify-between items-center'>
          <img className='invert w-7 py-1 ' src="/icon/github.png" alt="he" />
          <span className='font-bold px-2'>GitHub</span>
        </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
