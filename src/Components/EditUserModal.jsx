import React, { useEffect, useState } from "react";

const EditUserModal = ({ show, onClose, userData, onUpdate }) => {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    street: "",
    website: "",
    company: "",
  });

  useEffect(() => {
    if (userData) {
      setForm({
        name: userData.name,
        username: userData.username,
        email: userData.email,
        phone: userData.phone,
        city: userData.address.city,
        street: userData.address.street,
        website: userData.website,
        company: userData.company.name,
      });
    }
  }, [userData]);

  if (!show) return null;
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onUpdate({
      ...userData,
      name: form.name,
      username: form.username,
      email: form.email,
      phone: form.phone,
      website: form.website,
      address: {
        ...userData.address,
        city: form.city,
        street: form.street,
      },
      company: {
        ...userData.company,
        name: form.company,
      },
    });

    onClose();
  };

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-sm rounded-lg">
          <div className="modal-header py-2 bg-primary text-white">
            <h5 className="modal-title">
              <i className="fas fa-user-edit mr-2"></i> Edit User
            </h5>

            <button
              type="button"
              className="close text-white"
              onClick={onClose}>
              &times;
            </button>
          </div>
          <div className="modal-body">
            <form className="row" onSubmit={handleSubmit}>
              <div className="col-12 mb-3 p-3 rounded border bg-light">
                <h6 className="text-primary mb-3 font-weight-bold">
                  <i className="fas fa-user mr-1"></i> Basic Information
                </h6>

                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-sm"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group col-md-4">
                    <label>Username</label>
                    <input
                      type="text"
                      name="username"
                      className="form-control form-control-sm"
                      value={form.username}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group col-md-4">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-sm"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 mb-3 p-3 rounded border bg-light">
                <h6 className="text-primary mb-3 font-weight-bold">
                  <i className="fas fa-map-marker-alt mr-1"></i> Address
                </h6>

                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label>Street</label>
                    <input
                      type="text"
                      name="street"
                      className="form-control form-control-sm"
                      value={form.street}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group col-md-4">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-control form-control-sm"
                      value={form.city}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group col-md-4">
                    <label>Phone</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-control form-control-sm"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 mb-3 p-3 rounded border bg-light">
                <h6 className="text-primary mb-3 font-weight-bold">
                  <i className="fas fa-info-circle mr-1"></i> Other Details
                </h6>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Website</label>
                    <input
                      type="text"
                      name="website"
                      className="form-control form-control-sm"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group col-md-6">
                    <label>Company</label>
                    <input
                      type="text"
                      name="company"
                      className="form-control form-control-sm"
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer py-2 bg-light w-100">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm px-3"
                  onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm px-3">
                  <i className="fas fa-save mr-1"></i> Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserModal;
