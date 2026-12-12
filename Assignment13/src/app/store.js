import { configureStore } from "@reduxjs/toolkit";

import studentsReducer from "./features/students/studentsSlice";
import attendanceReducer from "./features/students/attendance/attendanceSlice";

const STORAGE_KEY = "studentAttendanceState";

const loadState = () => {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    return savedState ? JSON.parse(savedState) : undefined;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(store.getState())
    );
  } catch (error) {
    console.error("Could not save application state:", error);
  }
});