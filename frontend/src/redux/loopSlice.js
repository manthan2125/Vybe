import { createSlice } from '@reduxjs/toolkit'

const loopSlice = createSlice({
  name: 'loop',
  initialState:{
    loopData : [],
  },
  reducers: {
    setLoopData : (state, action) => {
        state.loopData = action.payload
    },
    
  }
})

// Action creators are generated for each case reducer function
export const { setLoopData } = loopSlice.actions
export default loopSlice.reducer