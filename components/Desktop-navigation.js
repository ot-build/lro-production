import React, { Component } from 'react';

import Link from "next/link";
import styled from "styled-components"

class Navigation extends Component {
  constructor(props) {
    super(props);
    this.state = {
    };
  }


  render() {
    const { isOpen } = this.state;

    return (
      <React.Fragment>
        <MyNav>
          <HalfNav>
            <OneLink>
              <Link prefetch href="/marques"><OneLinkA>Marques</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/lunettes"><OneLinkA>Lunettes</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/verres"><OneLinkA>Verres</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/maison"><OneLinkA>La maison</OneLinkA></Link>
            </OneLink>
          </HalfNav>

          <Link prefetch href="/" >
            <a className="logo-home" >
              <img src="/static/images/Navbar_icon_logo.svg" alt="Regards Croisés" />
            </a>
          </Link>

          <HalfNav>
            <OneLink>
              <Link prefetch href="/equipe"><OneLinkA>L'équipe</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/services"><OneLinkA>Services</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/blog"><OneLinkA>Blog</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/contact"><OneLinkA>Contact</OneLinkA></Link>
            </OneLink>
          </HalfNav>
        </MyNav>
      </React.Fragment>
    );
  }
}


export default Navigation;

const MyNav = styled.nav`
  width: 90%;
  margin: 0 5%;
  height: 174px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.7s;
  @media (max-width: 768px){
    display: none;
  }
`

const OneLink = styled.div`
cursor: pointer;
`

const OneLinkA = styled.a`
  display: block;
  white-space: nowrap;
  text-decoration: none;
  font-family: Averta;
  font-size: 17px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
  color: var(--dark-grey);
`
const HalfNav = styled.div`
width: 33%;
display: flex;
justify-content: space-between;

`