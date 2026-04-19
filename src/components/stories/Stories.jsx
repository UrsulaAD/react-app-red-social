import React from 'react'
import "./stories.css";
import { useContext } from 'react';
import { AuthContext } from '../context/authContext';

export const Stories = () => {

    const {currentUser} = useContext(AuthContext);

    const stories = [{
        id: 1,
        name:"Johnny",
        img:"https://static.nationalgeographicla.com/files/styles/image_3200/public/gautier-dagoty_-_marie-antoinette-_1775_1.jpg?w=1900&h=2381"
    },
    {
        id: 2,
        name:"Johnny",
        img:"https://static.nationalgeographicla.com/files/styles/image_3200/public/gautier-dagoty_-_marie-antoinette-_1775_1.jpg?w=1900&h=2381"
    },{
        id: 3,
        name:"Johnny",
        img:"https://static.nationalgeographicla.com/files/styles/image_3200/public/gautier-dagoty_-_marie-antoinette-_1775_1.jpg?w=1900&h=2381/"
    },{
        id: 4,
        name:"Johnny",
        img:"https://static.nationalgeographicla.com/files/styles/image_3200/public/gautier-dagoty_-_marie-antoinette-_1775_1.jpg?w=1900&h=2381"
    }
]

  return (
    <div className='stories'>
        <div className='story'>
                <img src={currentUser.profilePic}/>
                <span>{currentUser.name}</span>
                <button>+</button>
            </div>
        {stories.map(story => (
            <div className='story' key={story.id}>
                <img src={story.img}/>
                <span>{story.name}</span>
            </div>
        ))}
    </div>
  )
}

