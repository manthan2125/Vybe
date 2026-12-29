import { createSlice } from '@reduxjs/toolkit'

const storySlice = createSlice({
  name: 'story',
  initialState:{
    storyData : [],
  },
  reducers: {
    setStoryData : (state, action) => {
        state.storyData = action.payload
    },
    
  }
})

// Action creators are generated for each case reducer function
export const { setStoryData } = storySlice.actions
export default storySlice.reducer