import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage } from "../features/users/usersSlice";

const Pagination = ({ totalUsers }) => {
  const dispatch = useDispatch();
  const { currentPage, usersPerPage } = useSelector(
    (state) => state.users
  );

  const totalPages = Math.ceil(totalUsers / usersPerPage);

  return (
    <div className="pagination">
      <button
        onClick={() => dispatch(setCurrentPage(currentPage - 1))}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => dispatch(setCurrentPage(currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
