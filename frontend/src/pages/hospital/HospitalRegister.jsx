import React, { useState } from "react";
import { registerHospital } from "../../data/hospitalStorage";
import "./HospitalAuth.css";

export default function HospitalRegister({ setActivePage }) {
  const [formData, setFormData] = useState({
    hospitalName: "",
    registrationNumber: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    password: "",
    confirmPassword: "",
  });

  const [documents, setDocuments] = useState({
    registrationCertificate: null,
    hospitalLicense: null,
    gstCertificate: null,
    authorizationLetter: null,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDocumentChange = (e) => {
    setDocuments({
      ...documents,
      [e.target.name]: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.hospitalName ||
      !formData.registrationNumber ||
      !formData.contactPerson ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (
      !documents.registrationCertificate ||
      !documents.hospitalLicense ||
      !documents.gstCertificate ||
      !documents.authorizationLetter
    ) {
      setError("Please upload all required verification documents.");
      return;
    }

    try {
      registerHospital({
        ...formData,
        documents,
      });

      alert(
        "Hospital registration submitted successfully. Your hospital account is now active."
      );

      setActivePage("HospitalLogin");
    } catch (submitError) {
      setError(
        submitError.message ||
          "Unable to register this hospital right now."
      );
    }
  };

  return (
    <div className="hospital-register-page">

      <div className="hospital-register-card">

        {/* HEADER */}

        <div className="hospital-register-header">

          <div className="hospital-auth-logo">
            💊
          </div>

          <div>
            <span className="hospital-register-label">
              MEDISTOCK HOSPITAL NETWORK
            </span>

            <h1>
              Register Hospital
            </h1>

            <p>
              Create your hospital account and submit
              your documents for verification.
            </p>
          </div>

        </div>


        {/* VERIFICATION MESSAGE */}

        <div className="hospital-verification-banner">

          <span className="verification-icon">
            🛡️
          </span>

          <div>
            <strong>
              Hospital Verification Required
            </strong>

            <p>
              Your hospital will be verified by the
              MediStock administrator before you can
              buy or sell medicines.
            </p>
          </div>

        </div>


        {/* ERROR */}

        {error && (
          <div className="hospital-auth-error">
            ⚠️ {error}
          </div>
        )}


        <form
          className="hospital-register-form"
          onSubmit={handleSubmit}
        >

          {/* =========================================
              HOSPITAL INFORMATION
          ========================================= */}

          <section className="register-section">

            <div className="register-section-title">

              <span className="section-number">
                1
              </span>

              <div>
                <h2>
                  Hospital Information
                </h2>

                <p>
                  Enter your hospital's official details.
                </p>
              </div>

            </div>


            <div className="register-grid">

              <FormField
                label="Hospital Name"
                name="hospitalName"
                placeholder="Enter hospital name"
                value={formData.hospitalName}
                onChange={handleChange}
                required
              />

              <FormField
                label="Hospital Registration Number"
                name="registrationNumber"
                placeholder="Registration number"
                value={formData.registrationNumber}
                onChange={handleChange}
                required
              />

              <FormField
                label="Authorized Contact Person"
                name="contactPerson"
                placeholder="Authorized person"
                value={formData.contactPerson}
                onChange={handleChange}
                required
              />

              <FormField
                label="Hospital Email"
                name="email"
                type="email"
                placeholder="hospital@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <FormField
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="Hospital phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

            </div>

          </section>


          {/* =========================================
              ADDRESS
          ========================================= */}

          <section className="register-section">

            <div className="register-section-title">

              <span className="section-number">
                2
              </span>

              <div>
                <h2>
                  Hospital Address
                </h2>

                <p>
                  Provide the registered hospital address.
                </p>
              </div>

            </div>


            <div className="register-grid">

              <label className="register-field full-width">

                <span>
                  Complete Address <b>*</b>
                </span>

                <textarea
                  name="address"
                  placeholder="Complete hospital address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                />

              </label>


              <FormField
                label="City"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />

              <FormField
                label="State"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
              />

              <FormField
                label="Pincode"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
              />

            </div>

          </section>


          {/* =========================================
              DOCUMENTS
          ========================================= */}

          <section className="register-section">

            <div className="register-section-title">

              <span className="section-number">
                3
              </span>

              <div>
                <h2>
                  Required Documents
                </h2>

                <p>
                  Upload documents required for hospital
                  verification.
                </p>
              </div>

            </div>


            <div className="document-list">

              <DocumentUpload
                name="registrationCertificate"
                title="Hospital Registration Certificate"
                description="Official hospital registration document"
                file={documents.registrationCertificate}
                onChange={handleDocumentChange}
                required
              />

              <DocumentUpload
                name="hospitalLicense"
                title="Hospital License"
                description="Valid hospital operating license"
                file={documents.hospitalLicense}
                onChange={handleDocumentChange}
                required
              />

              <DocumentUpload
                name="gstCertificate"
                title="GST Certificate"
                description="Hospital GST registration certificate"
                file={documents.gstCertificate}
                onChange={handleDocumentChange}
                required
              />

              <DocumentUpload
                name="authorizationLetter"
                title="Authorization Letter"
                description="Letter authorizing the account administrator"
                file={documents.authorizationLetter}
                onChange={handleDocumentChange}
                required
              />

            </div>


            <div className="document-note">
              🔒 Documents are used only for hospital
              verification and will be reviewed by
              MediStock administrators.
            </div>

          </section>


          {/* =========================================
              ACCOUNT SECURITY
          ========================================= */}

          <section className="register-section">

            <div className="register-section-title">

              <span className="section-number">
                4
              </span>

              <div>
                <h2>
                  Account Security
                </h2>

                <p>
                  Create secure login credentials.
                </p>
              </div>

            </div>


            <div className="register-grid">

              <FormField
                label="Password"
                name="password"
                type="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <FormField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

            </div>

          </section>


          {/* SUBMIT */}

          <div className="register-submit-area">

            <button
              type="submit"
              className="hospital-submit-btn"
            >
              Submit Hospital Registration
            </button>

            <p>
              By registering, you agree that all submitted
              hospital information and documents are accurate.
            </p>

          </div>

        </form>


        {/* FOOTER */}

        <div className="hospital-register-footer">

          <button
            onClick={() =>
              setActivePage("HospitalLogin")
            }
          >
            ← Back to Login
          </button>

          <span>
            Already registered?
          </span>

          <button
            onClick={() =>
              setActivePage("HospitalLogin")
            }
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}


/* =====================================================
   FORM FIELD
===================================================== */

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}) {
  return (
    <label className="register-field">

      <span>
        {label}

        {required && (
          <b>*</b>
        )}
      </span>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />

    </label>
  );
}


/* =====================================================
   DOCUMENT UPLOAD
===================================================== */

function DocumentUpload({
  name,
  title,
  description,
  file,
  onChange,
  required,
}) {
  return (
    <div className="document-upload-card">

      <div className="document-icon">
        📄
      </div>

      <div className="document-information">

        <strong>
          {title}

          {required && (
            <b> *</b>
          )}
        </strong>

        <span>
          {description}
        </span>

        {file && (
          <small>
            ✓ {file.name}
          </small>
        )}

      </div>


      <label className="document-upload-btn">

        {file ? "Change File" : "Choose File"}

        <input
          type="file"
          name={name}
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={onChange}
        />

      </label>

    </div>
  );
}