import { FaRegCommentDots, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { BiUpvote } from "react-icons/bi";
import { MdClose } from "react-icons/md";
import { useState } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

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

  /* =======================
     VOTING
  ======================= */

  const handleBoost = () => {
    if (active === "like") {
      setLikes((v) => v - 1);
      setActive("");
    } else {
      if (active === "dislike") setDislikes((v) => v - 1);
      setLikes((v) => v + 1);
      setActive("like");
    }
    // TODO: backend update
  };

  const handleDown = () => {
    if (active === "dislike") {
      setDislikes((v) => v - 1);
      setActive("");
    } else {
      if (active === "like") setLikes((v) => v - 1);
      setDislikes((v) => v + 1);
      setActive("dislike");
    }
    // TODO: backend update
  };

  /* =======================
     COMMENTS
  ======================= */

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
    // TODO: backend update
  };

  /* =======================
     SAVE
  ======================= */

  const handleSave = () => setSaved(true);
  const handleUnsave = () => setSaved(false);

  return (
    <>
      {/* ================= POST ================= */}
      <article className="tweet">
        {/* AVATAR */}
        <img
          src={post?.profilePhoto || "/webicon3.png"}
          alt="avatar"
          className="tweet-avatar"
        />

        {/* CONTENT */}
        <div className="tweet-body">
          {/* HEADER */}
          <div className="tweet-header">
            <strong>{post.name || "Unknown User"}</strong>
            <span className="tweet-meta">
              @{post.username || "anonymous"} ·{" "}
              {dayjs(post.createdAt).fromNow()}
            </span>
          </div>

          {/* TEXT */}
          <p className={`tweet-text ${expanded ? "expanded" : ""}`}>
            {post.text}
          </p>

          {post.text?.length > 100 && (
            <span className="tweet-more" onClick={toggleText}>
              {expanded ? "Show less" : "Show more"}
            </span>
          )}

          {/* IMAGE */}
          {post.imageUrl && (
            <img src={post.imageUrl} alt="post" className="tweet-image" />
          )}

          {/* ================= ACTIONS ================= */}
          <div className="tweet-actions">
            {/* COMMENT */}
            <span
              className="tweet-action"
              onClick={() => setShowComments(true)}
            >
              <FaRegCommentDots />
              {comments.length > 0 && <small>{comments.length}</small>}
            </span>

            {/* LIKE */}
            <span
              className={`tweet-action ${
                active === "like" ? "active-like" : ""
              }`}
              onClick={handleBoost}
            >
              <BiUpvote />
              {likes > 0 && <small>{likes}</small>}
            </span>

            {/* DISLIKE */}
            <span
              className={`tweet-action ${
                active === "dislike" ? "active-dislike" : ""
              }`}
              onClick={handleDown}
            >
              <BiUpvote style={{ transform: "rotate(180deg)" }} />
            </span>

            {/* SAVE */}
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

      {/* ================= COMMENTS ================= */}
      {showComments && (
        <div className="comments-sheet">
          <MdClose
            size={20}
            onClick={() => setShowComments(false)}
            className="close-btn"
          />

          <h5>Replies</h5>

          {comments.length === 0 && <p className="muted">No replies yet.</p>}

          {comments.map((c, i) => (
            <div key={i} className="comment">
              <strong>{c.name}</strong>
              <span> · {dayjs(c.createdAt).fromNow()}</span>
              <p>{c.text}</p>
            </div>
          ))}

          <div className="comment-box">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Post your reply"
            />
            <button onClick={handleAddComment}>Reply</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Media;
