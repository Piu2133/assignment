import { createSlice } from "@reduxjs/toolkit";

const studentsSlice = createSlice({
  name: "students",

  initialState: {
    students: [],
  },

  reducers: {
    addStudent: (state, action) => {
  state.students.push({
    ...action.payload,
    id: Date.now(),
  });
},

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },
  },
});

export const {
  addStudent,
  deleteStudent,
  updateStudent,
} = studentsSlice.actions;

export default studentsSlice.reducer;