import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const fallbackCategoryImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 240'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%2372db73'/%3E%3Cstop offset='1' stop-color='%23101444'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='500' height='240' fill='url(%23a)'/%3E%3Ccircle cx='390' cy='70' r='45' fill='%23fff' opacity='.35'/%3E%3Cpath d='M0 185 95 105l58 50 70-78 115 108 63-60 99 83v32H0Z' fill='%23000' opacity='.45'/%3E%3C/svg%3E";

const genres = [
  {
    name: "Action",
    color: "#ff4317",
    image: "https://images.unsplash.com/photo-1533106958148-daaeab8b83fe?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Drama",
    color: "#d893ee",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Romance",
    color: "#0aa51f",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Thriller",
    color: "#72c2f6",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Sports",
    color: "#b83216",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Comedy",
    color: "#7d54ee",
    image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Fantasy",
    color: "#f224c6",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Music",
    color: "#ff073b",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=500&q=80",
  },
];

const Categories = () => {
  const navigate = useNavigate();

  const setCategories = useStore(
    (state) => state.setCategories
  );

  const storedCategories = useStore((state) => state.categories);
  const [selected, setSelected] = useState(storedCategories);

  const toggleCategory = (item) => {
    if (selected.includes(item.name)) {
      setSelected(selected.filter((i) => i !== item.name));
    } else {
      setSelected([...selected, item.name]);
    }
  };

  const nextHandler = () => {
    if (selected.length < 3) return;

    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <main className="categories-screen">
      <section className="category-copy">
        <p className="brand">Super app</p>
        <h1>Choose your entertainment category</h1>

        <div className="selected-chips">
          {selected.map((item) => (
            <button key={item} type="button" onClick={() => toggleCategory({ name: item })}>
              {item}
              <span>x</span>
            </button>
          ))}
        </div>

        <p className={`selection-warning ${selected.length >= 3 ? "ok" : ""}`}>
          Minimum 3 category required
        </p>
      </section>

      <section className="category-picker">
        <div className="categories-grid">
        {genres.map((item) => (
          <button
            type="button"
            key={item.name}
            onClick={() => toggleCategory(item)}
            className={`category-card ${selected.includes(item.name) ? "selected" : ""}`}
            style={{ backgroundColor: item.color }}
          >
            <span>{item.name}</span>
            <img
              src={item.image}
              alt=""
              onError={(event) => {
                event.currentTarget.src = fallbackCategoryImage;
              }}
            />
          </button>
        ))}
        </div>

        <button
          onClick={nextHandler}
          disabled={selected.length < 3}
          className="next-btn"
        >
          Next Page
        </button>
      </section>
    </main>
  );
};

export default Categories;
