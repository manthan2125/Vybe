import React from 'react'
import { GoHomeFill } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { RxVideo } from "react-icons/rx";
import { FiPlusSquare } from "react-icons/fi";
import dp from "../assets/dp.png"
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Nav = () => {

  const navigate = useNavigate()
  const {userData} = useSelector(state => state.user)

  return (
    <div className='w-[90%] lg:w-[40%] h-[60px] bg-black flex justify-around items-center fixed bottom-[20px] rounded-full shadow-2xl shadow-[#000000] z-[100]'>
      <div 
      onClick={()=>navigate("/")}
      >
        <GoHomeFill className='text-white cursor-pointer w-[25px] h-[25px]'/>
      </div>

     <div 
    //  onClick={()=>navigate("/search")}
     >
        <FiSearch className='text-white cursor-pointer w-[25px] h-[25px]'/>
      </div>
     <div 
    //  onClick={()=>navigate("/upload")}
     >
        <FiPlusSquare className='text-white cursor-pointer w-[25px] h-[25px]'/>
      </div>
     <div 
    //  onClick={()=>navigate("/loops")}
     >
        <RxVideo className='text-white cursor-pointer w-[28px] h-[28px]'/>
      </div>
      <div>
        <div 
        className="w-[35px] h-[35px] border-2 border-black rounded-full cursor-pointer overflow-hidden"
        onClick={() => navigate(`/profile/${userData.user.userName}`)}
        >
            <img
              src={userData?.user?.profileImage || dp}
              alt=""
              className="w-full object-cover" />
        </div>
      </div>
    </div>
  )
}

export default Nav
