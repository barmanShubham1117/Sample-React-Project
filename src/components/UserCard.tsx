import React from 'react'

interface UserCardProps {
  id: number;
  name: string;
  email: string;
  username: string;
  phone: string;
  website: string;
}

const UserCard = ({ id, name, email, username, phone, website }: UserCardProps) => {

    // Designing layout to display User info (ID, Name, Email, Username, Phone, Website) in a card format.
  return (
    <div className="bg-white shadow-md rounded-lg p-6 max-w-sm mx-auto mt-6">
        <h2>User Information</h2>
        <p><strong>ID:</strong> {id}</p>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Username:</strong> {username}</p>
        <p><strong>Phone:</strong> {phone}</p>
        <p><strong>Website:</strong> {website}</p>
    </div>
  )
}

export default UserCard