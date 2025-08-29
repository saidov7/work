import React from "react";
import useLogout from "../hooks/useLogout";
import { useDispatch, useSelector } from "react-redux";

function Home() {
  const { _logout, error, isPending } = useLogout();
  const { user } = useSelector((store) => store.user);
  const dispatch = useDispatch();

  return (
    <div className="container home">
      <h1 className="welcome">
        Welcome, <span>{user.displayName}</span>
      </h1>
      <p className="subtitle">You are successfully logged in 🎉</p>

      {error && <p className="error">{error}</p>}

      <div className="btn-group">
        {!isPending && (
          <button className="btn logout" onClick={() => dispatch(_logout())}>
            Logout
          </button>
        )}
        {isPending && (
          <button className="btn logout" disabled>
            Loading...
          </button>
        )}
      </div>
    </div>
  );
}

export default Home;
