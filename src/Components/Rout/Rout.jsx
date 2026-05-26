import React from 'react';
import HomeAndBanner from '../HomeAndBanner/HomeAndBanner';
import { Outlet, useNavigation } from 'react-router-dom';
import Footer from '../Footer/Footer';
import NavBar from '../NavBar/NavBar';

const Rout = () => {
    const navigation = useNavigation()
    return (
        <div>
            <NavBar></NavBar>
            {
                navigation.state === "loading" ?
                 <span className='loading loading-spinner loading-xl text-center mt-40 ml-180'></span> :
                <Outlet></Outlet>
            }
            
            <Footer></Footer>
        </div>
    );
};

export default Rout;