import React from 'react'
import dp from "../assets/dp.png"
import VideoPlayer from './VideoPlayer'
import { GoHeartFill } from "react-icons/go";
import { GoHeart } from "react-icons/go";
import { MdOutlineComment } from "react-icons/md";
import { MdOutlineBookmarkBorder } from "react-icons/md";
import { GoBookmarkFill } from "react-icons/go";
import { IoSendSharp } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import axios from 'axios';
import { serverUrl } from '../App';
import { setPostData } from '../redux/postSlice';
import { setUserData } from '../redux/userSlice';
import FollowButton from './FollowButton';




const Post = ({post}) => {

  const {userData} = useSelector(state => state.user)
  const[showComment, setShowComment] = useState(false)
  const dispatch = useDispatch()
  const {postData} = useSelector(state => state.post)
  const[message, setMessage] = useState("")



  const handleLike = async() => {
    try {
      const result = await axios.get(`${serverUrl}/api/post/like/${post._id}`, {withCredentials: true})
      const updatedPost = result.data
      const updatedPosts = postData.map(p  => p._id == post._id ? updatedPost : p )
      dispatch(setPostData(updatedPosts))
    } catch (error) {
      console.log(error);
      
    }
  }

  const handleComment = async() => {
    try {
      const result = await axios.post(`${serverUrl}/api/post/comment/${post._id}`, {message}, {withCredentials: true})
      const updatedPost = result.data
      const updatedPosts = postData.map(p  => p._id == post._id ? updatedPost : p )
      dispatch(setPostData(updatedPosts))
      setMessage("")
    } catch (error) {
      console.log(error);
      
    }
  }

  const handleSaved = async() => {
    try {
      const result = await axios.get(`${serverUrl}/api/post/saved/${post._id}`, {withCredentials: true})
      dispatch(setUserData({ ...userData, user: result.data }))
    } catch (error) {
      console.log(error);
    }
  }


  return (
    <div className='w-[90%] min-h-[450px] flex flex-col gap-[10px] bg-white items-center shadow-2xl shadow-[#00000058] rounded-2xl pb-[20px]'>
      <div className='w-full h-[80px] flex justify-between items-center px-[10px]'>
        <div className='flex justify-center items-center md:gap-[20px] gap-[10px]'>
            <div className='w-[40px] h-[40px] md:w-[60px] md:h-[60px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
                <img src={post?.author?.profileImage || dp} alt="" className='w-full object-cover' />
            </div>
            <div className='w-[150px] font-semibold truncate'>{post?.author?.userName}</div>
        </div>

        {userData?.user?._id != post?.author?._id && (
          <FollowButton 
          tailwind={'px-[10px] minw-[60px] md:min-w-[100px] py-[5px] h-[30px] md:h-[40px] bg-[black] text-white rounded-2xl text-[14px] md:text-[16px] cursor-pointer'}
          targetUserId={post?.author?._id}
          />
        )}
        
    
      </div>

      <div className='w-[90%] flex items-center justify-center'>
        {post.mediaType == "image" && (
          <div className='w-[90%] flex items-center justify-center'>
          <img src={post.media} alt="" className='w-[80%] rounded-2xl object-cover' />
        </div>
        )}

        {post.mediaType == "video" && (
          <div className='w-[80%] flex flex-col items-center justify-center'>
          <VideoPlayer media={post.media} />
        </div>
        )}
      </div>

      <div className='w-full h-[60px] flex justify-between items-center px-[20px] mt-[10px]'>
        {/* Left  */}
        <div className='flex justify-center items-center gap-[10px] '>
          {/* Likes  */}
          <div className='flex justify-center items-center gap-[5px]'>  
            {!post?.likes?.includes(userData?.user?._id) && (
              <GoHeart className='w-[25px] cursor-pointer h-[25px]' onClick={handleLike} />
            )}
            {post?.likes?.includes(userData?.user?._id) && (
              <GoHeartFill className='w-[25px] cursor-pointer h-[25px] text-red-600' onClick={handleLike} />
            )}
            <span>{post?.likes?.length}</span>
          </div>
          {/* Comments  */}
          <div 
          className='flex justify-center items-center gap-[5px]'
          onClick={()=> setShowComment(prev => !prev)}
          >
            <MdOutlineComment className='w-[25px] cursor-pointer h-[25px]' />
            <span>{post?.comments?.length}</span>
          </div>
        </div>
        {/* Right  */}
        <div onClick={handleSaved}>
          {/* {!userData?.user?.saved?.includes(post?._id) && (
            <MdOutlineBookmarkBorder className='w-[25px] cursor-pointer h-[25px]' />
            )}
          {userData?.user?.saved?.includes(post?._id) && (
            <GoBookmarkFill className='w-[25px] cursor-pointer h-[25px]' />
          )} */}

          {!userData?.user?.saved?.some(s => s._id == post?._id) && (
            <MdOutlineBookmarkBorder className='w-[25px] cursor-pointer h-[25px]' />
            )}
          {userData?.user?.saved?.some(s => s._id == post?._id) && (
            <GoBookmarkFill className='w-[25px] cursor-pointer h-[25px]' />
          )}
        </div>
      
      </div>

      {/* Caption  */}
      {post?.caption && (
        <div className='w-full px-[20px] gap-[10px] flex justify-start items-center '>
          <h1 className='font-semibold'>{post?.author?.userName}</h1>
          <div>{post?.caption}</div>
        </div>
      )}

      {showComment && (
        <div className='w-full flex flex-col gap-[30px] pb-[20px]'>
          <div className='w-full h-[80px] flex items-center justify-between px-[20px] relative'>
            <div className='w-[30px] h-[30px] md:w-[45px] md:h-[45px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
              <img src={userData?.user?.profileImage || dp} alt="" className='w-full object-cover' />
            </div>
            <input type="text" 
            className='px-[10px] border-b-2 border-b-gray-500 w-[90%] outline-none h-[40px]' 
            placeholder='Write comment...'
            onChange={(e) => setMessage(e.target.value)}
            />
            <button 
            className='absolute right-[20px] cursor-pointer'
            onClick={handleComment}
            >
              <IoSendSharp className='w-[25px] h-[25px]' />
            </button>
          </div>

          <div className='w-full max-h-[300px] overflow-auto'>
            {post?.comments?.map((com, index) => (
              <div key={index} className='w-full px-[20px] py-[15px]  flex items-center gap-[20px] border-b-2 border-b-gray-200'>
                <div className='w-[25px] h-[25px] md:w-[35px] md:h-[35px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
                  <img src={com.author.profileImage || dp} alt="" className='w-full object-cover' />
                </div>
                <div>{com.message}</div>
              </div>
            ))}
          </div>

        </div>
      )}

      

    </div>
  )
}

export default Post
