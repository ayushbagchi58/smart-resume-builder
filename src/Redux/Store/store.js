
import { combineSlices, configureStore } from "@reduxjs/toolkit";
import authSlice from "../../Redux/Slice/authSlice";
import templateSlice from "../../Redux/Slice/templateSlice";
import adminAuthSlice from "../../Redux/Slice/adminAuthSlice";
import profileSlice from "../../Redux/Slice/profileSlice"
import usersSlice from "../../Redux/Slice/usersSlice"
import addTemplatesSlice from "../../Redux/Slice/addTemplatesSlice"
import resumeSlice from "../../Redux/Slice/resumeSlice"
import personalDetailsSlice from "../../Redux/Slice/personlDetailsSlice"

const rootReducer=combineSlices({
    auth:authSlice,
    template: templateSlice,
    adminAuth:adminAuthSlice,
    profile:profileSlice,
    user:usersSlice,
    add:addTemplatesSlice,
    resume: resumeSlice,  
    personalDetail: personalDetailsSlice,
})

const store=configureStore({
    reducer:rootReducer
})

export default store
