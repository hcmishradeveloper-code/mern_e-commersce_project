import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Nav(){
const navigate = useNavigate();
    const auth = localStorage.getItem('user')

    const logoutHandler = () => {
        localStorage.removeItem('user')
        navigate('/signup')
    }

    return(
        <div>
            <img className='logo' src="https://img.freepik.com/free-vector/gradient-code-logo-with-tagline_23-2148811020.jpg" alt="Logo"/>
            {
                auth ? 
                <ul className='nav-ul'>
                 <li><Link to="/">Products</Link></li>
                 <li><Link to="/add">Add Product</Link></li>
                 <li><Link to="/update/:id">Update Product</Link></li>
                 <li><Link to="/profile">Profile</Link></li>
                 <li className='li-right'><Link to="/signup" onClick={logoutHandler}>Logout ({JSON.parse(auth).name})</Link></li>
                </ul>
                :
                <ul className='nav-ul nav-right'>
                <li><Link to="/login">Login</Link>
               <Link to="/signup">Sign Up</Link></li>
                </ul>
            }
        </div>
    )
}
export default Nav;