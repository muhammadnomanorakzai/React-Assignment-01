import "./Services.css";

function Services() {
  return (
    <>
      <div className="services">
        <h2 className="services-title">Our Services</h2>
        <p className="services-intro">
          We provide high-quality business solutions to help you grow and
          succeed.
        </p>

        <div className="services-container">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>
              We create modern, responsive, and user-friendly websites tailored
              to your business needs.
            </p>
          </div>

          <div className="service-card">
            <h3>Business Consulting</h3>
            <p>
              Expert guidance to optimize business strategies and improve
              efficiency.
            </p>
          </div>

          <div className="service-card">
            <h3>Digital Marketing</h3>
            <p>
              Increase your online presence with our SEO, social media, and
              advertising solutions.
            </p>
          </div>

          <div className="service-card">
            <h3>App Development</h3>
            <p>
              Custom mobile and desktop applications that meet your customer
              needs.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
