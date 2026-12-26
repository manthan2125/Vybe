import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setSuggestedUsersData } from "../redux/userSlice";

const getSuggestedUsers = () => {
  const dispatch = useDispatch();
    const { userData } = useSelector(state => state.user)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/suggested`, {
          withCredentials: true,
        });
        dispatch(setSuggestedUsersData(result.data));
      } catch (error) {
        console.log(`Fetching User Error ${error}`);
      }
    };
    fetchUser();
  }, [userData]);
};

export default getSuggestedUsers;
