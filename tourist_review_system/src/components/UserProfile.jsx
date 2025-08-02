import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      try {
        // ✅ Fetch logged-in user details
        const userRes = await axios.get("https://tourist-review-tracker-1.onrender.com/api/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(userRes.data);

        // ✅ Fetch reviews by user ID
        const reviewsRes = await axios.get(
          `https://tourist-review-tracker-1.onrender.com/api/users/${userRes.data.id}/reviews`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setReviews(reviewsRes.data);
      } catch (err) {
        console.error("Failed to fetch user data", err);
      }
    };

    fetchUserData();
  }, []);

  if (!user) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2>👤 Profile: {user.username}</h2>
        <p>Email: {user.email}</p>

        <h4 className="mt-4">📝 Your Reviews</h4>
        {reviews.length === 0 ? (
          <p>You haven't written any reviews yet.</p>
        ) : (
          <ul className="list-group">
            {reviews.map((review) => (
              <li key={review.id} className="list-group-item">
                <strong>{review.attractionName || "Unknown Attraction"}</strong> - ⭐ {review.rating}
                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default UserProfile;
