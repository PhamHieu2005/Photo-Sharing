import React, { useState } from "react";
import { Typography, Button, Alert, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

import "./styles.css";

function UploadPhoto({ user }) {
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!photo) {
      setError("Please select a photo to upload");
      return;
    }

    const formData = new FormData();
    formData.append("photo", photo);

    try {
      const response = await fetch("http://localhost:8081/photos/new", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }
      // Đăng xong chuyển sang trang ảnh của mình để thấy ảnh mới
      navigate(`/photos/${user._id}`);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <Box className="upload-photo-container">
      <Typography variant="h5">Add Photo</Typography>
      <form onSubmit={handleUpload}>
        <input type="file" accept="image/*" onChange={handleFileSelect} />
        {preview && <img className="upload-preview" src={preview} alt="preview" />}
        {error && (
          <Alert severity="error" sx={{ my: 2 }}>
            {error}
          </Alert>
        )}
        <Box sx={{ mt: 2 }}>
          <Button type="submit" variant="contained" color="primary">
            Upload
          </Button>
        </Box>
      </form>
    </Box>
  );
}

export default UploadPhoto;
