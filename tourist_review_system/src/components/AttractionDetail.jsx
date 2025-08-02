import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const AttractionDetail = () => {
  const { id } = useParams();
  const [attraction, setAttraction] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

 useEffect(() => {
  const fetchData = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to view attractions.");
      return;
    }

    try {
      const attrRes = await axios.get(
        `https://tourist-review-tracker-1.onrender.com/api/attractions/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAttraction(attrRes.data);

      const revRes = await axios.get(
        `https://tourist-review-tracker-1.onrender.com/api/attractions/${id}/reviews`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setReviews(revRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      setAttraction(null);
    }
  };

  fetchData();
}, [id]);


  if (error) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <div className="alert alert-danger text-center">{error}</div>
        </div>
      </>
    );
  }

  if (!attraction) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-3">Loading attraction details...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>{attraction.name}</h2>
        <img
          src={attraction.imageUrl || "https://via.placeholder.com/600x300"}
          alt={attraction.name}
          className="img-fluid mb-3"
          style={{ borderRadius: "10px" }}
        />
        <p>{attraction.description}</p>

        <hr />
        <h4>Reviews</h4>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="mb-3">
              <strong>{review.username || "Anonymous"}</strong> ⭐ {review.rating}/5
              <p>{review.comment}</p>
              <hr />
            </div>
          ))
        )}

        <Link to={`/add-review/${id}`} className="btn btn-primary mt-3">
          Add Your Review
        </Link>
      </div>
    </>
  );
};

export default AttractionDetail;
