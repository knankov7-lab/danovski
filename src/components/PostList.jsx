import React from 'react'
import PostItem from './PostItem'

const PostList = (props) => {
  const { posts } = props
  return (
    <div className="post-list">
      {posts.map(post => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  )
}

export default PostList
