import React from 'react'
import "./login.css"
import { useContext } from 'react'
import { AuthContext } from '../../components/context/authContext'
import { Link } from 'react-router-dom'
export const Login = () => {
        const {login} = useContext(AuthContext);

        const handleLogin =()=>{
            login();
        }

  return (

    <div className='login'>

        <div className="card">

            <div className="left">
                <h1>Welcome to Student Life!</h1>
                <p>Student Life is a website designed for you, 
                your friends, and collagues to stay in touch, 
                connect with new people from your same feild.
                And learn from their techniques and experiences.
                Ready to get started?</p>
                <span>Don´t you have an account?</span>
                <Link to="/register">
                <button>Register</button>
                </Link>
            </div>

            <div className="right">
                <h1>Login</h1>
                <form>
                    <input type="text" placeholder="Username"></input>
                    <input type="password" placeholder="Password"></input>
                    <button onClick={handleLogin}>Login</button>
                </form>
            </div>
        </div>

        
    </div>
  )
}
