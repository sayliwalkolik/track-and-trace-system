// ScrollableBox.js
import React from 'react';
import './scrollbar.css';

const ScrollableBox = ({ children }) => {
  return (
    <div className="scrollable-box">
      {children}
    </div>
  );
};

export default ScrollableBox;
