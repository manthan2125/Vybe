import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { setPostData } from "../redux/postSlice";

const getAllPost = () => {
  const dispatch = useDispatch();
  const {userData} = useSelector(state => state.user)


  useEffect(() => {
    const fetchPost = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/post/getall`, {
          withCredentials: true,
        });
        dispatch(setPostData(result.data));
      } catch (error) {
        console.log(`Fetching User Error ${error}`);
      }
    };
    fetchPost();
  }, [dispatch, userData]);
};

export default getAllPost;
