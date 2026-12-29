import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",

  initialState: {
    tasks: [],
  },

  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(
        task => task.id !== action.payload
      );
    },

    editTask: (state, action) => {
      const task = state.tasks.find(
        task => task.id === action.payload.id
      );

      if (task) {
        Object.assign(task, action.payload.updates);
      }
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find(
        task => task.id === action.payload
      );

      if (task) {
        task.status = !task.status;
      }
    },
  },
});

export const {
  addTask,
  deleteTask,
  editTask,
  toggleTask,
} = taskSlice.actions;

export default taskSlice.reducer;