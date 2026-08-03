import "bootstrap/dist/css/bootstrap.min.css";
import { useContext, useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Post from "./post.jsx";
import Loader from "./loader.jsx";
import SmallLoader from "./smallloader.jsx";
import Data from "../data/posts.js";

const Posts = () => {
  // const [data, Setdata] = useState([]);

  const data=Data;

  return (
    <>
      <Helmet>
        <title>Posts</title>
      </Helmet>

      <div
        style={{
          maxWidth: "720px",
          width: "100%",
          margin: " 0.8rem auto",
          alignItems: "center",
          userSelect: "none",
        }}
      >
        <p style={{ margin: "0" }}>
          Showing: <strong style={{ marginLeft: "0.5rem" }}>Daily</strong> Posts
        </p>
      </div>

      {data && data.length > 0 ? (
        <div
          className="d-flex flex-wrap justify-content-center"
          style={{ gap: "1rem" }}
        >
          {data.map((post) => (
            <Post key={post.id} post={post}  />
          ))}
        </div>
      ) : (
        <div
          className="alert alert-warning"
          role="alert"
          style={{
            margin: "1rem auto",
            display: "flex",
            alignItems: "center",
            justifyContentL: "center",
            maxWidth: "700px",
            width: "100%",
          }}
        >
          No posts available.
        </div>
      )}
    </>
  );
};

export default Posts;
