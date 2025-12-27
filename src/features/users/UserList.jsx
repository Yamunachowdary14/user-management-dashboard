import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../../api/usersApi";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import SearchBar from "../../components/SearchBar";
import Pagination from "../../components/Pagination";
import "../../App.css";

const UserList = () => {
  const { searchTerm, currentPage, usersPerPage } = useSelector(
    (state) => state.users
  );

  const { data: users, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isLoading) return <h2>Loading users...</h2>;
  if (isError) return <h2>Error fetching users</h2>;

  //  Filter users
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  return (
    <div className="container">
      <h1>User Management Dashboard</h1>

      <SearchBar />

      <ul className="user-list">
        {currentUsers.map((user) => (
          <li key={user.id} className="user-card">
            <Link to={`/users/${user.id}`} className="user-name">
              {user.name}
            </Link>
            <div>{user.email}</div>
          </li>
        ))}
      </ul>

      {currentUsers.length === 0 && <p>No users found.</p>}

      <Pagination totalUsers={filteredUsers.length} />
    </div>
  );
};

export default UserList;
