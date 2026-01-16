import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState(null); // start with null

  useEffect(() => {
    const result = localStorage.getItem("user");
    if (result) {
      setUser(JSON.parse(result));
    }
  }, []);

  return (
    <div className="profile-box">
      <h2 className="heading-style">User Profile</h2>
      {user ? (
        <>
          <p className="text-style">Name: {user.name}</p>
          <p className="text-style">Email: {user.email}</p>
        </>
      ) : (
        <p className="text-style">No user data found</p>
      )}
    </div>
  );
}

export default Profile;
