import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useFirebase } from "../context/postlist";
import Loader from "./loader";

const Signup = () => {
  const navigate = useNavigate();
  const firebase = useFirebase();
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const [errors, setErrors] = useState("");

  useEffect(() => {
    if (!firebase.loading && firebase.isLoggedIn) {
      navigate("/");
    }
  }, [firebase.loading, firebase.isLoggedIn, navigate]);

  if (firebase.loading) {
    return <Loader/>; 
  }

  const handleSignup = async (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;
    const confirmpassword = confirmPasswordRef.current.value;

    if (!name || !email || !username || !password || !confirmpassword) {
      setErrors("All fields are required");
      return;
    }
    if (password != confirmpassword) {
      setErrors("Passwords do not match");
      return;
    }
    try {
      setErrors("");
      await firebase.createUserWithEmail(email, password, name, username);
    } catch (err) {
      setErrors(err.message);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await firebase.googleLogin();
    } catch (error) {
      setErrors(error.message || "Google signup failed");
    }
  };

  return (
    <>
      <Helmet>
        <title>Create Your Account</title>
      </Helmet>
      <div className="container ">
        <div className="row justify-content-center">
          <div
            className="col-md-10 col-lg-8 col-xl-6"
            style={{ maxWidth: "650px", width: "100%" }}
          >
            <div
              className="  shadow-sm onmobile"
              style={{
                borderRadius: "20px",
                padding: "2rem 1.7rem",
                margin: "80px auto",
                border: "1px solid #686767ff",
              }}
            >
              <h2
                className="text-center mb-4 fw-bold"
                style={{
                  fontSize: "1.7rem",
                  fontWeight: "600",
                  userSelect: "none",
                }}
              >
                Create Your Account
              </h2>

              {errors && <div className="alert alert-danger">{errors}</div>}

              <form onSubmit={handleSignup}>
                <div className="mb-3 ">
                  <input
                    type="text"
                    name="name"
                    ref={nameRef}
                    placeholder="Name"
                    style={{
                      padding: "10px",
                      fontSize: "0.9rem",
                      width: "100%",
                      borderRadius: "6px",
                      border: "0.5px solid #686767ff",
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    name="username"
                    ref={usernameRef}
                    placeholder="Username"
                    style={{
                      padding: "10px",
                      fontSize: "0.9rem",
                      width: "100%",
                      borderRadius: "6px",
                      border: "0.5px solid #686767ff",
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    ref={emailRef}
                    placeholder="Email"
                    style={{
                      padding: "10px",
                      fontSize: "0.9rem",
                      width: "100%",
                      borderRadius: "6px",
                      border: "0.5px solid #686767ff",
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="password"
                    ref={passwordRef}
                    placeholder="Password"
                    style={{
                      padding: "10px",
                      fontSize: "0.9rem",
                      width: "100%",
                      borderRadius: "6px",
                      border: "0.5px solid #686767ff",
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="confirmPassword"
                    ref={confirmPasswordRef}
                    placeholder="Confirm Password"
                    style={{
                      padding: "10px",
                      fontSize: "0.9rem",
                      width: "100%",
                      borderRadius: "6px",
                      border: "0.5px solid #686767ff",
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-success w-100 mb-2"
                  style={{
                    padding: "10px",
                    fontSize: "0.95rem",
                    fontWeight: "500",
                    userSelect: "none",
                  }}
                >
                  Sign Up
                </button>
              </form>

              <div className="text-center  mb-2">or</div>

              <button
                type="button"
                onClick={handleGoogleSignup}
                className="  w-100 d-flex align-items-center justify-content-center gap-2"
                style={{
                  padding: "10px",
                  fontSize: "0.95rem",
                  background: "#ffff",
                  border: "none",
                  borderRadius: "8px",
                  color: "rgba(62, 58, 58, 1)",
                  fontWeight: "600",
                  userSelect: "none",
                }}
              >
                <img
                  src="/google.png"
                  alt="Google"
                  style={{ width: "2rem", height: "2rem" }}
                />
                Sign up with Google
              </button>

              <p
                className="mt-4 text-center"
                style={{ fontSize: "0.9rem", userSelect: "none" }}
              >
                Already have an account?{" "}
                <Link to="/login" className="text-primary text-decoration-none">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
