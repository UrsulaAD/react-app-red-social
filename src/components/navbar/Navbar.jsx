import React, { useContext } from 'react'
import "./navbar.css"
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/authContext';
export const Navbar = () => {

    const {currentUser} = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="left">
        <Link to="/" style={{textDecoration: "none"}}>
        <span>Studient Life</span>
        </Link>
        <HomeOutlinedIcon/>
        <GridViewOutlinedIcon/>
        <div className='search'>
          <SearchOutlinedIcon/>
          <input type="text" placeholder='Search'/>
        </div>
      </div>
      <div className="right">
        <PersonOutlineOutlinedIcon/>
        <EmailOutlinedIcon/>
      <NotificationsOutlinedIcon/>
      <div className='user'>
          <img src={currentUser.profilePic} alt='Oh no! Parece que ocurrio algo mal'/>
          <span>{currentUser.name}</span>
      </div>
      </div>
    </div>
  )
}
