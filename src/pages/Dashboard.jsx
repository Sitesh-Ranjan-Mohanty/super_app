import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import NotesWidget from "../components/NotesWidget";
import TimerWidget from "../components/TimerWidget";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import avatar from "../assets/user-avatar.svg";

const Dashboard = () => {
  const navigate = useNavigate();

  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <main className="dashboard-screen">
      <div className="dashboard-grid">
        <section className="dashboard-left">
          <article className="profile-card">
            <img src={avatar} alt="" className="profile-avatar" />
            <div className="profile-details">
              <p>{user.name}</p>
              <p>{user.email}</p>
              <h1>{user.username}</h1>
              <p>{user.mobile}</p>
              <div className="profile-chips">
              {categories.map((cat) => (
                <span key={cat}>{cat}</span>
              ))}
              </div>
            </div>
          </article>

          <WeatherWidget />
        </section>

        <NotesWidget />

        <NewsWidget />

        <section className="timer-shell">
          <TimerWidget />
        </section>
      </div>

      <button onClick={() => navigate("/movies")} className="browse-btn">
        Browse
      </button>
    </main>
  );
};

export default Dashboard;
