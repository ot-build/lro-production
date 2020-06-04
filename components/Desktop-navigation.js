import React, { Component } from 'react';
import posed from 'react-pose';
import Link from "next/link";
import styled from "styled-components"

const Navbar = posed.nav({
  open: {
    delayChildren: 1000,
    staggerChildren: 100,
  },
  closed: { delay: 300 }
});
const Item = posed.li({
  open: { opacity: 1 },
  closed: { opacity: 0 }
});

class Navigation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      openDropdown: "",
    };
    this.openSelectedDropdown = this.openSelectedDropdown.bind(this);
    this.closeSelectedDropdown = this.closeSelectedDropdown.bind(this);
  }

  componentDidMount() {
    setTimeout(this.animate, 100);
  }

  animate = () => this.setState({ isOpen: !this.state.isOpen });

  closeSelectedDropdown() {
    this.setState({ openDropdown: "" });
  }

  openSelectedDropdown(e) {
    e.preventDefault();
    const openDropdown = e.target.id;
    this.setState({ openDropdown });
  }

  render() {
    const { isOpen } = this.state;

    return (
      <React.Fragment>
        <MyNav pose={isOpen ? 'open' : 'closed'}>
          <HalfNav>
            <OneLink>
              <Link prefetch href="/marques"><OneLinkA>Marques</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <div className="one-dropdown-link">
                <Link href="/lunettes"><OneLinkA id="openLunettes" onMouseEnter={this.openSelectedDropdown} className="one-link" >Lunettes</OneLinkA></Link>
                <div id="openLunettes" className={this.state.openDropdown === "openLunettes" ? "active-dropdown-link-container" : "dropdown-link-container"} onMouseLeave={this.closeSelectedDropdown} >
                  <div className="triangle" ></div>
                  <Link prefetch href="/lunettes-genre?type=Femme"><OneLinkA>Femmes</OneLinkA></Link>
                  <Link prefetch href="/lunettes-genre?type=Homme"><OneLinkA>Hommes</OneLinkA></Link>
                  <Link prefetch href="/lunettes-genre?type=Enfant"><OneLinkA>Enfants</OneLinkA></Link>
                  {/* <Link prefetch href="/lunettes-outlet"><OneLinkA>Ventes Privées</OneLinkA></Link> */}
                </div>
              </div>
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
              <img src="/static/images/Navbar_icon_logo.svg" alt="La Rochelle Optique logo" />
            </a>
          </Link>

          <HalfNavRight >
            <OneLink >
              <Link prefetch href="/equipe"><OneLinkA>L'équipe</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/services"><OneLinkA>Services</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <Link prefetch href="/blog"><OneLinkA>Blog</OneLinkA></Link>
            </OneLink>
            <OneLink>
              <div className="one-dropdown-link">
                <Link href="/nous-rejoindre"><OneLinkA id="openApropos" onMouseEnter={this.openSelectedDropdown} className="one-link" >À propos</OneLinkA></Link>
                <div id="openApropos" className={this.state.openDropdown === "openApropos" ? "active-dropdown-link-container" : "dropdown-link-container"} onMouseLeave={this.closeSelectedDropdown} >
                  <div className="triangle" ></div>
                  <Link prefetch href="/nous-rejoindre"><OneLinkA>Recrutement</OneLinkA></Link>
                  <Link prefetch href="/contact"><OneLinkA>Nous contacter</OneLinkA></Link>
                </div>
              </div>
            </OneLink>
            {/* <OneLink>
              <Link><OneLinkA style={{ opacity: "0" }}>Contact</OneLinkA></Link>
            </OneLink> */}
          </HalfNavRight>
        </MyNav>

        <style jsx global>
          {`            
          /* -----------------Dropdown Navbar-------------------------- */

          .active-dropdown-link-container {
              position: absolute;
              width: 250px;
              top: 35px;
              left: -108px;
              padding: 19%;
              display: flex;
              flex-direction: column;
              align-items: center;
              background-color: #f2f2ed;
              z-index: 2;
          }

          .active-dropdown-link-container a{
            margin: 5%;
          }
          
          .triangle {
              position: absolute;
              top: -15px;
              width: 0;
              height: 0;
              border-left: 15px solid transparent;
              border-right: 15px solid transparent;
              border-bottom: 15px solid #f2f2ed;
          }
          
          .dropdown-link-container {
              display: none;
          }
          
          .one-dropdown-link {
              cursor: pointer;
              position: relative;
              text-align: center;
              text-decoration: none;
              // font-family: 'Brandon-Grotesque';
              font-size: 17px;
              font-weight: normal;
              font-style: normal;
              font-stretch: normal;
              line-height: normal;
              letter-spacing: normal;
              text-align: center;
              color: rgba(36, 41, 48, 0.6);
          }

          .one-dropdown-link a{
            text-decoration: none;
          }

          
          .active-dropdown-link-container .one-link {
              margin: 5%;
          }

          @media (max-width: 768px){
            .summary-container{
              display: none;
            }
          }

          `}
        </style>
      </React.Fragment>
    );
  }
}

export default Navigation;

const MyNav = styled(Navbar)`
      width: 90%;
      padding: 0 5%;
      height: 174px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: all 0.7s;
      background-color: white;
  @media (max-width: 768px){
          display: none;
      }
    `
const OneLink = styled(Item)`
    cursor: pointer;
    list-style-type: none;
    opacity: 0;
    position: relative;
    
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
      :hover {
      color: #feb523;
    }
    `
const HalfNav = styled.div`
    width: 33%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    `

const HalfNavRight = styled.div`
    width: 35%;
    display: flex;
    justify-content: space-between;
    align-items: center;
`