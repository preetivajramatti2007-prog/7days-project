import React from 'react'
import './all.css'

const Top = () => {
  return (
    <div>

    <div  className='h1'>
      <div className='main-head'>
        <h1>Cafe</h1>
      </div>

      <div className='main'>
        <p>About us</p>
        <p>Contact us</p>
        <p>Login</p>
      </div>

      <div className='button'>
         <button className='sign In' onClick={()=>{setState(True)}}>Sign In</button>
         <button className='sign Up' onClick={()=>{setState(False)}}>Sign Up</button>
      </div>
    </div>
       
      
        
      
      
          <div className='login-style'>
         
          <lable style={{margin:"10px",marginLeft:"10px"}} htmlFor="">Username</lable>
          <input style={{margin:"10px"}} type="text" name='' id=''/>
          <lable style={{margin:"10px"}} htmlFor="">Password</lable>
          <input style={{margin:"10px"}} type="Password" name='' id=''/>
          <button style={{margin:"10px"}}>Submit</button>
        
        </div>
      </div>
     
      

    
  )
}

export default Top
