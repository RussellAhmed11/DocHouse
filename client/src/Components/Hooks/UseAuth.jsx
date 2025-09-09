import React, { useContext } from 'react';
import { AuthContex } from '../../Provider/AuthProvider/AuthProvider';

const UseAuth = () => {
    const auth=useContext(AuthContex)
    return (
       auth
    );
};

export default UseAuth;