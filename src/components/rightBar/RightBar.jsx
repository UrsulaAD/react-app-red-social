import React from 'react'
import "./rightBar.css";

export const RightBar = () => {
  return (
    <div className='rightBar'>
    <div className='container'>
    <div className='item'>
      <span className='title'>Suggestions For You</span>
    <div className='user'>
    <div className='userInfo'>
      <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
      <span>JaneDoe</span>
    </div>
    <div className='buttons'>
      <button>follow</button>
      <button>dismiss</button>
    </div>

    </div>
    <div className='user'>
    <div className='userInfo'>
      <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
      <span>JaneDoe</span>
    </div>
    <div className='buttons'>
      <button>follow</button>
      <button>dismiss</button>
    </div>

    </div>

    </div>
    <div className="item">
      <span className='title'>
       Latest Activities
      </span>
          <div className='user'>
    <div className='userInfo'>
      <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
     <p>
      <span>JaneDoe</span> changed their cover picture
      </p>
    </div>
    <span>1 minute ago</span>

    </div>

    <div className='user'>
    <div className='userInfo'>
      <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
     <p>
      <span>JaneDoe</span>  changed their cover picture
      </p>
    </div>
    <span>1 minute ago</span>

    </div>

             <div className='user'>
    <div className='userInfo'>
      <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
     <p>
      <span>JaneDoe</span>  changed their cover picture</p>
    </div>
    <span>1 minute ago</span>
    </div>


           <div className='user'>
    <div className='userInfo'>
      <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
     <p>
      <span>JaneDoe</span>  changed their cover picture
      </p>
    </div>
    <span>1 minute ago</span>
    </div>


    </div>
        <div className="item">
          <span className='title'>
            Online Friends
          </span>
             <div className='user'>
                 <div className='userInfo'>
                 <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
                 <div className="online"/>
                 <span>JaneDoe</span>
            </div>
           </div>
           <div className='user'>
                 <div className='userInfo'>
                 <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
                 <div className="online"/>
                 <span>JaneDoe</span>
            </div>
           </div>
           <div className='user'>
                 <div className='userInfo'>
                 <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
                 <div className="online"/>
                 <span>JaneDoe</span>
            </div>
           </div>
           <div className='user'>
                 <div className='userInfo'>
                 <img src='https://i.pinimg.com/736x/a0/cb/0e/a0cb0ee5ddaeb03f109190b885ac6ab6.jpg' alt=''/>
                 <div className="online"/>
                 <span>JaneDoe</span>
            </div>
           </div>
        </div>
    </div>
    </div>
  )
}
