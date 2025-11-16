import React, { useContext, useState } from "react";
import { AppContext } from "../Context/AppContext";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie, Doughnut } from "react-chartjs-2";

// ✅ Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// ✅ Common chart data
const labels = ["January", "February", "March", "April", "May"];
const data = {
  labels,
  datasets: [
    {
      label: "Sales",
      data: [120, 190, 300, 500, 200],
      backgroundColor: [
        "rgba(54, 162, 235, 0.6)",
        "rgba(255, 99, 132, 0.6)",
        "rgba(255, 206, 86, 0.6)",
        "rgba(75, 192, 192, 0.6)",
        "rgba(153, 102, 255, 0.6)",
      ],
      borderColor: "rgba(54, 162, 235, 1)",
      borderWidth: 1,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: { position: "top" },
    title: { display: true, text: "Monthly Sales Report" },
  },
};

const Dashboard = () => {
  const { isLoading, isError, users } = useContext(AppContext);

  // Search + Pagination state
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  // Filtered users by search term
  const filteredUsers = users.filter((user) => {
    const term = searchTerm.toLowerCase();
    return (
      user.name.toLowerCase().includes(term) ||
      user.username.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    );
  });

  //  Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  //  Generate Users Per City Chart Data
  const getUsersPerCity = () => {
    const cityCount = {};

    users.forEach((user) => {
      const city = user.address.city;
      cityCount[city] = (cityCount[city] || 0) + 1;
    });

    return {
      labels: Object.keys(cityCount),
      datasets: [
        {
          label: "Users per City",
          data: Object.values(cityCount),
          backgroundColor: "rgba(54, 162, 235, 0.6)",
          borderColor: "rgba(54, 162, 235, 1)",
          borderWidth: 1,
        },
      ],
    };
  };

  const usersPerCityData = getUsersPerCity();

  return (
    <div className="wrapper">
      <div className="content-wrapper">
        <section className="content-header">
          <div className="container-fluid">
            <h1>Dashboard</h1>
          </div>
        </section>

        <section className="content">
          <div className="container-fluid">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "30px",
              }}>
              <div className="chart-box bg-white p-3 rounded shadow-sm">
                <h5 className="text-center">Pie Chart</h5>
                <Pie data={data} options={options} />
              </div>

              <div className="chart-box bg-white p-3 rounded shadow-sm">
                <h5 className="text-center">Doughnut Chart</h5>
                <Doughnut data={data} options={options} />
              </div>

              <div className="chart-box bg-white p-3 rounded shadow-sm">
                <h5 className="text-center">Users Per City</h5>
                <Bar data={usersPerCityData} options={{ responsive: true }} />
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-12">
                <div className="card shadow-sm">
                  <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">User Details</h5>
                    <div className="d-flex align-items-center ml-auto">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search user..."
                        value={searchTerm}
                        onChange={(e) => {
                          setSearchTerm(e.target.value);
                          setCurrentPage(1);
                        }}
                        style={{ width: "200px" }}
                      />
                      <button className="btn btn-light btn-sm ml-2">
                        <i className="fas fa-search"></i>
                      </button>
                    </div>
                  </div>
                  <div className="card-body">
                    {isLoading && <p>Loading users...</p>}
                    {isError && (
                      <p className="text-danger">Failed to fetch users.</p>
                    )}
                    {!isLoading && !isError && (
                      <div className="table-responsive">
                        <table className="table table-bordered table-hover table-striped">
                          <thead className="thead-dark">
                            <tr>
                              <th>#</th>
                              <th>Name</th>
                              <th>User Name</th>
                              <th>Email</th>
                              <th>Phone</th>
                              <th>Address</th>
                              <th>Website</th>
                              <th>Company</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentUsers.map((user) => (
                              <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.address.city}</td>
                                <td>{user.website}</td>
                                <td>{user.company?.name}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                  <div className="d-flex justify-content-end mt-3">
                    <nav>
                      <ul className="pagination mb-0">
                        <li
                          className={`page-item ${
                            currentPage === 1 ? "disabled" : ""
                          }`}>
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage - 1)}>
                            Previous
                          </button>
                        </li>

                        {Array.from({ length: totalPages }, (_, index) => (
                          <li
                            key={index}
                            className={`page-item ${
                              currentPage === index + 1 ? "active" : ""
                            }`}>
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(index + 1)}>
                              {index + 1}
                            </button>
                          </li>
                        ))}

                        <li
                          className={`page-item ${
                            currentPage === totalPages ? "disabled" : ""
                          }`}>
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage + 1)}>
                            Next
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
