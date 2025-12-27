import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserList from "./features/users/UserList";
import UserDetail from "./features/users/UserDetail";
import"./App.css"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
