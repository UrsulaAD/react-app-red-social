import { AuthContext } from "../context/authContext";
import "./comments.css";
import React, { useContext, useState } from 'react'

export const Comments = () => {

    const {currentUser} = useContext(AuthContext);

    const comments = [{
      id: 1,
      desc: "I was hopping that you would make a post about this, thanks!",
      name: "Lucia Tomnson",
      userId: 3,
      profilePicture: "https://static.wikia.nocookie.net/ficcion-sin-limites/images/d/d4/Pomni1.png/revision/latest/scale-to-width-down/1200?cb=20231113224622&path-prefix=es"
    },{
      id: 2,
      desc: "Thankiu very much!",
      name: "Jane Doe",
      userId: 2,
      profilePicture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCTscB8IFjUSaEBPfeb5dQ07UxJcljghOmKQ&s"
    }]
  return (
    <div className="comments">
        <div className="write">
            <img src={currentUser.profilePic}/>
            <input type="text" placeholder="write a comment"></input>
            <button>  Send  </button>
        </div>
        {comments.map(comment =>(
           <div className="comment">
            <img src={comment.profilePicture}/>
            <div className="info">
                <span>{comment.name}</span>
                <p>{comment.desc}</p>
            </div>
            <span className="date"> 1 hour ago</span>
           </div> 
        ))}
    </div>
  )
}
