import React from 'react'
import "./posts.css"
import { Post } from '../post/post'

export const Posts = () => {
    const posts = [{
      id: 1,
      name: "John Doe",
      userId: 1,
      profilePic: "https://i.pinimg.com/474x/d0/26/f6/d026f69962fce95c540183ae5f00d8b2.jpg",
      desc: "If anybody needs a tutorial into how do i make my note, heres one: ",
      img: "https://www.lemon8-app.com/seo/image?item_id=7311020350069047813&index=0&sign=09b422a6b0188118d913d3d32dc903f9"
    }, {
      id: 2,
      name: "Jane Doe",
      userId: 2,
      profilePic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCTscB8IFjUSaEBPfeb5dQ07UxJcljghOmKQ&s",
      desc: "I was gonna update the fanfic the danger of love but i remembered that i have to complete an exam for XAcademy, the life of a writer i guess"
    }
  ]   

  return (
    <div className='posts'>
      {posts.map(post => (
        <Post post = {post} key={post.id}></Post>
      ))}
    </div>
  )
}
