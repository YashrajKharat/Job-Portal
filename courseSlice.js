import { createSlice } from "@reduxjs/toolkit";

const courseSlice = createSlice({
    name: "course",
    initialState: {
        allCourses: [],
    },
    reducers: {
        setAllCourses: (state, action) => {
            state.allCourses = action.payload;
        },
        addCourse: (state, action) => {
            state.allCourses.push(action.payload);
        },
    }
});

export const { setAllCourses, addCourse } = courseSlice.actions;
export default courseSlice.reducer;
