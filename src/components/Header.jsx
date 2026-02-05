import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";
import Button from "react-bootstrap/Button";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Container } from "react-bootstrap";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header>
      <Navbar expand="lg" bg="primary" variant="dark" collapseOnSelect>
        <Container fluid>
          <Navbar.Brand as={Link} to="/">Project Management</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="me-auto my-2 my-lg-0">
              {isAuthenticated && (
                <>
                  <Nav.Link as={Link} to="/">Dashboard</Nav.Link>
                  {user?.role === "ADMIN" && (
                    <>
                      <Nav.Link as={Link} to="/project/create">Create Project</Nav.Link>
                      <Nav.Link as={Link} to="/users">Users</Nav.Link>
                      <Nav.Link as={Link} to="/user/create">Create User</Nav.Link>
                    </>
                  )}
                </>
              )}
            </Nav>
            {isAuthenticated && (
              <div className="d-flex align-items-center">
                <span className="text-white me-3">
                  Welcome, {user?.first_name || user?.username} ({user?.role})
                </span>
                <Button variant="outline-light" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;
