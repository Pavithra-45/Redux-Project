import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { deleteUsers} from "../app/features/userDetailSlice";

import { readUsers} from "../app/features/userDetailSlice";
import CustomModal from "./CustomModal";

import "./Read.css"
import { Link } from "react-router-dom";

function Read() {
    const dispatch = useDispatch();

    const [id, setId] = useState();
    const [showPopup, setShowPopup] = useState(false)
    const {users, loading} = useSelector((state)=>state.app)

    useEffect(()=>{
        dispatch(readUsers())
    },[]);

    if(loading){
        return <h2>Loading</h2>
    }

    return (
        <div>
            {showPopup && <CustomModal
                id= {id}
                showPopup={showPopup}
                setShowPopup={setShowPopup}
            />}
        <h1 className="heading my-4"> Personal Info</h1>
        <div>
            {users && users.map((user)=>(
                <div key={user.id} className="card w-50 mx-auto my-3">
            <div className="card-body">
                <h5 className="card-title">{user.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{user.email}</h6>
                <p className="card-text">{user.gender}</p>

                <button className="btn" onClick={()=>[setId(user.id), setShowPopup(true)]}>
                View
                </button>
                <Link to={`/edit/${user.id}`} className="btn">
                 Edit
                </Link>
                <Link onClick={()=> dispatch(deleteUsers(user.id))} className="btn">
                Delete
                </Link>
            </div>
            </div>
            ))}
        </div>
        </div>
    );
    }

    export default Read;
