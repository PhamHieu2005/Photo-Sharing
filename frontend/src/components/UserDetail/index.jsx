import React, { useState, useEffect } from "react";
import { Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`http://localhost:8081/user/${userId}`).then((data) => {
      setUser(data);
    });
  }, [userId]);

  if (!user) {
    return <Typography>User not found.</Typography>;
  }

  return (
    <>
      <h2>
        {user.first_name} {user.last_name}
      </h2>

      <ul>
        <li>
          <strong>Occupation:</strong> {user.occupation}
        </li>
        <li>
          <strong>Location:</strong> {user.location}
        </li>
        <li>
          <strong>Description:</strong> {user.description}
        </li>
      </ul>

      <Link to={`/photos/${user._id}`}>View photos</Link>
    </>
  );
}

export default UserDetail;
