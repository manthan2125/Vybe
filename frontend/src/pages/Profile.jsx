  import axios from "axios";
  import React from "react";
  import { serverUrl } from "../App";
  import { useNavigate, useParams } from "react-router-dom";
  import { useDispatch, useSelector } from "react-redux";
  import { setProfileData, setUserData } from "../redux/userSlice";
  import { useEffect } from "react";
  import { MdOutlineKeyboardBackspace } from "react-icons/md";
  import dp from "../assets/dp.png";
  import Nav from "../components/Nav";
import FollowButton from "../components/FollowButton";
 import Post from "../components/Post";
 import { useState } from "react";
 
  const Profile = () => {

    const navigate = useNavigate()
    const { userName } = useParams();
    const dispatch = useDispatch();
    const { profileData, userData } = useSelector((state) => state.user);
    const { postData } = useSelector((state) => state.post);
    const[postType, setPostType] = useState("posts")

    const handleProfile = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/user/getProfile/${userName}`,
          { withCredentials: true },
        );

        dispatch(setProfileData(result.data));
      } catch (error) {
        console.log(error);
      }
    };

    const handleLogOut = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/auth/signout`, {
          withCredentials: true,
        });
        dispatch(setUserData(null));
      } catch (error) {
        console.log(error);
      }
    };

    useEffect(() => {
      handleProfile();
    }, [userName, dispatch]);

    return (
      <div className="w-full min-h-screen bg-black">
        {/* navigation */}
        <div className="w-full h-[80px] flex justify-between items-center px-[30px] text-white">
          <div onClick={() => navigate("/")}>
            {" "}
            <MdOutlineKeyboardBackspace className="text-white cursor-pointer w-[25px]  h-[25px] " />{" "}
          </div>
          <div className="font-semibold text-[20px]">{profileData?.userName}</div>
          <div
            className="font-semibold cursor-pointer text-[20px] text-blue-500"
            onClick={handleLogOut}
          >
            Log out 
          </div>
        </div>

        {/* Profile img and username */}
        <div className="w-full h-[150px] flex items-start  gap-[20px] lg:gap-[50px] pt-[20px] px-[10px] justify-center">
          <div className="w-[80px] h-[80px] md:w-[140px] md:h-[140px] border-2 border-black rounded-full cursor-pointer overflow-hidden">
            <img
              src={profileData?.profileImage || dp}
              alt=""
              className="w-full object-cover"
            />
          </div>
          <div>
            <div className="font-semibold text-[22px] text-white">
              {profileData?.name}
            </div>
            <div className="text-[17px] text-[#ffffffe8]">
              {profileData?.profession || "New User"}
            </div>
            <div className="text-[17px] text-[#ffffffe8]">{profileData?.bio}</div>
          </div>
        </div>
  
        {/* Posts Followers and Following */}
        <div className="w-full h-[100px] flex items-center justify-center gap-[40px] md:gap-[60px] px-[20%] pt-[30px] text-white">
          {/* Posts */}
          <div>
            <div className="text-white text-[22px] md:text-[30px] font-semibold"> {profileData?.posts?.length} </div>
            <div className="text-[18px] md:text-[22px] text-[#ffffffc7]"> Posts </div>
          </div>
          {/* Followers */}
          <div>
            <div className="flex items-center justify-center gap-[20px]">
              <div className="flex relative">
                { profileData?.followers?.slice(0,3).map((user, index) => (
                    <div key={index} 
                    // className={`w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden ${index > 0 ? `absolute left-[${index * 10}px]` : ""}`}
                    className={`w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden ${index > 0 ? "-ml-[15px]" : ""}`}
                    >
                      <img
                        src={user?.profileImage || dp}
                        alt=""
                        className="w-full object-cover"
                      />
                    </div>
                )) }
              </div>
              <div className="text-white text-[22px] md:text-[30px] font-semibold"> {profileData?.followers?.length} </div>
            </div>
            <div className="text-[18px] md:text-[22px] text-[#ffffffc7]"> Followers </div>
          </div>
          {/* Following */}
          <div>
            <div className="flex items-center justify-center gap-[20px]">
              <div className="flex relative">
                { profileData?.following?.slice(0,3).map((user, index) => (
                    <div key={index} 
                    // className={`w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden left ${index > 0 ? `absolute left-[${index * 10}px]` : ""}`}
                    className={`w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden ${index > 0 ? "-ml-[15px]" : ""}`}
                    >
                      <img
                        src={user?.profileImage || dp}
                        alt=""
                        className="w-full object-cover"
                      />
                    </div>
                )) }
              </div>
              <div className="text-white text-[22px] md:text-[30px] font-semibold"> {profileData?.following?.length} </div>
            </div>
            <div className="text-[18px] md:text-[22px] text-[#ffffffc7]"> Following </div>
          </div>
        </div>
              
        {/* buttons */}
        <div className='w-full h-[80px] flex justify-center items-center gap-[20px] mt-[10px]'>
          {profileData?._id == userData?.user?._id && (
            <button 
            className="px-4 py-2 bg-white text-black rounded-lg cursor-pointer"
            onClick={() => navigate("/editprofile")}
            >Edit Profile</button>
          )}

          {profileData?._id != userData?.user?._id && (
            <>
              <FollowButton 
              tailwind={"px-8 py-2 bg-white text-black rounded-lg cursor-pointer "} 
              targetUserId={profileData?._id}
              onFollowChange={handleProfile}
              />
              <button className="px-8 py-2 bg-white text-black rounded-lg cursor-pointer">Message</button>
            </>
          )}
        </div>
        

        <div className='w-full min-h-[100vh]  flex justify-center'>
          <div className='w-full max-w-[900px] flex flex-col items-center rounded-t-[30px] bg-white relative gap-[20px] pt-[30px] pb-[100px]'>
          
          {profileData?._id === userData?.user?._id && 
            <div className="w-[90%] max-w-[500px] h-[70px] bg-[white] rounded-full flex justify-center items-center gap-[10px]">
                <div
                  className={`${postType == "posts" ? "bg-black text-white shadow-2xl shadow-black" : ""}  w-[30%] h-[70%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
                  onClick={() => setPostType("posts")}>
                  Posts
                </div>

                <div
                  className={`${postType == "saved" ? "bg-black text-white shadow-2xl shadow-black" : ""}  w-[30%] h-[70%] flex justify-center items-center text-[19px] font-semibold hover:bg-black rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
                  onClick={() => setPostType("saved")}>
                  Saved
                </div>
              </div>
            }


            

            <Nav />

            {profileData?._id === userData?.user?._id && 
            <>
              {postType == "posts" && (
                postData.map((post, index) => (
                post.author?._id == profileData?._id && <Post post={post} />
              )))}

              {/* {postType == "saved" && (
              userData?.user?.saved.map((post, index) => (
              userData?.user?.saved.includes(post._id || post)  && <Post post={post}  key={index}/>
            )))} */}

              {postType === "saved" &&
              postData.filter((post) =>
                userData?.user?.saved?.some((s) => (s?._id || s) === post._id)).map((post) => <Post post={post} key={post._id} />
              )}
            </>            
            }

            {profileData?._id !== userData?.user?._id && 
              
                  postData.map((post, index) => (
                  post.author?._id == profileData?._id && <Post post={post} />
            ))}

            

            

            

          </div>
        </div>

      </div>
    );
  };

  export default Profile;
