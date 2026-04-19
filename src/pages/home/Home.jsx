import React from 'react'
import "./home.css"
import { Stories } from '../../components/stories/stories.jsx';
import { Posts } from '../../components/posts/posts.jsx';
export const Home = () => {
  return (
    <div className='home'>
      <Stories/>
      <Posts/>
    </div>
  )
}
