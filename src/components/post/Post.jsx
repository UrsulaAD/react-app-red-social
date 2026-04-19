import React, { useState } from 'react'
import "./post.css"
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteOutlined from '@mui/icons-material/FavoriteOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ShareIcon from '@mui/icons-material/Share';
import TextsmsIcon from '@mui/icons-material/Textsms';
import { Link } from 'react-router-dom';
import { FavoriteBorderOutlined, More, TextsmsOutlined } from '@mui/icons-material';
import { Comments } from '../comments/Comments';
export const Post = ({post}) => {

  const liked = true;

  //Temporary
  const [commentOpen, setCommentOpen] = useState(false);

  return (
    <div className='post'>
      <div className='container'>
      <div className='user'>
        <div className='userInfo'>
          <img src={post.profilePic}/>
          <div className='details'>
            <Link to={`/profile/${post.userId}`} style={{textDecoration: "none"}}>
            <span className='name'>{post.name}</span>
            </Link>
            <span className='date'> 1 min ago</span>
          </div>
        </div>
        <MoreHorizIcon></MoreHorizIcon>
      </div>
      <div className='content'>
        <p>{post.desc}</p>
        <img src={post.img}/>
      </div>
      <div className='info'>
        <div className='item'>
          {liked ? <FavoriteOutlined/> : <FavoriteBorderOutlined/>}
         12 likes
        </div>
        <div className='item' onClick={() => setCommentOpen(!commentOpen)}>
          <TextsmsIcon/>
          15 coments
        </div>
        <div className='item'>
          <ShareIcon/>
          Share
        </div>
      </div>
        { commentOpen && <Comments/>}
      </div>
    </div>
  )
}
