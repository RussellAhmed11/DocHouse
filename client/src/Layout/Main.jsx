import React from 'react';
import { Outlet } from 'react-router-dom';

import Footer from '../Pages/Shared/Footer/Footer';
import Navbar from '../Pages/Shared/Navbar/Navbar';

const Main = () => {
    return (
        <div>
            <Navbar/>
            <div className='pt-24 min-h-[calc(100vh-68px)]'>
                <Outlet />
            </div>
         <Footer/>
        </div>
    );
};

export default Main;