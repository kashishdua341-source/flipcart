import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login ({setLogin}){
      const [username,setUsername]=useState('');
      const [email,setEmail]=useState('');
      const [password,setPassword]=useState('');
      const [user,setUser]= useState('');
      const navigate=useNavigate();

      function handleSubmit(e){
      e.preventDefault();
            // axios backend se frontend tk data bhejta h get and post get data ko hi m bhejta h and post data ko body m bhejta h 
      const ans= axios.post(
        'http://localhost:8000/api/login',
        {
        username,email,password,
       });
      console.log("data aa gya",ans.data);
      setUser(ans.data);
      // save a token in local storage 
      alert(`Form Submitted Successfully`);
      console.log("name:",username);
      setLogin(true);
      navigate('/setLogin');

      const token='jnjdjjbfdfb1234'
      localStorage.setItem('token', ans.data.token);
      }
     return(
       <>
       <div className="m-auto mt-10 rounded-2xl ">
         <form className="m-10 p-10 border-2 border-blue-500 rounded-lg bg-pink-300"
           onSubmit={handleSubmit}>
          <input type="text"
          value={username}
          onChange={ (e)=>setUsername(e.target.value)}
          className="border-2 border-blue-500 p-2 m-2"
          placeholder="Enter your username"/>
          <br></br>
          <input type="email"
          value={email}
          onChange={ (e)=>setEmail(e.target.value)}
          className="border-2 border-blue-500 p-2 m-2"
          placeholder="Enter your email"/>
          <br></br>
          <input type="password"
          value={password}
          onChange={ (e)=>setPassword(e.target.value)}
          className="border-2 border-blue-500 p-2 m-2"
          placeholder="Enter your password"/>
          <br></br>
         
         <button className="bg-green-500 text-black p-2 m-2 rounded-2xl"
         type="submit">Submit
         </button>
         </form>
       </div>
       </>
     )
}
export default Login ;