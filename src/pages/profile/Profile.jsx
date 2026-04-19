import React from 'react'
import "./profile.css"
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import PinterestIcon from '@mui/icons-material/Pinterest';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PlaceIcon from '@mui/icons-material/Place';
import LanguageIcon from '@mui/icons-material/Language';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EmailIcon from '@mui/icons-material/Email';
import { Lan } from '@mui/icons-material';
import { Posts } from '../../components/posts/posts';

export const Profile = () => {
  return (
    <div className='profile'>
      <div className='images'>
        <img src='https://thumbs.dreamstime.com/b/vista-a%C3%A9rea-del-atardecer-de-la-ciudad-una-colorida-al-imagen-muestra-los-edificios-altos-un-r%C3%ADo-y-sol-que-oscila-entre-c%C3%A1lido-400415713.jpg' alt='' className='cover'/>
        <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt='' className='profilePic'/>
      </div>
      <div className='profileContainer'>
            <div className='uInfo'>
                <div className='left'>
                  <a href='https://www.facebook.com/?locale=es_LA'>
                    <FacebookIcon fontSize="small" />
                  </a>
                  <a href='https://www.instagram.com/?hl=es'>
                    <InstagramIcon fontSize="small" />
                  </a>
                  <a href='https://x.com/?lang=es'>
                    <XIcon fontSize="small" />
                  </a>
                  <a href='https://ar.pinterest.com/'>
                    <PinterestIcon fontSize="small" />
                  </a>
                  <a href='https://ar.linkedin.com/'>
                    <LinkedInIcon fontSize="small" />
                  </a>
                </div>
                <div className='center'>
                  <span>Jane Doe</span>
                  <div className='info'>
                     <div className='item'>
                      <PlaceIcon/>
                      <span>UK</span>
                     </div>
                      <div className='item'>
                        <LanguageIcon/>
                        <span>studient.life</span>
                      </div>
                  </div>
                  <button>follow</button>
                </div>
                <div className='right'>
                  <EmailIcon fontSize="small"/>
                  <MoreVertIcon fontSize="small"/>
                </div>
            </div>
            <Posts/>
      </div>
    </div>
  )
}
