import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { createUser } from '../app/features/userDetailSlice';
import { useNavigate } from 'react-router-dom';

function CreateForm() {
    const [users, setUsers] = useState({});
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const getUserData = (e)=>{
        setUsers({...users, [e.target.name]: e.target.value});
    };

    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log("users...", users);
        dispatch(createUser(users));
        navigate("/read");
    }

  return (
    <div>
        <h1 className='heading mt-3'>Fill the form</h1>
        <div className="container d-flex justify-content-center">
  <form className="w-50 mt-5" onSubmit={handleSubmit}>
    
    <div className="mb-3">
      <label className="form-label">Name</label>
      <input type="text" name='name' className="form-control" onChange={getUserData}/>
    </div>

    <div className="mb-3">
      <label className="form-label">Email</label>
      <input type="email" name='email' className="form-control" onChange={getUserData}/>
    </div>

    <div className="mb-3">
      <label className="form-label">Age</label>
      <input type="text" name='age' className="form-control" onChange={getUserData}/>
    </div>

    <div className="form-check">
    <input className="form-check-input" type="radio" name="gender" value="Male" onChange={getUserData}/>
    <label className="form-check-label" >Male </label>
    </div>

    <div className="form-check mb-3">
    <input className="form-check-input" type="radio" name="gender" value="Female" onChange={getUserData}/>
    <label className="form-check-label" >Female </label>
    </div>

    <button type="submit" className="btn btn-primary">
      Submit
    </button>

  </form>
</div>

    </div>
  )
}

export default CreateForm