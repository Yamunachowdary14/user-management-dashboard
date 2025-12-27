import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/users/usersSlice";

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.users.searchTerm);

  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      value={searchTerm}
      onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      className="search-input"
    />
  );
};

export default SearchBar;
