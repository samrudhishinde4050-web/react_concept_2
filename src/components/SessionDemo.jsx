import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const SessionDemo = () => {
    const [name, setName] =useState("");

    //load data form session storage when page loads
    useEffect(() =>{
         const savedName = sessionStorage.getItem("student");
         if(savedName){
            setName(savedName);
         }
    },[])
    // use removeItem
    const saveName =() =>{
        if(!name)
            return alert("Enter valid student name");
        sessionStorage.setItem("student", name);
        alert("saved in Seeion Stroage");
    };

    const clearName =() =>{
        sessionStorage.removeItem("student");
        setName("");
    }

  return (
    <div>
        <div className="container">
            <div className="row">
                <div className="col-md-4">
                    <input
                    className='form-control'
                    placeholder='Enter Student Name'
                    value={name}
                    onChange={(e) =>setName(e.target.value)}/>

                    <button onClick={saveName} className='btn btn-success m-2'>Save</button>
                     <button onClick={clearName} className='btn btn-sdanger m-2'>Clear</button>
                     <hr /><hr />

                     <h3 className='mt-4'>Stdent Name: {name}</h3>
                     <p>Note : Refresh Page - Data Stays</p>
                     <p>close Tab - data deleted</p>

                </div>
            </div>
        </div>
    </div>
  )
}

export default SessionDemo