import React from 'react'
import { useState } from 'react'

const CookieExample = () => {
    const[name, setName] = useState("");

    const cookieSave=() =>{
        Cookies.set("username",name);
    alert("cookies saved!....");
    };

    const cookieGet=() =>{
        const data =Coolies.get("username");
        alert(data || "No Cookies found");
    };
     const cookieDelete = () => {
        Cookies.remove("username");
        alert("Cookie Deleted!");
    };

  return (
    <div>
        <div className="container">
            <div className="row">
                <h2>Cookie</h2>
                <input 
                type="text" 
                placeholder='Enter Name'
                className='form-control'
                value={name}
                 onChange={(e)=> setName(e.target.value)}
                 />

                 <button className='btn btn-primary' onClick={cookieSave}>Save</button>
               <button className='btn btn-warning' onClick={cookieGet}>Get</button>
                <button className='btn btn-danger' onClick={cookieDelete}>Delete</button>


            </div>
        </div>
    </div>
  )
}

export default CookieExample