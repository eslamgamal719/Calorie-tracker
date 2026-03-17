import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <>
      <p>Welcome to calorie tracker app</p>
      <p>
        Get started!<Link to="/track">Track calories</Link>
      </p>
    </>
  );
}
