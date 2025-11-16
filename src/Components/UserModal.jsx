import React from "react";

const UserModal = ({
  show,
  onClose,
  onSubmit,
  formData,
  setFormData,
  errors,
}) => {
  if (!show) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-sm rounded-lg">
          <div className="modal-header py-2 bg-primary text-white">
            <h5 className="modal-title">
              <i className="fas fa-user-plus mr-2"></i>Add New User
            </h5>
            <button
              type="button"
              className="close text-white"
              onClick={onClose}>
              &times;
            </button>
          </div>
          <div className="modal-body">
            <form className="row" onSubmit={onSubmit}>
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
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-control form-control-sm ${
                        errors.name ? "is-invalid" : ""
                      }`}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>
                  <div className="form-group col-md-4">
                    <label>Username</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className={`form-control form-control-sm ${
                        errors.username ? "is-invalid" : ""
                      }`}
                    />
                    {errors.username && (
                      <div className="invalid-feedback">{errors.username}</div>
                    )}
                  </div>
                  <div className="form-group col-md-4">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-control form-control-sm ${
                        errors.email ? "is-invalid" : ""
                      }`}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="col-12 mb-3 p-3 rounded border bg-light">
                <h6 className="text-primary mb-3 font-weight-bold">
                  <i className="fas fa-map-marker-alt mr-1"></i> Address
                </h6>
                <div className="form-row">
                  <div className="form-group col-md-3">
                    <label>Street</label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      className={`form-control form-control-sm ${
                        errors.street ? "is-invalid" : ""
                      }`}
                    />
                    {errors.street && (
                      <div className="invalid-feedback">{errors.street}</div>
                    )}
                  </div>
                  <div className="form-group col-md-3">
                    <label>Suite</label>
                    <input
                      type="text"
                      name="suite"
                      value={formData.suite}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="form-group col-md-3">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`form-control form-control-sm ${
                        errors.city ? "is-invalid" : ""
                      }`}
                    />
                    {errors.city && (
                      <div className="invalid-feedback">{errors.city}</div>
                    )}
                  </div>

                  <div className="form-group col-md-3">
                    <label>Zip Code</label>
                    <input
                      type="text"
                      name="zipcode"
                      value={formData.zipcode}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 mb-3 p-3 rounded border bg-light">
                <h6 className="text-primary mb-3 font-weight-bold">
                  <i className="fas fa-phone mr-1"></i> Contact Details
                </h6>
                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label>Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <label>Website</label>
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 mb-3 p-3 rounded border bg-light">
                <h6 className="text-primary mb-3 font-weight-bold">
                  <i className="fas fa-building mr-1"></i> Company
                </h6>
                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label>Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <label>Catch Phrase</label>
                    <input
                      type="text"
                      name="catchPhrase"
                      value={formData.catchPhrase}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <label>BS</label>
                    <input
                      type="text"
                      name="bs"
                      value={formData.bs}
                      onChange={handleChange}
                      className="form-control form-control-sm"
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
                  <i className="fas fa-save mr-1"></i> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
