import React from 'react'

const Login = () => {
  return (
    <>
    <h1>Login Page</h1>
    <form>
        <label htmlFor="name">name : </label>
        <input type="text" id='name' name='name' />
        <br></br> 
        <label htmlFor="email">email : </label>
        <input type="email" id='email' name='email' />
        <br></br>
        <label htmlFor="password">password : </label>
        <input type="password" id='password' name='password' />
        <br></br>
        <button type="submit">submit</button>
    </form>
    </>
  )
}

export default Login