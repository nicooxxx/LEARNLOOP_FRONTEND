import React from 'react'

export default function PageLogin() {
  return (
    <div>
      <h2>Login</h2>
      <form>
        <input type="text" placeholder="Username" /><br />
        <input type="password" placeholder="Password" /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
