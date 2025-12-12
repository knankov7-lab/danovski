import React from 'react'
import PostList from './PostList'

const Content = (props) => (
  <section className="content">
    <h2>Постове</h2>
    <PostList posts={props.posts} />
  </section>
)

export default Content
