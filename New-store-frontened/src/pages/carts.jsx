import React, { useEffect, useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Form,
  Table,
  Pagination,
  Badge,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]); // store customer list
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/user/all");
      if (!response.ok) {
        throw new Error("Failed to fetch customers");
      }
      const data = await response.json();
      setCustomers(data.data); // save to state
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

    // pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = customers.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(customers.length / recordsPerPage);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar
        expand="lg"
        className="shadow-sm"
        style={{ background: "linear-gradient(to right, #f4f6fb, #fbdada)" }}
      >
        <Container>
          <Navbar.Brand>Admin Portal</Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
              <Nav.Link>Dashboard</Nav.Link>
              <Nav.Link>Staff</Nav.Link>
              <Nav.Link active>Customer</Nav.Link>
              <Nav.Link>Products</Nav.Link>
            </Nav>
            <Nav className="d-flex align-items-center gap-3">
              <Nav.Link>
                <span role="img" aria-label="bell">
                  🔔
                </span>{" "}
              
              </Nav.Link>
              <Button variant="outline-dark">Log Out</Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="my-4">
        <h3 className="mb-4">Customer List</h3>

        <div className="p-3 bg-white rounded shadow-sm">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
            <h5 className="mb-2">Manage Customer</h5>
            <div className="d-flex gap-2">
              <Form.Control type="text" placeholder="Search" />
              <Button variant="dark">  + Add New Customer</Button>
            </div>
          </div>

          {/* Table */}
          <Table hover bordered responsive className="mb-3">
            <thead className="table-light">
              <tr>
                <th>Sl.No</th>
                <th>User Code</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="7" className="text-center">
                    Loading...
                  </td>
                </tr>
              )}
              {error && (
                <tr>
                  <td colSpan="7" className="text-center text-danger">
                    {error}
                  </td>
                </tr>
              )}
              {!loading && customers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    📄 No Records Found.
                  </td>
                </tr>
              )}
              {!loading &&
                customers?.length > 0 &&
                customers.map((cust, index) => (
                  <tr key={cust.id || index}>
                    <td>{index + 1}</td>
                    <td>{cust.userCode}</td>
                    <td>{cust?.name}</td>
                    <td>{cust?.email}</td>
                    <td>{cust?.phone}</td>
                    <td>
                      {cust.createdAt
                        ? new Date(cust?.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>
                      <Button size="sm" variant="outline-primary">
                        Edit
                      </Button>{" "}
                      <Button size="sm" variant="outline-danger">
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>

          {/* Footer with pagination */}
         {/* Pagination Section */}
<div className="d-flex justify-content-between align-items-center flex-wrap">
  {/* Records per page dropdown */}
  <div className="d-flex align-items-center gap-2">
    Record Per Page:
    <Form.Select
      size="sm"
      style={{ width: "80px" }}
      value={recordsPerPage}
      onChange={(e) => {
        setRecordsPerPage(Number(e.target.value));
        setCurrentPage(1); // reset to first page
      }}
    >
      <option value="10">10</option>
      <option value="20">20</option>
      <option value="50">50</option>
    </Form.Select>
  </div>

  {/* Pagination buttons */}
  <Pagination className="mb-0">
    <Pagination.Prev
      onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
      disabled={currentPage === 1}
    >
      « Previous
    </Pagination.Prev>

    {[...Array(totalPages).keys()].map((num) => (
      <Pagination.Item
        key={num + 1}
        active={num + 1 === currentPage}
        onClick={() => setCurrentPage(num + 1)}
      >
        {num + 1}
      </Pagination.Item>
    ))}

    <Pagination.Next
      onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
      disabled={currentPage === totalPages}
    >
      Next »
    </Pagination.Next>
  </Pagination>
</div>

        </div>
      </Container>
    </>
  );
};

export default CustomerList;
