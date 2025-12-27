import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchTerm: "",
  currentPage: 1,
  usersPerPage: 5,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },
});

export const { setSearchTerm, setCurrentPage } = usersSlice.actions;
export default usersSlice.reducer;
