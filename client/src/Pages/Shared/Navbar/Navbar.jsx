import { Link } from "react-router-dom";

import docHouse from '../../../../../public/DocHouse.png'
const Navbar = () => {
    const links = <>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/'>About</Link></li>
        <li><Link to='/'>Apointment</Link></li>
        <li><Link to='/login'>Login</Link></li>
    </>
    return (
        <div className="bg-[#07332F] shadow-sm">
            <div className="navbar w-10/12 mx-auto">
                <div className="navbar-start text-base-100" >
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <Link to='/'>
                        <img
                            // className='hidden md:block'
                            src={docHouse}
                            alt='logo'
                            width='200'
                            height='200'
                        />
                    </Link>
                </div>
                <div className="navbar-end hidden lg:flex text-base-100">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
            </div>
        </div>

    );
};

export default Navbar;