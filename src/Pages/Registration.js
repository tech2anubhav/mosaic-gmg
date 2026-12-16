import React, { useEffect, useState } from "react";
import { logo } from "../Assets/images";
import {
  checkEmail,
  checkName,
  checkStaffId,
  checkUnits,
  checkLocation,
} from "../utils/validations";
import "../Assets/css2/bootstrap.min.css";
import "../Assets/css2/style.css";
import "../Assets/css2/font-awesome.min.css";
import { useNavigate } from "react-router-dom";
import { submitForm } from "../_api";

function Registration() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    location: "",
    staffId: "",
    units: "",
  });
  const [loading, setLoading] = useState(null);
  const [errors, setErrors] = useState(null);

  function handleInputChange(e) {
    setInputs({
      ...inputs,
      [e.target.name]:
        e.target.name === "staffId" && isNaN(e.target.value)
          ? inputs.staffId
          : e.target.value,
    });
    handleValidations(e);
  }

  function handleValidations(e = null) {
    let error = {};
    if (e) {
      error = {
        ...errors,
        [e.target.name]:
          e.target.name === "name"
            ? checkName(e.target.value)
            : e.target.name === "email"
            ? checkEmail(e.target.value)
            : e.target.name === "units"
            ? checkUnits(e.target.value)
            : e.target.name === "location"
            ? checkLocation(e.target.value)
            : e.target.name === "staffId"
            ? checkStaffId(e.target.value)
            : null,
      };
    } else
      error = {
        name: checkName(inputs.name),
        email: checkEmail(inputs.email),
        staffId: checkStaffId(inputs.staffId),
        units: checkUnits(inputs.units),
        location: checkLocation(inputs.location),
      };

    if (error.name || error.email || error.staffId || error.units) {
      setErrors(error);
      return false;
    }
    setErrors(null);
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (handleValidations()) {
      setLoading(true);
      const data = await submitForm({ body: inputs, setLoading });
      if (data?.message?.includes("already")) {
        let errors = {};
        if (data?.message?.includes("email"))
          errors = { email: "Email already exists" };
        if (data?.message?.includes("staff"))
          errors = { ...errors, staffId: "Staff Id already exists" };
        if (errors.email || errors.staffId) setErrors(errors);
      } else if (data?.contact_id) {
        localStorage.setItem("contact_id", data?.contact_id);
        navigate("/take_selfie");
      }
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="login-wrapper">
      <div className="brand-logo">
        <img className="img-fluid" src={logo} alt="Logo" />
      </div>

      <div className="container-fluid">
        <div className="login-form">
          <form onSubmit={handleSubmit}>
            <div className="register-section">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  onChange={handleInputChange}
                  name="name"
                  placeholder="Name"
                />
                {errors?.name ? (
                  <span className="error">{errors.name}</span>
                ) : null}
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  onChange={handleInputChange}
                  name="email"
                  placeholder="Personal Email"
                />
                {errors?.email ? (
                  <span className="error">{errors.email}</span>
                ) : null}
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  onChange={handleInputChange}
                  name="staffId"
                  value={inputs?.staffId}
                  placeholder="Staff Id"
                />
                {errors?.staffId ? (
                  <span className="error">{errors?.staffId}</span>
                ) : null}
              </div>
              <div className="form-group">
                <div className="selectdiv">
                  <select
                    name="units"
                    className="form-control"
                    onChange={handleInputChange}
                  >
                    <option value="">Select Unit</option>
                    <option value="ENBD CCO">ENBD CCO</option>
                    <option value="EI CCO">EI CCO</option>
                    <option value="ENBD Financial Remediation">
                      ENBD Financial Remediation
                    </option>
                    <option value="EI Financial Remediation">
                      EI Financial Remediation
                    </option>
                    <option value="HR and Employee Services">
                      HR and Employee Services
                    </option>
                    <option value="Retail Account Services, Payments and Clearing">
                      Retail Account Services, Payments and Clearing
                    </option>
                    <option value="Transformation &amp; BI">
                      Transformation &amp; BI
                    </option>
                    <option value="C&amp;BI and Business Banking Operations">
                      C&amp;BI and Business Banking Operations
                    </option>
                    <option value="F&amp;A and Procurement">
                      F&amp;A and Procurement
                    </option>
                    <option value="Retail Credit Operations">
                      Retail Credit Operations
                    </option>
                    <option value="Operational Risk and Support">
                      Operational Risk and Support
                    </option>
                  </select>
                </div>
                {errors?.units && <span className="error">{errors.units}</span>}
              </div>
              <div className="form-group">
                <div className="selectdiv">
                  <select
                    name="location"
                    className="form-control"
                    onChange={handleInputChange}
                  >
                    <option value="">Select Office Location</option>
                    <option value="Meydan">Meydan</option>
                    <option value="Al Muraqqabat">Al Muraqqabat</option>
                    <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                    <option value="Khor fakkan">Khor fakkan</option>
                    <option value="Sharjah">Sharjah</option>
                  </select>
                </div>
                {errors?.units && <span className="error">{errors.units}</span>}
              </div>
              <div className="register-button">
                <button type="submit" disabled={loading} className="login_btn">
                  {loading ? (
                    <div
                      style={{
                        display: "flex",
                        width: "80%",
                        justifyContent: "space-around",
                        alignItems: "center",
                      }}
                    >
                      <i className="fa fa-spinner fa-spin" />
                    </div>
                  ) : (
                    "Next"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Registration;
