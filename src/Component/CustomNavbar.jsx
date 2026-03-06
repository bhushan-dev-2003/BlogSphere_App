import React, { useContext, useEffect, useState } from "react";
import { NavLink as ReactLink, useNavigate } from "react-router-dom";
 import {
  Navbar,
  NavbarBrand,
  NavbarToggler,
  Collapse,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from "reactstrap";
import { doLogout, getLoginUserDetails, isLoggedin } from "../Auth/index";
import userContext from "../context/userContext";

function CustomNavbar() {

  const userContextData=useContext(userContext)

  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [login, setLogin] = useState(false);
  const [user, setUser] = useState(null);

  const toggle = () => setIsOpen(!isOpen);

  // ✅ Run only once
  useEffect(() => {
    const loggedIn = isLoggedin();
    setLogin(loggedIn);

    if (loggedIn) {
      const loginUser = getLoginUserDetails();
      setUser(loginUser);
    }
  }, []);

  const logout = () => {
    doLogout(() => {
      setLogin(false);
      setUser(null);
      userContextData.setUser({
        data:null,
        login:false
      })
      navigate("/");
    });
  };

  return (
    <Navbar color="dark" dark expand="md" className="px-5">

      <NavbarBrand tag={ReactLink} to="/">
        BlogSphere
      </NavbarBrand>

      <NavbarToggler onClick={toggle} />

      <Collapse isOpen={isOpen} navbar>

        {/* Left side */}
        <Nav className="me-auto" navbar>

          <NavItem>
            <NavLink tag={ReactLink} to="/">
              News Feed
            </NavLink>
          </NavItem>

          <NavItem>
            <NavLink tag={ReactLink} to="/about">
              About
            </NavLink>
          </NavItem>

          <NavItem>
            <NavLink tag={ReactLink} to="/service">
              Services
            </NavLink>
          </NavItem>

          <UncontrolledDropdown nav inNavbar>
            <DropdownToggle nav caret>
              More
            </DropdownToggle>

            <DropdownMenu end>
              <DropdownItem tag={ReactLink} to="/contact">
                Contact Us
              </DropdownItem>
              <DropdownItem divider />
              <DropdownItem>Reset</DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>

        </Nav>

        {/* Right side */}
        <Nav navbar>

          {login ? (
            <>
              <NavItem>
                {/* //id ko pass karne ke liye aishe url ka use kiya jata hai */}

                <NavLink tag={ReactLink} to={`/user/profile-info/${user.id}`}>
                  Profile Info
                </NavLink>
              </NavItem>

              <NavItem>
                {/* ✅ FIXED HERE */}
                <NavLink tag={ReactLink} to="/user/dashboard">
                  {user?.name}
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink onClick={logout} style={{ cursor: "pointer" }}>
                  Logout
                </NavLink>
              </NavItem>
            </>
          ) : (
            <>
              <NavItem>
                <NavLink tag={ReactLink} to="/login">
                  Login
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink tag={ReactLink} to="/signin">
                  Sign Up
                </NavLink>
              </NavItem>
            </>
          )}

        </Nav>

      </Collapse>

    </Navbar>
  );
}

export default CustomNavbar;