import React, { useContext, useState } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';

export default function Login(){

    const [currState, setCurrState] = useState("Signup");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [bio, setBio] = useState("");
    const [isDataSubmitted, setIsDataSubmitted] = useState(false);

    const {login} = useContext(AuthContext);

    const onSubmit = (event)=>{
        event.preventDefault();

        if(currState == 'Signup' && !isDataSubmitted){
            setIsDataSubmitted(true);
            return;
        }
        login(currState === 'Signup' ? 'signup' : 'login', {fullName, email, password, bio});
    }
    return(
        <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
            {/* left */}
            <img src={assets.logo_big} className='w-[min(30vw,250px)]'/>

            {/* right */}

            <form onSubmit={onSubmit} className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg'>
                <h2 className='flex justify-between items-center  font-medium text-2xl'>{currState}{isDataSubmitted && <img onClick={()=>setIsDataSubmitted(false)} src={assets.arrow_icon} className='w-8 cursor-pointer'/>}</h2>

                {currState == "Signup" && !isDataSubmitted && (
                    <input onChange={(e)=> setFullName(e.target.value)} value={fullName} type='text' placeholder='Full Name' className='p-2 border border-gray-500 rounded-md focus:outline-none' required/>
                )}

                {!isDataSubmitted && (
                    <>
                    <input onChange={(e)=> setEmail(e.target.value)} value={email} type='email' placeholder='Email Address' className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'/>
                    <input onChange={(e)=> setPassword(e.target.value)} value={password} type='password' placeholder='Password' className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'/>
                    </>
                )}

                {currState === 'Signup' && isDataSubmitted && (
                    <textarea onChange={(e)=> setBio(e.target.value)} value={bio} rows={4} className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='provide a short bio... ' required></textarea>
                )}

                <button type='submit' className='py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'>
                    {currState === 'Signup' ? "Create Account" : "Login Now"}
                </button>

                <div className='flex items-center gap-2 text-sm text-gray-500'>
                    <input type='checkbox'/>
                    <p>Agree to the terms of use & privacy policy.</p>
                </div>

                <div>
                    {currState == "Signup" ? (
                        <p className='text-gray-600 text-sm'>Already have an account? <span onClick={()=> {setCurrState("Login"); setIsDataSubmitted(false)}}  className='font-medium text-violet-500 cursor-pointer'>Login here</span></p>
                    ): (<p className='text-gray-600 text-sm'>Create an account <span onClick={()=> setCurrState("Signup")} className='font-medium text-violet-500 cursor-pointer'>Signup</span></p>)}
                </div>

            </form>
        </div>
    )
}