import React, { useState } from "react";
import logo from "../assets/logo2.png";
import logo1 from "../assets/logo.png";
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { setUserData } from "../redux/userSlice";

function SignIn() {

  const [inputClicked, setInputClicked] = useState({
    userName: false,
    password: false,
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate();
  // const dispatch = useDispatch();

  const handleSignIn = async () => {
    setLoading(true);
    // setErr("");

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { userName, password },
        { withCredentials: true },
      );
      // console.log(result.data);
           
            
      // dispatch(setUserData(result.data));
      setLoading(false);
    } catch (error) {
      setErr(error.response?.data?.message);
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-linear-to-b from-black to-gray-900 flex flex-col justify-center items-center">
      <div className="w-[90%] lg:max-w-[60%]  h-125 bg-white rounded-2xl flex justify-center items-center overflow-hidden border-2 border-[#1a1f23]">
        <div className="w-full lg:w-[50%] h-full bg-white flex flex-col items-center justify-center p-2.5 gap-5">

          <div className="flex gap-2.5 items-center text-[20px] font-semibold mt-10">
            <span>Sign In to </span>
            <img src={logo} alt="" className="w-[70px]" />
          </div>

          {/* Input field for userName  */}
          <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black"
            onClick={() => setInputClicked({ ...inputClicked, userName: true })}>
            <label
              htmlFor="userName"
              className={`text-gray-700 absolute left-[20px] px-[8px] bg-white text-[15px] ${inputClicked.userName ? "top-[-15px]" : ""}`}>
              {" "}
              Enter Username
            </label>
            <input
              type="text"
              id="userName"
              className="w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0"
              required
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
            />
          </div>

          {/* Input field for password  */}
          <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black"
            onClick={() => setInputClicked({ ...inputClicked, password: true })}>
            <label
              htmlFor="password"
              className={`text-gray-700 absolute left-[20px] px-[8px] bg-white text-[15px] ${inputClicked.password ? "top-[-15px]" : ""}`}>
              {" "}
              Enter password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="w-[100%] h-[100%] rounded-2xl px-[20px] pt-2 outline-none border-0"
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password}/>

            {!showPassword ? 
            ( <IoIosEye 
            className="absolute cursor-pointer right-[20px] w-[25px] h-[25px]" 
            onClick={() => setShowPassword(true)}/>
            ) : ( 
            <IoIosEyeOff 
            className="absolute cursor-pointer right-[20px] w-[25px] h-[25px]" 
            onClick={() => setShowPassword(false)}/>
            )}
          </div>

          <div 
          className="w-[90%] px-5 cursor-pointer" 
          onClick={() => navigate("/forgot-password")}>
            Forgot Password
          </div>
          
          {/* {err && <p className="text-red-500">{err}</p>} */}

          <button 
          className="w-[70%] px-[20px] py-[10px] bg-black text-white font-semibold h-[50px] cursor-pointer rounded-2xl mt-[30px]" 
          onClick={handleSignIn} 
          disabled={loading}> 
          {loading ? <ClipLoader size={30} color="white" /> : "Sign In"}
          </button>

          <p 
          className="cursor-pointer text-gray-800" 
          onClick={() => navigate("/signup")}> 
          Want To Create A New Account ?{" "} 
          <span className="border-b-2 border-b-black pb-[3px] text-black"> Sign Up </span></p>
        </div>
        
        {/* VYBE LOGO  */}
        <div 
        className="md:w-[50%] h-full hidden lg:flex justify-center items-center bg-[#000000] flex-col gap-2.5 text-white text-[16px] font-semibold rounded-l-[30px] shadow-2xl shadow-black">
          <img src={logo1} alt="" className="w-[40%]" />
          <p>Not Just A Platform , It's A VYBE</p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
