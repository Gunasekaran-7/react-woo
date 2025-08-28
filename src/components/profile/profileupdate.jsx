import React, { useState } from "react";
import './profileupdate.css'; 
export const ProfileUpadate = () => {

  const [profile, setProfile] = useState(() => {
  const storedProfile = localStorage.getItem('Profile Details');
  return storedProfile ? JSON.parse(storedProfile) : {};  
});
const [success, setSuccess] = useState('');
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('Profile Details', JSON.stringify(profile));
    setSuccess('Profile saved successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div>
      {success && <div className="success-message">{success}</div>}
      <h5 className="profile">Profile</h5>
      <form className="profile-form" onSubmit={handleProfileSubmit}>
        <div className="form-field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Full Name"
            value={profile.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email Address"
            value={profile.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={profile.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="address">Address</label>
          <textarea
            id="address"
            name="address"
            placeholder="Address"
            value={profile.address}
            onChange={handleChange}
            rows={3}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="state">State</label>
          <input
            id="state"
            type="text"
            name="state"
            placeholder="State"
            value={profile.state}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="district">District</label>
          <input
            id="district"
            type="text"
            name="district"
            placeholder="District"
            value={profile.district}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="area">Area</label>
          <input
            id="area"
            type="text"
            name="area"
            placeholder="Area"
            value={profile.area}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="pincode">Pincode</label>
          <input
            id="pincode"
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={profile.pincode}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">Save Profile</button>
      </form>

    </div>
  )
}
