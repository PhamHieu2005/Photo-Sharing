import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function TopBar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [contextText, setContextText] = useState("");

  // Hiển thị tên người đang xem ở giữa thanh: "Ian Malcolm" / "Photos of Ian Malcolm"
  useEffect(() => {
    const [, page, userId] = location.pathname.split("/"); // "/photos/abc" → ["", "photos", "abc"]
    if (!user || !userId || userId === "new") {
      setContextText(userId === "new" ? "Add Photo" : "");
      return;
    }
    fetchModel(`http://localhost:8081/user/${userId}`).then((data) => {
      if (!data) return;
      const name = `${data.first_name} ${data.last_name}`;
      setContextText(page === "photos" ? `Photos of ${name}` : name);
    });
  }, [location.pathname, user]);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8081/admin/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
    onLogout();
    navigate("/login");
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar className="topbar-toolbar">
        <Typography variant="h6" className="topbar-title">
          Phạm Trung Hiếu - B23DCAT107
        </Typography>

        {/* Bên phải: ngữ cảnh của trang đang xem, rồi đến các nút của người dùng */}
        <div
          className="topbar-actions"
          style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "1rem" }}
        >
          {contextText && (
            <Typography variant="subtitle1" className="topbar-context">
              {contextText}
            </Typography>
          )}

          {user ? (
            <>
              <Typography variant="body2">Hi {user.first_name}</Typography>

              <Button color="inherit" onClick={() => navigate("/photos/new")}>
                Add Photo
              </Button>

              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Typography variant="body2">Please Login</Typography>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
