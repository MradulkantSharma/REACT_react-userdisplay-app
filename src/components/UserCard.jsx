import React from "react";
import "./UserCard.css";

function UserCard({ name, age, city }) {
  return (
    <div className="user-card">
      <h3 className="user-name">{name}</h3>
      <p className="user-detail">Age: {age}</p>
      <p className="user-detail">City: {city}</p>
    </div>
  );
}

export default UserCard;
