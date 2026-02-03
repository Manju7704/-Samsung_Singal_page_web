import axios from 'axios'
import React, { useState } from 'react'

const Registration = () => {
    const [user,setuser]=useState("")
    const [password,setpassword]=useState("")
    const [mail,setemail]=useState("")
    const [number,setnumber]=useState("")

    function handleform(e){
        e.preventDefault()

        const data={
            user:user,
            password:password,
            mail:mail,
            number:number
        }
        axios.post("http://localhost:5000/user",data)
        .then(()=>{
            alert("data saved")
            setuser("")
            setemail("")
            setpassword("")
            setnumber("")
        })
        .catch(err=>console.log(err));

    }

  return (
    <>
    <h1>user:{user}</h1>
    <center style={{margin:"100px"}}>
        <form action="">
            <input type="text" required value={user}  onChange={(e)=>{setuser(e.target.value)}}/>
            <br />
            <input type="password" required value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
            <br />
            <input type="text" required value={mail} onChange={(e)=>{setemail(e.target.value)}}/>
            <br />
            <input type="number" required value={number} onChange={(e)=>{setnumber(e.target.value)}}/>
            <br />
            <button onClick={handleform}>Registration</button>
        </form>
    </center>
    
    </>
  )
}

export default Registration