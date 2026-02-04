import React from 'react'
import {useSelector} from "react-redux";
import "./CustomModal.css"

function CustomModal({id, showPopup, setShowPopup}) {
    const allUsers = useSelector((state)=>state.app.users);

    const singleUser= allUsers.filter((user)=>user.id===id);


  return (
    <div className='modal-bg'>
        <div className='modal-container'>
            <h2>{singleUser[0].name}</h2>
            <h3>{singleUser[0].email}</h3>
            <h4>{singleUser[0].age}</h4>
            <p>{singleUser[0].gender}</p>
            <button className='close-btn' onClick={()=>setShowPopup(false)}>Close</button>
        </div>

    </div>
  )
}

export default CustomModal