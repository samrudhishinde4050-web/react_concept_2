import React, { useState } from 'react'
import axios from 'axios';

const AxiosPost = () => {

    const[name, setName] =useState("");
    const handleSubmit = async() =>{
        try{
            const res = await axios.post("https://jsonplaceholder.typicode.com/users",{name:name,

            })
            console.log("User Created", res.data)
        }catch(err){
            console.log(error)
        }
    }
  return (
    <div>
        <div className="container">
            <div className="row col-md-4">
                <input className='form-control' type="text" 
                placeholder='Enter Name'
                value={name}
                onChange={(e) =>setName(e.target.value)} />

                <button className='btn btn-primary' onClick={handleSubmit}>Create User</button>
            </div>
        </div>
    </div>
  )
}

export default AxiosPost