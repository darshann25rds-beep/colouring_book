import "./NotFound.css";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <span>✿ MEYRAZ ✿</span>

        <h1>Oops! Lost in Our Little World?</h1>

        <p>
          We couldn't find the page you were looking for.
          Maybe it's hiding somewhere in the Village!
        </p>

        <Link to="/" className="primary-button">
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
