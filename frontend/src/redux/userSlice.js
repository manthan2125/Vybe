import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',
  initialState:{
    userData : null,
    suggestedUsers : null,
    profileData: null,
    following: []
  },
  reducers: {
    setUserData : (state, action) => {
        state.userData = action.payload
    },
    setSuggestedUsersData : (state, action) => {
        state.suggestedUsers = action.payload
    },
    setProfileData : (state, action) => {
        state.profileData = action.payload
    },
    setFollowing : (state, action) => {
        state.profileData = action.payload
    },
    toggleFollow : (state, action) => {
      const targetUserId = action.payload
      if(state.following.includes(targetUserId)){
        state.following = state.following.filter(id => id != targetUserId)
      }else{
        state.following.push(targetUserId)
      }
    },
  }
})

// Action creators are generated for each case reducer function
export const { setUserData, setSuggestedUsersData, setProfileData, setFollowing, toggleFollow } = userSlice.actions
export default userSlice.reducer