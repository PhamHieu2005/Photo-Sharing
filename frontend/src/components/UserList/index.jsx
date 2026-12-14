import React, { useState, useEffect } from "react";
import { Divider, List, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("http://localhost:8081/user/list").then((data) => {
      setUsers(data || []);
    });
  }, []);

  return (
    <div>
      <List component="nav">
        {users.map((item) => (
          <li key={item._id}>
            <Link to={`/users/${item._id}`}>
              <ListItemText
                primary={`${item.first_name} ${item.last_name}`}
                secondary={`Photos: ${item.photo_count}`}
              />
            </Link>
            <Divider />
          </li>
        ))}
      </List>
    </div>
  );
}

export default UserList;
