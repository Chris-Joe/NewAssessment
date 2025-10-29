import React from 'react';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="profile-root">
      <div className="card">
        <img
          className="avatar"
          src="https://walnut-folks-chris.s3.ap-south-1.amazonaws.com/Chris.jpg"
          alt="Chris Jonathan"
        />
        <h1 className="name">Chris</h1>
      </div>
    </div>
  );
};

export default App;
