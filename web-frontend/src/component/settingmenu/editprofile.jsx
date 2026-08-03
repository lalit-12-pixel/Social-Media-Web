import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../loader";
import { Helmet } from "react-helmet";
import dayjs from "dayjs";
import { FaCamera } from "react-icons/fa";
import SmallLoader from "../smallloader";
import { useData } from "../../context/StorageContext";
let hasProfileLoadedOnce = false;

const Editprofile = () => {
  const { updateProfile, user } = useData();
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [loading, setLoading] = useState(!hasProfileLoadedOnce);
  const [dob, setDob] = useState(user?.DOB || "");
  const [avatarPreview, setAvatarPreview] = useState(
    user?.ProfileImage || "/default-profile.jpg",
  );
  const [avatar, setAvatar] = useState(null);

  const avatarInputRef = useRef();
  const nameRef = useRef();
  const bioRef = useRef();
  const locationRef = useRef();
  const usernameRef = useRef();

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      hasProfileLoadedOnce = true;
      setLoading(false);
    }
  }, [user, navigate]);


  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    const updatedData = {
      name: nameRef.current.value,
      bio: bioRef.current.value,
      location: locationRef.current.value,
      DOB: dob,
      username: usernameRef.current.value,
    };
    await updateProfile(updatedData, avatar);
    navigate("/");
  };

  return (
    <>
      <Helmet>
        <title>Edit Profile</title>
      </Helmet>

      <div
        className="container-fluid"
        style={{ paddingLeft: "0", paddingRight: "0", width: "100%" }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
            }}
          >
            <h4
              style={{
                marginBottom: "10px",
                marginLeft: "5px",
                fontWeight: "600",
              }}
            >
              Edit Profile
            </h4>

            <div style={{ maxWidth: "100%" }}>
              <div className="text-center mb-3 position-relative">
                <div
                  style={{
                    position: "relative",
                    width: "100px",
                    height: "100px",
                    margin: "5px auto",
                    cursor: "pointer",
                  }}
                  onClick={() => avatarInputRef.current.click()}
                  onMouseEnter={() => setOverlayVisible(true)}
                  onMouseLeave={() => setOverlayVisible(false)}
                >
                  <img
                    src={avatarPreview || "/default-profile.jpg"}
                    alt="Avatar"
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "1px solid rgb(52, 48, 48)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "rgba(0,0,0,0.25)",
                      color: "#fff",
                      display: overlayVisible ? "flex" : "none",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <FaCamera size={22} />
                  </div>
                </div>

                <input
                  type="file"
                  accept="image/*"
                  ref={avatarInputRef}
                  style={{ display: "none" }}
                  onChange={handleAvatarChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  ref={nameRef}
                  defaultValue={user?.Name || ""}
                  style={{
                    padding: "10px",
                    width: "100%",
                    border: "1px solid rgb(52, 48, 48)",
                    borderRadius: "8px",
                  }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  defaultValue={user?.UserName || ""}
                  ref={usernameRef}
                  style={{
                    padding: "10px",
                    width: "100%",
                    border: "1px solid rgb(52, 48, 48)",
                    borderRadius: "8px",
                  }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Bio</label>
                <textarea
                  ref={bioRef}
                  defaultValue={user?.About || ""}
                  rows="2"
                  style={{
                    padding: "10px",
                    width: "100%",
                    border: "1px solid rgb(52, 48, 48)",
                    borderRadius: "8px",
                  }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  defaultValue={user?.Location || ""}
                  ref={locationRef}
                  style={{
                    padding: "10px",
                    width: "100%",
                    border: "1px solid rgb(52, 48, 48)",
                    borderRadius: "8px",
                  }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  className="custom-date-input"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  style={{
                    padding: "10px",
                    width: "100%",
                    border: "1px solid rgb(48, 48, 48)",
                    borderRadius: "8px",
                  }}
                />
              </div>

              <div className="text-center">
                <button className="btn btn-primary px-4" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Editprofile;
