import React, { useState, useEffect } from "react";
import { TextField, Button, Alert } from "@mui/material";
import { useParams, Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [owner, setOwner] = useState(null);
  const currentUser = JSON.parse(sessionStorage.getItem("user"));

  // Nội dung ô bình luận và lỗi của từng ảnh, theo photo._id
  const [comment, setComment] = useState({});
  const [commentError, setCommentError] = useState({});

  useEffect(() => {
    fetchModel(`http://localhost:8081/photosOfUser/${userId}`).then((data) => {
      setPhotos(data || []);
    });
    fetchModel(`http://localhost:8081/user/${userId}`).then((data) => {
      setOwner(data);
    });
  }, [userId]);

  const handleComment = async (photoId) => {
    try {
      const response = await fetch(`http://localhost:8081/commentsOfPhoto/${photoId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ comment: comment[photoId] || "" }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const addedComment = await response.json();
      setPhotos((prevPhotos) =>
        prevPhotos.map((photo) =>
          photo._id === photoId
            ? { ...photo, comments: [...photo.comments, addedComment] }
            : photo
        )
      );
      setComment({ ...comment, [photoId]: "" });
      setCommentError({ ...commentError, [photoId]: "" });
    } catch (error) {
      setCommentError({ ...commentError, [photoId]: error.message });
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    const time = date.toLocaleTimeString();
    return `${dd}/${mm}/${yyyy}, ${time}`;
  };

  return (
    <>
      <h2>{owner ? `Photos of ${owner.first_name} ${owner.last_name}` : "Photos"}</h2>

      {photos.length === 0 && <p>This user has no photos yet.</p>}

      {photos.map((photo) => (
        <div key={photo._id}>
          <img src={`http://localhost:8081/images/${photo.file_name}`} alt={photo.file_name} />
          <p>Uploaded on: {formatDate(photo.date_time)}</p>

          <p>
            <strong>
              Your comments:{" "}
              {photo.comments.filter((c) => c.user && c.user._id === currentUser?._id).length}
            </strong>
          </p>

          {photo.comments.length > 0 && (
            <div>
              <h4>Comments ({photo.comments.length}):</h4>
              <ul>
                {photo.comments.map((c) => (
                  <li key={c._id}>
                    <p>{formatDate(c.date_time)}</p>
                    {c.user && (
                      <Link to={`/users/${c.user._id}`}>
                        {c.user.first_name} {c.user.last_name}
                      </Link>
                    )}
                    <p>{c.comment}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4>Add a comment:</h4>
            <TextField
              value={comment[photo._id] || ""}
              placeholder="Write your comment..."
              onChange={(e) => setComment({ ...comment, [photo._id]: e.target.value })}
              fullWidth
              multiline
            />
            {commentError[photo._id] && <Alert severity="error">{commentError[photo._id]}</Alert>}
            <Button variant="contained" color="primary" onClick={() => handleComment(photo._id)}>
              Post Comment
            </Button>
          </div>
        </div>
      ))}
    </>
  );
}

export default UserPhotos;
