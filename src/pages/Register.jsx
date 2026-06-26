import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Register = () => {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});
  const [accepted, setAccepted] = useState(false);

  const validate = () => {
    const err = {};

    if (!/^[a-zA-Z ]+$/.test(formData.name.trim())) {
      err.name = "Field is required";
    }
    if (!/^[a-zA-Z0-9]+$/.test(formData.username.trim())) {
      err.username = "Field is required";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      err.email = "Field is required";
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      err.mobile = "Field is required";
    }

    if (!accepted) err.accepted = "Check this box if you want to proceed";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (validate()) {
      setUser({
        name: formData.name.trim(),
        username: formData.username.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
      });
      navigate("/categories");
    }
  };

  return (
    <main className="register-screen">
      <section className="register-hero">
        <h2>Discover new things on Superapp</h2>
      </section>

      <section className="register-panel">
        <form onSubmit={submitHandler} className="register-form" noValidate>
          <h1>Super app</h1>
          <p className="form-subtitle">Create your new account</p>

          <label>
            <input
              placeholder="Name"
              value={formData.name}
              className={errors.name ? "field-error" : ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />
            {errors.name && <span>{errors.name}</span>}
          </label>

          <label>
            <input
              placeholder="UserName"
              value={formData.username}
              className={errors.username ? "field-error" : ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value,
                })
              }
            />
            {errors.username && <span>{errors.username}</span>}
          </label>

          <label>
            <input
              placeholder="Email"
              type="email"
              value={formData.email}
              className={errors.email ? "field-error" : ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />
            {errors.email && <span>{errors.email}</span>}
          </label>

          <label>
            <input
              placeholder="Mobile"
              inputMode="numeric"
              maxLength="10"
              value={formData.mobile}
              className={errors.mobile ? "field-error" : ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  mobile: e.target.value.replace(/\D/g, ""),
                })
              }
            />
            {errors.mobile && <span>{errors.mobile}</span>}
          </label>

          <label className="consent-row">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <span className="check-box">Share my registration data with Superapp</span>
          </label>
          {errors.accepted && <p className="checkbox-error">{errors.accepted}</p>}

          <button type="submit">Sign Up</button>

          <p className="legal-copy">
            By clicking on Sign up, you agree to Superapp <span className="green-text">Terms and Conditions of
            Use</span>
          </p>
          <p className="legal-copy">
            To learn more about how Superapp collects, uses, shares and protects
            your personal data please read Superapp <span className="green-text">Privacy Policy</span>
          </p>
        </form>
      </section>
    </main>
  );
};

export default Register;
