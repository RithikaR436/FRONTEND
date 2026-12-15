import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <div className='bg-gray-300  flex justify-around h-50 items-center' >
        <Link  className='bg-black text-white p-4 rounded-2xl shadow-2xl'to="/home">Home</Link>
    <Link  className='bg-black text-white p-4 rounded-2xl shadow-2xl' to="/about">About</Link>
    <Link   className='bg-black text-white p-4 rounded-2xl shadow-2xl'to="/contact">Contact</Link>
    <Link   className='bg-black text-white p-4 rounded-2xl shadow-2xl'to="/student">Student</Link></div>
    </>
  )
}

export default Navbar