import React, { useState } from "react";
import UserCard from "./UserCard";

const UserData = () => {
  // Fetch User data from an API and displaying it using list component.
  const [userData, setUserData] = useState([]);

  const fetchUserData = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  return (
    <div>
      <button onClick={fetchUserData}>FETCH DATA</button>
      {userData.map((user: any) => (
        <UserCard key={user.id} {...user} />
      ))}
    </div>
  );
};

export default UserData;
