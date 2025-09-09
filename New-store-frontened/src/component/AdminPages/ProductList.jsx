import React, { useEffect, useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Form,
  Table,
  Pagination,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
// import {  } from "./admincss/productList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/products/all/k");
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();

    

      setProducts(data?.message?.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  console.log(products,"product")

  // pagination calculations
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = products.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(products.length / recordsPerPage);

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
              <Nav.Link>Customer</Nav.Link>
              <Nav.Link active>Products</Nav.Link>
            </Nav>
            <Nav className="d-flex align-items-center gap-3">
              <Button variant="outline-dark">Log Out</Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="my-4">
        <h3 className="mb-4">Product List</h3>

        <div className="p-3 bg-white rounded shadow-sm">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
            <h5 className="mb-2">Manage Products</h5>
            <div className="d-flex gap-2">
              <Form.Control type="text" placeholder="Search" />
              <Button variant="dark">+ Add New Product</Button>
            </div>
          </div>

          {/* Table */}
          <Table hover bordered responsive className="mb-3">
            <thead className="table-light">
              <tr>
                <th>Sl.No</th>
                <th>Product Name</th>
                <th>Brand</th>
                <th>Product Type</th>
                <th>Gender</th>
                <th>Product Price</th>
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
              {!loading && currentRecords.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    📦 No Products Found.
                  </td>
                </tr>
              )}
              {!loading &&
                products.map((prod, index) => (
                  <tr key={prod._id || index}>
                    <td>{indexOfFirstRecord + index + 1}</td>
                    <td>{prod.productName}</td>
                    <td>{prod.brand || "-"}</td>
                    <td>{prod.productType || "-"}</td>
                    <td>{prod.gender || "-"}</td>
                    <td>₹{prod.productPrice?.toLocaleString("en-IN")}</td>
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

          {/* Pagination Footer */}
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            {/* Records per page */}
            <div className="d-flex align-items-center gap-2">
              Records per page:
              <Form.Select
                size="sm"
                style={{ width: "80px" }}
                value={recordsPerPage}
                onChange={(e) => {
                  setRecordsPerPage(Number(e.target.value));
                  setCurrentPage(1);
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
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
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

export default ProductList;
