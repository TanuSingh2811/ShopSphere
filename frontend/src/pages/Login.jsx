import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const Login = () => {
  const [currentState, setCurrentState] = useState('Sign Up');
  const {token,setToken,backendURL,navigate}=useContext(ShopContext)
const[password,setPassword]=useState("")
const[name,setName]=useState("")
const[email,setEmail]=useState("")

const OnSubmitHandler = async (event) => {
  event.preventDefault();

  try {
    if (currentState === 'Sign Up') {
      const response = await axios.post(
        backendURL + '/api/user/register',
        { name, email, password }
      );

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
      } else {
        toast .error(response.data.message);
      }

    } else {
      const response = await axios.post(
        backendURL + '/api/user/login',
        { email, password }
      );

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
      } else {
        toast.error(response.data.message);
      }
    }
  } catch (error) {
    console.error("Login/Register Error:", error);
    toast.error("Something went wrong. Try again!");
  }
};


useEffect(() => {
  if (token) {
    navigate("/"); 
  }
}, [token, navigate]);


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black">
      <form onSubmit={OnSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-md m-auto mt-14 gap-4 text-center">
        <div className="inline-flex flex-col items-center gap-2 mb-2 mt-10">
          <p className="text-3xl font-serif">{currentState}</p>
        </div>

        {currentState === 'Sign Up' && (
          <input
          onChange={(e)=>setName(e.target.value)}
        value={name}
          required
            type="text"
            placeholder="Name"
            className="w-full px-3 py-2 border border-gray-800"
          />
        )}

        <input
        required
        onChange={(e)=>setEmail(e.target.value)}
        value={email}
          type="email"
          placeholder="Email"
          className="w-full px-3 py-2 border border-gray-800"
        />

        <input
        onChange={(e)=>setPassword(e.target.value)}
        value={password}
          type="password"
          required
          placeholder="Password"
          className="w-full px-3 py-2 border border-gray-800"
        />

        <button
          type="submit"
          className="mt-4 px-6 py-2 bg-black text-white rounded hover:bg-gray-900 transition"
        >
          {currentState}
        </button>

        <p className="text-sm mt-3 text-gray-600 cursor-pointer">
          Forgot your password?
        </p>

        {/* Login/Signup Toggle Text */}
        <div className="mt-4 text-sm text-gray-700">
          {currentState === 'Login' ? (
            <p onClick={() => setCurrentState('Sign Up')} className="cursor-pointer hover:underline">
              Create account
            </p>
          ) : (
            <p onClick={() => setCurrentState('Login')} className="cursor-pointer hover:underline">
              Login Here
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
