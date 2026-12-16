import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const AxiosCrud = () => {
    const [user, setUser] = useState([]);
    const[name, setName] = useState("");
    const[email, setEmail] =useState("")
    const[editId, setEditId] =useState(null);

    const API ="http://localhost:5001/user";

    const fetchUser = async() =>{
        try{
            const res = await axios.get(API);
            setUser(res.data)
        }
        catch(err){
            console.error("Error Fetching user:", err)
        }
};

useEffect(()=>{
    fetchUser();
},[]);

const clearForm =()=>{
    setName("");
    setEmail("");
    setEditId(null);
};
const handleAdd =async() =>{
    if(!name.trim() || !email.trim()){
        return alert("Please Enter All field");
    }

    try{
        await axios.post(API, {
            name :name.trim(),
            email :email.trim()
        })
        alert("User Added SuccessFully");
        clearForm();
        await fetchUser();
    }

    catch(err){
            console.error("Error Loadling user:", err)
        }
}

const handleDelete = async(id) =>{
    if(!window.confirm("Are you suree want to delete this user")){
        return;
    }
    try{
        await axios.delete(`${API}/${id}`);
        await fetchUser();
    }
     catch(err){
            console.error("Error Loadling user:", err)
        }

}

// Edit 
const handleEdit = async(u) =>{
    setEditId(u.id);
    setName(u.name);
    setEmail(u.email);
}




  return (
    <div className='container'>
        <h3 className='text-primary'>CRUD API using Axios + ISON Server</h3>
        <hr /><hr />
        <div className='card p-3'>
            <h4>{editId ? "Edit USer" : "Add New User"}</h4>
      

        <div className='mb-3'>
            <label className='form-label'>Enter Name</label>
            <input type="text"
            className='form-control'
            placeholder='Enter Name'
            value={name}
            onChange={(e) =>setName(e.target.value)}/>
        </div>

        <div className='mb-3'>
            <label className='form-label'>Enter Email</label>
            <input type="email"
            className='form-control'
            placeholder='Enter Email'
            value={email}
            onChange={(e) =>setEmail(e.target.value)}/>
        </div>

        {editId ? (
            <div>
                <button className='btn btn-Info'>Upadate User(PUT)</button>
                 <button className='btn btn-warning'>Upadate User(Patch)</button>
                  <button className='btn btn-danger'>Clear Form(Patch)</button>


            </div>


        ) :(
             <button className='btn btn-warning'onClick={handleAdd}>Add User(POST)</button>

        )}
          </div>
        <table className='table table-bordered table-stripped table-primary'>
            <thead className='table-dark'>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {user.length > 0 ? (
                user.map((u)=>(
                    <tr key={u.id}>
                          <td>{u.id}</td>
                          
                          <td>{u.name}</td>
                          <td>{u.email}</td>

                          <td>
                            <button className='btn btn-sm btn-primary mb-2'  onClick={()=>handleEdit(u)}>Edit</button>
                           <button className='btn btn-sm btn-danger mb-2' onClick={()=>handleDelete(u.id)}>Delete</button>

                          </td>
                    </tr>
                ))
            ):(
                <tr colSpan='4' className='text-center h1'>
                    <td>
                        No user records found
                    </td>
                </tr>
            )}
            </tbody>
        </table>
    </div>
  )
}


export default AxiosCrud



