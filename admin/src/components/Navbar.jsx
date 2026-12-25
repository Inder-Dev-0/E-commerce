import { assets } from '../assets/admin_assets/assets'
import { useToken } from '../context/TokenContext'

const Navbar = () => {

    const { setToken } = useToken()

    const handleLogout = (value) => {
        setToken(value);
    };

    return <>
        <div className='flex items-center py-2 px-[4%] justify-between'>
            <img src={assets.logo} className='w-[max(10%,80px)]' alt="" />
            <button onClick={() => handleLogout('')} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm cursor-pointer'>Logout</button>
        </div>
    </>
}

export default Navbar