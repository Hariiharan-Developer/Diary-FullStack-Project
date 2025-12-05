import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {useNavigate} from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()
  const [mood, setMood] = useState(null);

  const moodLevels = {
    sad: 20,
    okay: 50,
    good: 75,
    awesome: 100,
  };

  const handleSelect = (type) => {
    setMood(moodLevels[type]);
  };

  return (
    <div className="container py-5">

      {/* Title */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">Welcome Back 👋</h2>
        <p className="text-muted fs-5">
          How’s your day going today? Choose your mood below.
        </p>
      </div>

      {/* Mood Selection */}
      <div className="card shadow-sm p-4 mb-4">
        <h4 className="text-center fw-semibold mb-3">Select Your Mood</h4>

        <div className="d-flex justify-content-center gap-5 fs-1">
          <span style={{ cursor: "pointer" }} onClick={() => handleSelect("sad")}>
            😢
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => handleSelect("okay")}>
            😐
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => handleSelect("good")}>
            😀
          </span>
          <span
            style={{ cursor: "pointer" }}
            onClick={() => handleSelect("awesome")}
          >
            🤩
          </span>
        </div>

        {/* Mood Bar */}
        {mood !== null && (
          <div className="mt-4 mx-auto" style={{ maxWidth: "450px" }}>
            <h6 className="text-muted">Your mood level:</h6>

            <div className="progress" style={{ height: "20px" }}>
              <div
                className={`progress-bar ${
                  mood < 40
                    ? "bg-danger"
                    : mood < 70
                    ? "bg-warning"
                    : "bg-success"
                }`}
                role="progressbar"
                style={{ width: `${mood}%` }}
              >
                {mood}%
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Diary Section */}
      <div className="card shadow-sm mt-4">
        <div className="card-body">
          <h4 className="fw-bold mb-3">Your Personal Diary 📔</h4>
          <p className="text-muted fs-6">
            This is your private space. Write about your day, thoughts, feelings, 
            or anything that matters to you. Your diary is safe and only visible to you.
          </p>

          <button className="btn btn-primary mt-2" onClick={()=>navigate('/diary')}>Write Today's Entry</button>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
