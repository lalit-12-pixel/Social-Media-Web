import { createContext, useContext, useState } from "react";
import { useEffect } from "react";
const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [serrors, setSErrors] = useState(null);
  const [lerrors, setLErrors] = useState(null);
  const getPosts = async () => {
    console.log("Fetching posts...");
  };
  const getUser = async () => {
    try {
      const response = await fetch("http://localhost:3002/users/checksession", {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
        return data.user;
      } else {
        setUser(null);
        return null;
      }
    } catch (err) {
      console.error(err);
      setUser(null);
      return null;
    }
  };

  const Signup = async (Userdata) => {
    const response = await fetch("http://localhost:3002/users/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(Userdata),
    });
    const data = await response.json();
    if (data.success) {
      setLErrors(null);
      setUser(data.user);
    } else {
      setLErrors(data.message);
      setUser(null);
    }
    setSErrors(data.message);
    return data;
  };

  const Login = async (email, password) => {
    const response = await fetch("http://localhost:3002/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        Email: email,
        Password: password,
      }),
    });

    const data = await response.json();
    if (data.success) {
      setLErrors(null);
      setUser(data.user);
    } else {
      setLErrors(data.message);
      setUser(null);
    }
    return data;
  };

  const addPost = async (post, file) => {
    const formData = new FormData();

    formData.append("Description", post.Description);
    formData.append("ImgUrl", file);
  };

  const updateProfile = async (updatedData, avatar) => {
    const formData = new FormData();

    formData.append("Name", updatedData.name);
    formData.append("UserName", updatedData.username);
    formData.append("About", updatedData.bio);
    formData.append("Location", updatedData.location);
    formData.append("DOB", updatedData.DOB);

    if (avatar) {
      formData.append("ProfileImage", avatar);
    }
    try{
      const response = await fetch("http://localhost:3002/users/updateuser", {
        method: "PUT",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setUser(data.user);
      } else {
        console.error("Failed to update profile:", data.message);
      }
    }catch(err){
      console.error("Error updating profile:", err);
    }
  };

  const Logout = async () => {
    console.log("Logging out...");
    const response = await fetch("http://localhost:3002/users/logout", {
      method: "POST",
      credentials: "include",
    });

    const data = await response.json();
    if (data.success) {
      setUser(null);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <PostContext.Provider
      value={{
        user,
        posts,
        loading,
        getPosts,
        addPost,
        getUser,
        updateProfile,
        setLoading,
        Signup,
        Login,
        serrors,
        setSErrors,
        lerrors,
        setLErrors,
        Logout,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const useData = () => useContext(PostContext);
