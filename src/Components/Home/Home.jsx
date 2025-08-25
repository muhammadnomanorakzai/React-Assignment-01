import "./Home.css";
import devloper from "../../assets/images/developer.jpeg";
import designer from "../../assets/images/designer.jpg";
import ceo from "../../assets/images/ceo.jpg";
import Card from "../Card/Card";

function Home() {
  return (
    <>
      <div className="her-section"></div>
      <div className="home-section">
        <h2>Our Team</h2>
        <div className="card-container">
          <Card image={ceo} name="John Doe" role="CEO" />
          <Card image={designer} name="Sarah Smith" role="Designer" />
          <Card image={devloper} name="M Noman" role="Developer" />
        </div>
      </div>
    </>
  );
}

export default Home;
