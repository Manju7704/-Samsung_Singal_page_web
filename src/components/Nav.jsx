import React, { useState } from 'react'
import "../styles/global.css"
import { Link } from 'react-router-dom'


const Nav = () => {
    const [data,setdata]=useState(0)
    function incerment(){
        setdata(data+1)
    }
    function decrement() {
        setdata(data-1)
        
    }
  return (
    <>
   
    <div className='nav'>
        <div className="left">
            <h1><b>S A M S U N G</b></h1>
        </div>
        <div className="right">
            <h1>Home</h1>
            <div className='cart'><Link  style={{ height:"5px", width:"10px", fontWeight:"bolder", backgroundColor:"red", color:"black", borderRadius:"6px", padding:"5px",position:"relative",bottom:"53px",left:"63px"}}  to={"/cart"}>{data}</Link><img src="https://i.pinimg.com/736x/4f/74/89/4f7489062aa5c4c112943f402d29373c.jpg" alt="" style={{textDecoration:"none"}}/></div>
            <h1>:</h1>
        </div>

    </div>
    <br />
    <br />
    <div className="component">
        <div className='div1'>
           <img src="https://www.zdnet.com/a/img/2024/02/02/1bfa7d30-112c-4906-83a7-ce12551b7b16/galaxy-s24-ultra.jpg" alt="" />
           <br />
            <h2><b>Name:</b>Samsung s24 ultra Max</h2>
            <h2><b>Price:</b>1,20,999</h2>
            <br />
              <div>
                <h1><button onClick={incerment}>+</button></h1>
                <h1>{data}</h1>
                <h1><button onClick={decrement}>-</button></h1>
              </div>
        </div>
        <div className='div2'>
            <h1><b>Name</b> Samsung s24ultra pro Max</h1>
            <br />
            <h1><b>Price</b>1,21,000</h1>
            <h2>Specification <br />
            <h3>16 GB RAM || 516 STORAGE</h3>
            <h3>17.5cm 120ghz Display Smooth</h3>
            <h3>5000mAH</h3>
            <h3>8 Elite Snapdragon</h3>
            <h3 style={{color:"#A1BC98"}}>Buy Now</h3>
            </h2>
            <br /><br />
            <div>
                <center>
                    <h2><b>QUANTITY:</b>{data}*121000</h2>
                    <br /><br />
                <h2><b>Total::</b>{data*121000}</h2>
                <br />
                <button>Buy Now</button>
                </center>
            </div>

        </div>
    </div>
    

    
    </>
  )
}

export default Nav