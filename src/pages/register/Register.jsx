import React from 'react'
import "./register.css"
import { Link } from 'react-router-dom'

export const Register = () => {
  return (
    <div className='register'>
        <div className="card">

            <div className="left">
                <h1>Did you know?</h1>
                <p>With an account, you can access 
                   all the features of our website 
                   for free, ensuring a dynamic and 
                   enjoyable experience.</p>
                <span>Do you have an account?</span>
                <Link to="/login">
                <button>Login</button>
                </Link>
            </div>

            <div className="right">
                <h1>Register</h1>
                <form>
                    <input type="text" placeholder="Username"></input>
                    <input type="email" placeholder="Email"></input>
                    <input type="password" placeholder="Password"></input>
                    <input type="text" placeholder="Name"></input>
                    <button>Register</button>
                </form>
            </div>
        </div>
    </div>
  )
}
