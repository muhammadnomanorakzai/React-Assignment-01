import "./Footer.css";

const Footer = () => {
  return (
    <>
      <div className="main-container">
        <div className="company-logo">
          <h2>Noman Business Company</h2>
        </div>
        <div className="sit-footer">
          <div className="about-company">
            <p>This is Business Company</p>
          </div>
          <div className="page-links">
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="contact-info">
            <p>Peshawar, University Pakistan</p>
            <p>Noman@gmail.com</p>
            <p>+928769865</p>
            <p>+927656757</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
