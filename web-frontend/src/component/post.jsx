import { FaRegCommentDots, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { BiUpvote } from "react-icons/bi";
import { MdClose } from "react-icons/md";
import { useState } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "./post.css";
dayjs.extend(relativeTime);

const Media = ({ post }) => {
  const [saved, setSaved] = useState(false);
  const [active, setActive] = useState("");
  const [likes, setLikes] = useState(post.likes || 0);
  const [dislikes, setDislikes] = useState(post.dislikes || 0);
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [commentText, setCommentText] = useState("");

  const toggleText = () => setExpanded((v) => !v);

  const handleLike = () => {
    if (active === "like") {
      setLikes((v) => v - 1);
      setActive("");
    } else {
      if (active === "dislike") setDislikes((v) => v - 1);
      setLikes((v) => v + 1);
      setActive("like");
    }
  };

  const handleDislike = () => {
    if (active === "dislike") {
      setDislikes((v) => v - 1);
      setActive("");
    } else {
      if (active === "like") setLikes((v) => v - 1);
      setDislikes((v) => v + 1);
      setActive("dislike");
    }
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;

    setComments((prev) => [
      ...prev,
      {
        text: commentText,
        name: "Anonymous",
        createdAt: new Date().toISOString(),
      },
    ]);

    setCommentText("");
  };

  const handleSave = () => setSaved(true);
  const handleUnsave = () => setSaved(false);

  return (
    <>
      <article className="tweet">
        <img
          src={post?.profilePhoto || "/default-profile.jpg"}
          alt="avatar"
          className="tweet-avatar"
        />

        <div className="tweet-body">
          <div className="tweet-header">
            <strong>{post.name || "Unknown User"}</strong>
            <span className="tweet-meta">
              @{post.username || "anonymous"} ·{" "}
              {dayjs(post.createdAt).fromNow()}
            </span>
          </div>

          <p className={`tweet-text ${expanded ? "expanded" : ""}`}>
            {post.text}
          </p>

          {post.text?.length > 100 && (
            <span className="tweet-more" onClick={toggleText}>
              {expanded ? "Show less" : "Show more"}
            </span>
          )}

          {post.imageUrl && (
            <img src={post.imageUrl} alt="post" className="tweet-image" />
          )}

          <div className="tweet-actions">
            <span
              className="tweet-action"
              onClick={() => setShowComments(true)}
            >
              <FaRegCommentDots />
              {comments.length > 0 && <small>{comments.length}</small>}
            </span>

            <span
              className={`tweet-action ${
                active === "like" ? "active-like" : ""
              }`}
            >
              <BiUpvote />
              {likes > 0 && <small>{likes}</small>}
            </span>

            <span
              className={`tweet-action ${
                active === "dislike" ? "active-dislike" : ""
              }`}
            >
              <BiUpvote style={{ transform: "rotate(180deg)" }} />
            </span>

            <span
              className="tweet-action"
              style={{ marginLeft: "auto" }}
              onClick={saved ? handleUnsave : handleSave}
            >
              {saved ? <FaBookmark /> : <FaRegBookmark />}
            </span>
          </div>
        </div>
      </article>


      {showComments && (
        <>
          <div
            className="comments-overlay"
            onClick={() => setShowComments(false)}
          />

          <div className="comments-sheet">
            <div className="comments-header">
              <h5>Replies</h5>
              <MdClose
                size={24}
                className="close-btn"
                onClick={() => setShowComments(false)}
              />
            </div>

            <div className="comments-list">
              {comments.length === 0 && (
                <p className="muted">No replies yet.</p>
              )}

              {comments.map((c, i) => (
                <div key={i} className="comment">
                  <strong>{c.name}</strong>
                  <span> · {dayjs(c.createdAt).fromNow()}</span>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>

            <div className="comment-box">
              {" "}
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Post your reply"
              />
              <button onClick={handleAddComment}>Reply</button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Media;
