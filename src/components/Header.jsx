import React from 'react'

const Header = () => (
  <header className="header">
    <div className="container">
      <h1>Моето приложение</h1>
      <nav>
        <a href="#">Home</a>
        <span style={{ color: 'rgba(255,255,255,0.6)' }}> | </span>
        <a href="#">About</a>
      </nav>
    </div>
  </header>
)

export default Header
