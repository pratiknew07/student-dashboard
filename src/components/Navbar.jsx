import React from 'react';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="navbar">
      <h1 className="navbar-title">Student Performance Monitoring</h1>
      <input
        type="text"
        className="search-box"
        placeholder="🔍 Search students..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default Navbar;
