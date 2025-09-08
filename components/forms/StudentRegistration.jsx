import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function StudentRegistration() {
 const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, SetFirstName] = useState("");
  const [lastName, SetLastName] = useState("");
  const [education, SetEducation] = useState("");
  const [totalWorkExperience, SetTotalWorkExperience] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const [userinfo, setUserInfo] = useState({
      skills: [],
      response: [],
  });
    const handleChange = (e) => {
        // Destructuring
        const { value, checked } = e.target;
        const { skills } = userinfo;

        console.log(`${value} is ${checked}`);

        // Case 1 : The user checks the box
        if (checked) {
            setUserInfo({
                skills: [...skills, value],
                response: [...skills, value],
            });
        }

        // Case 2  : The user unchecks the box
        else {
            setUserInfo({
                skills: skills.filter(
                    (e) => e !== value
                ),
                response: skills.filter(
                    (e) => e !== value
                ),
            });
        }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/registration", {
        firstName,
        lastName,
        education,
        totalWorkExperience,
        skills
      });

      // Backend returns the new user + token
      login(res.data.username, res.data.role, res.data.token);
      navigate("/");
    } catch (err) {
      setError("Registration failed, please try again.");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "400px" }}>
      <h2>Registration</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        </div>
        <div className="mb-3">
          <label>First Name:</label>
          <input
            type="text"
            placeholder="firstName"
            className="form-control"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label>Last Name:</label>
          <input
            type="text"
            placeholder="lastName"
            className="form-control"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
                <div className="mb-3">
          <label>What is the highest level of your education?</label>
          <select
            className="form-control"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          >
            <option value="PhD">PhD</option>
            <option value="Master">Master Degree</option>
            <option value="Bachelor">Bachelor Degree</option>
            <option value="Studying">I am studying now</option>
            <option value="Less">I don't have high education</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Total Work Experience:</label>
          <input
            type="number"
            placeholder="0"
            className="form-control"
            value={totalWorkExperience}
            onChange={(e) => setTotalWorkExperience(e.target.value)}
            required
          />
        </div>
         <div className="row">
              <div className="col-md-6">
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Technical"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Technical
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Initiative"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Initiative
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Problem-solving"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Problem-solving
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Creativity"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Creativity
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Critical thinking"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Critical thinking
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Analytical"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Analytical
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Decision-making"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Decision-making
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Leadership"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Leadership
                      </label>
                  </div>
              </div>
              <div className="col-md-6">
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Adaptability"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Adaptability
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Time management"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Time management
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Attention to details"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Attention to details
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Project Management"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Project Management
                      </label>
                  </div>
              </div>
              <div className="col-md-6">
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Prioritization"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Prioritization
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Teamwork"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Teamwork
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Dependability"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Dependability
                      </label>
                  </div>
                  <div className="form-check m-3">
                      <input
                          className="form-check-input"
                          type="checkbox"
                          name="skills"
                          value="Communication"
                          id="flexCheckDefault"
                          onChange={
                              handleChange
                          }
                      />
                      <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault"
                      >
                          &nbsp; Communication
                      </label>
                  </div>
                </div>
          </div>
      </form>
    </div>
  );
}