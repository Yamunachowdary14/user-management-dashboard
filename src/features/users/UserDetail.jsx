import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchUserById } from "../../api/usersApi";

const UserDetail = () => {
  const { id } = useParams();

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(id),
  });

  if (isLoading) return <h2>Loading user details...</h2>;
  if (isError) return <h2>Error loading user</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company.name}</p>

      <br />
      <Link to="/">Back to User List</Link>
    </div>
  );
};

export default UserDetail;
