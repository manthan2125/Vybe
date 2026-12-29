import { createSlice } from '@reduxjs/toolkit'

const postSlice = createSlice({
  name: 'post',
  initialState:{
    postData : [],
  },
  reducers: {
    setPostData : (state, action) => {
        state.postData = action.payload
    },
    
  }
})

// Action creators are generated for each case reducer function
export const { setPostData } = postSlice.actions
export default postSlice.reducer