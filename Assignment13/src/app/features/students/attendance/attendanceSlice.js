import { createSlice } from "@reduxjs/toolkit";

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: [],
  },

  reducers: {
    markAttendance: (state, action) => {
      const record = action.payload;

      const existing = state.records.find(
        (item) =>
          item.studentId === record.studentId &&
          item.date === record.date &&
          item.subject === record.subject
      );

      if (existing) {
        existing.status = record.status;
      } else {
        state.records.push(record);
      }
    },
  },
});

export const { markAttendance } = attendanceSlice.actions;

export default attendanceSlice.reducer;