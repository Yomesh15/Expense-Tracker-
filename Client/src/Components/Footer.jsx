import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h3>Expense Tracker</h3>
        <p>Track your income & expenses smartly.</p>
      </div>

      <div className="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms</a>
        <a href="#">Support</a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Expense Tracker</span>
      </div>
    </footer>
  );
};

export default Footer;
