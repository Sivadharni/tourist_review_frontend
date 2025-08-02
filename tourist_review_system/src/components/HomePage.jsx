import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

const HomePage = () => {
  const [attractions, setAttractions] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const attrRes = await axios.get("https://tourist-review-tracker-1.onrender.com/api/attractions");
        setAttractions(attrRes.data);

        const revRes = await axios.get("https://tourist-review-tracker-1.onrender.com/api/reviews");
        setReviews(revRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container-fluid p-0">
        {/* Hero Section */}
        <div
          className="text-center text-white d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "65vh",
          }}
        >
          <div>
            <h1 className="display-4 fw-bold">Explore The World</h1>
            <p className="lead">Discover and review the most amazing tourist attractions.</p>
            <a href="#explore" className="btn btn-light btn-lg mt-3">
              Explore Now
            </a>
          </div>
        </div>

        {/* Latest Reviews */}
        <div className="container mt-5" id="explore">
          <h2 className="mb-4">📝 Latest Reviews</h2>
          {reviews.length === 0 ? (
            <p>No reviews available yet.</p>
          ) : (
            <div className="row">
              {reviews
                .slice()
                .reverse()
                .map((review) => (
                  <div key={review.id} className="col-md-6 mb-4">
                    <div className="card shadow-sm h-100">
                      <div className="card-body">
                        <h5 className="card-title">{review.attractionName || "Attraction"}</h5>
                        <h6 className="card-subtitle mb-2 text-muted">
                          By {review.username || "Anonymous"}
                        </h6>
                        <p className="mb-1">⭐ {review.rating} / 5</p>
                        <p className="card-text">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Top Attractions */}
        <div className="container mt-5">
          <h2 className="mb-4">🌍 Top Tourist Attractions</h2>
          {attractions.length === 0 ? (
            <p>No attractions available yet.</p>
          ) : (
            <div className="row">
              {attractions.map((attraction) => (
                <div key={attraction.id} className="col-md-4 mb-4">
                  <div className="card h-100 shadow-sm">
                    <img
                      src={attraction.imageUrl || "https://via.placeholder.com/400x250"}
                      className="card-img-top"
                      alt={attraction.name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{attraction.name}</h5>
                      <p className="card-text">
                        {(attraction.description || "").substring(0, 80)}...
                      </p>
                      <Link
                        to={`/attraction/${attraction.id}`}
                        className="btn btn-primary"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default HomePage;
