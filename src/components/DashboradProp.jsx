import React from 'react'
import ProfilrProp from './ProfilrProp'

const DashboradProp = ({username}) => {
  return (
    <div>
        
        <h1>Dashborad Props  </h1>
            <ProfilrProp username ={username}/>
       
    </div>
  )
}

export default DashboradProp