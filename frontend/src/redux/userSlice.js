import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',
  initialState:{
    userData : null,
    suggestedUsers : null,
    profileData: null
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
    }
  }
})

// Action creators are generated for each case reducer function
export const { setUserData, setSuggestedUsersData, setProfileData } = userSlice.actions
export default userSlice.reducer