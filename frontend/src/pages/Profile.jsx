import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/profile.css";

function Profile() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    profilePic: "",
  });

  const [editMode, setEditMode] = useState(false);

  const [profilePic, setProfilePic] = useState(null);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {

    const savedData = JSON.parse(localStorage.getItem("user"));

    if (savedData) {
      setUser({
        name: savedData.user?.name || "",
        email: savedData.user?.email || "",
        profilePic: savedData.user?.profilePic || "",
      });
    }

  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.put(
        "/auth/profile",
        {
          name: user.name,
          email: user.email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          token,
          user: response.data.user,
        })
      );

      setUser(response.data.user);

      alert("Profile Updated Successfully!");

      setEditMode(false);
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  const handleProfilePicture = async () => {
    if (!profilePic) {
      alert("Please select an image");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("profilePic", profilePic);

      const response = await api.put(
        "/auth/profile-picture",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const updatedUser = {
        ...user,
        profilePic: response.data.profilePic,
      };

      setUser(updatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify({
          token,
          user: updatedUser,
        })
      );

      setProfilePic(null);

      alert("Profile Picture Updated Successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Upload Failed");
    }
  };

  const handleRemovePicture = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.delete("/auth/profile-picture", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const updatedUser = {
        ...user,
        profilePic: "",
      };

      setUser(updatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify({
          token,
          user: updatedUser,
        })
      );

      alert("Profile Picture Removed Successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to Remove Picture");
    }
  };

  const handleChangePassword = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.put(
        "/auth/change-password",
        passwordData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to Change Password"
      );
    }
  };

 return (
  <>
    <Sidebar />

    <div className="dashboard-container">

      <h2 className="text-center mb-4">👤 My Profile</h2>

      <div
        className="card shadow-lg border-0 rounded-4 profile-card"
        style={{
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >

        <div className="card-body p-5">

          <div className="text-center">

            <img
              src={
                user.profilePic
                  ? `http://localhost:5000${user.profilePic}`
                  : "https://ui-avatars.com/api/?name=User&background=2563eb&color=fff"
              }
              alt="Profile"
              className="profile-img"
            />

            <h3 className="profile-title mt-3">
              {user.name}
            </h3>

            <p className="profile-subtitle">
              {user.email}
            </p>

          </div>

          <hr className="my-4" />

          {!editMode ? (
            <>

              <div className="profile-info">

                <div className="info-row">
                  <strong>👤 Name</strong>
                  <span>{user.name}</span>
                </div>

                <div className="info-row">
                  <strong>📧 Email</strong>
                  <span>{user.email}</span>
                </div>

                <div className="info-row">
                  <strong>🟢 Status</strong>

                  <span className="badge bg-success">
                    Active
                  </span>
                </div>

              </div>

              <input
                type="file"
                className="form-control mt-4"
                accept="image/*"
                onChange={(e) =>
                  setProfilePic(e.target.files[0])
                }
              />

              <button
                className="btn btn-success w-100 mt-3"
                onClick={handleProfilePicture}
              >
                Upload Picture
              </button>

              {user.profilePic && (
                <button
                  className="btn btn-danger w-100 mt-2"
                  onClick={handleRemovePicture}
                >
                  Remove Picture
                </button>
              )}

              <button
                className="btn btn-primary w-100 mt-3"
                onClick={() => setEditMode(true)}
              >
                ✏️ Edit Profile
              </button>

            </>
          ) : (
            <>

              <label>Name</label>

              <input
                type="text"
                className="form-control mb-3"
                value={user.name}
                onChange={(e) =>
                  setUser({
                    ...user,
                    name: e.target.value,
                  })
                }
              />

              <label>Email</label>

              <input
                type="email"
                className="form-control mb-3"
                value={user.email}
                onChange={(e) =>
                  setUser({
                    ...user,
                    email: e.target.value,
                  })
                }
              />

              <button
                className="btn btn-success w-100"
                onClick={handleSave}
              >
                Save Changes
              </button>

              <button
                className="btn btn-secondary w-100 mt-2"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>

            </>
          )}

        </div>

      </div>

      {/* Change Password Card */}

      <div
        className="card shadow-lg border-0 rounded-4 password-card mt-4"
        style={{
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >

        <div className="card-body p-5">

          <h4 className="text-center mb-4">
            🔒 Change Password
          </h4>

          <label>Current Password</label>

          <input
            type="password"
            className="form-control mb-3"
            value={passwordData.currentPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                currentPassword: e.target.value,
              })
            }
          />

          <label>New Password</label>

          <input
            type="password"
            className="form-control mb-3"
            value={passwordData.newPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                newPassword: e.target.value,
              })
            }
          />

          <label>Confirm Password</label>

          <input
            type="password"
            className="form-control mb-4"
            value={passwordData.confirmPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                confirmPassword: e.target.value,
              })
            }
          />

          <button
            className="btn btn-dark w-100"
            onClick={handleChangePassword}
          >
            Change Password
          </button>

        </div>

      </div>

    </div>

  </>
);

}

export default Profile;