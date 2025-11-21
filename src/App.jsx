import React, { useEffect, useState } from "react";
import usersData from "./data";
import UserCard from "./components/UserCard";
import "./components/UserCard.css"; 

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(usersData);
  }, []);

  return (
    <div className="app-container">
      <h1 className="title">Users List</h1>

      <div className="grid-container">
        {users.map((u) => (
          <UserCard
            key={u.id}
            name={u.name}
            age={u.age}
            city={u.city}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
