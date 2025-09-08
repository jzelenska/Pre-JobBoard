// src/pages/Profile.jsx
// Note: Updated in Phase 2 (user schema communication)

import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import PrimaryButton from "../components/common/buttons/PrimaryButton";
import SecondaryButton from "../components/common/buttons/SecondaryButton";
import TextInput from "../components/forms/inputs/TextInput";

const Profile = () => {
  const { user, updateUser } = useAuth(); // updateUser will come from AuthContext later
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser(formData);
      setIsEditing(false);
    } catch (error) {
      console.error("Profile update failed", error);
    }
  };

  if (!user) {
    return <p className="text-center mt-8">Loading profile...</p>;
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>

      {!isEditing ? (
        <div className="space-y-4">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
          <PrimaryButton onClick={() => setIsEditing(true)}>Edit Profile</PrimaryButton>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <TextInput
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />

          <div className="flex gap-4">
            <PrimaryButton type="submit">Save</PrimaryButton>
            <SecondaryButton onClick={() => setIsEditing(false)}>
              Cancel
            </SecondaryButton>
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;


// import React from "react";
// import { useAuthContext } from "../context/AuthContext";
// export default function Profile(){
// const { user } = useAuthContext();
// return (
// <div className="card">
// <h3>Profile</h3>
// <pre className="muted">{JSON.stringify(user, null, 2)}</pre>
// </div>
// );
// }