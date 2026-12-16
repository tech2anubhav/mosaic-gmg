import React from "react";
import Logo from "../../Assets/svg/hoppar.svg";

function Header() {
  return (
    <header style={{ marginBottom: 50 }}>
      <div className="container">
        <a className="logo">
          <img src={Logo} alt="" loading="lazy" />
        </a>
        <ul className="menu">
          <li>
            <a className="active">
              <img src="svg/home.svg" alt="" loading="lazy" />
              PhotoBooth
            </a>
          </li>
          <li>
            <a>
              <img src="svg/rules.svg" alt="" loading="lazy" />
              AR PhotoBooth
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
export default Header;
