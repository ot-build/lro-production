import React from 'react';

import Link from "next/link"


class SlideDrawer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      openDropdown: "",
    }
    // this.openSelectedDropdown = this.openSelectedDropdown.bind(this);
    // this.closeSelectedDropdown = this.closeSelectedDropdown.bind(this);
    this.toggleDropdown = this.toggleDropdown.bind(this);
  }

  toggleDropdown(e) {
    e.preventDefault();
    const openDropdown = e.target.id;
    console.log("opendropdown:", e.target)
    if (this.state.openDropdown !== openDropdown) {
      this.setState({ openDropdown });
    }
    else {
      this.setState({ openDropdown: "" });

    }
  }

  render() {

    let drawerClasses = 'side-drawer';
    if (this.props.show) {
      drawerClasses = 'side-drawer open';
    }
    return (
      <nav className={drawerClasses}>
        <img onClick={this.props.click} src="static/images/close.svg" alt="close logo" />
        <img className="sidedrawer-tache-background" src="/static/images/HomePage/Mobile/Homepage_herosection_img_leftplant_mobile.png" alt="tache background" />
        <ul>
          <div style={{ height: "90px", width: "100%", backgroundColor: 'white', marginBottom: "10%" }}>
            <Link prefetch href="/" >
              <img style={{ position: 'absolute', left: '20px', top: '20px', width: "70px" }} onClick={this.props.click} src="/static/images/Navbar_icon_logo.svg" alt="close logo" />
            </Link>
          </div>
          <li> <Link prefetch href="/marques"><a onClick={this.props.click}>Marques</a></Link></li>
          <li id="openLunettes" className="principal-link" onClick={this.toggleDropdown} >Lunettes</li>
          <div className={this.state.openDropdown === "openLunettes" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container"}>
            <li><Link><a className="secondary-link" href={`lunettes-genre-mobile?type=${"Femme"}`}>Femme</a></Link></li>
            <li><Link><a className="secondary-link" href={`lunettes-genre-mobile?type=${"Homme"}`}>Homme</a></Link></li>
            <li><Link><a className="secondary-link" href={`lunettes-genre-mobile?type=${"Enfant"}`}>Enfant</a></Link></li>
            {/* <li><Link><a className="secondary-link" href={`lunettes-outlet-mobile`}>Ventes Privées</a></Link></li> */}
          </div>
          <li> <Link href="/verres"><a onClick={this.props.click} >Verres</a></Link> </li>
          <li> <Link href="/maison"><a onClick={this.props.click} >La maison</a></Link></li>
          <li> <Link href="/equipe"><a onClick={this.props.click} >L'équipe</a></Link></li>
          <li> <Link href="/services"><a onClick={this.props.click} >Services</a></Link> </li>

          <li id="openContact" className="principal-link" onClick={this.toggleDropdown} >À propos</li>
          <div className={this.state.openDropdown === "openContact" ? "mobile-active-dropdown-link-container" : "mobile-dropdown-link-container"}>
            <li><Link><a className="secondary-link" href="/nous-rejoindre">Recrutement</a></Link></li>
            <li><Link><a className="secondary-link" href="/contact">Contact</a></Link></li>
          </div>

          <li> <Link href="/blog"><a onClick={this.props.click} >Blog</a></Link></li>


          {/* <li style={{ display: 'flex', alignItems: 'center' }}>
            Panier
            <a onClick={this.props.click} href="#" className="snipcart-checkout cart-checkout-mobile">
              <img className='cart-mobile' src="/static/images/cart_icon.svg" alt="cart mobile" style={{ marginLeft: '10px' }} />
            </a>
          </li> */}
        </ul >
        <style global jsx>
          {`

          .mobile-active-dropdown-link-container {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .mobile-dropdown-link-container {
            display: none;
          }

// -----------------------------
         .side-drawer {
          height: 100%;
          background: #f2f2ed;
          position: fixed;
          top: 0;
          right: 0;
          width: 100vw;
          height: 100vh;
          z-index: 1003;
          transform: translateX(100%);
          transition: all 1s ease;
        }
        
        .side-drawer.open {
          transform: translateX(0);
        }
        
        .side-drawer ul, .side-drawer.open ul {
          display: flex;
          padding: 0;
          margin: 0;
          flex-direction: column;
          align-items: center;
        }
        
        .side-drawer img {
          display: none;
        }
        .side-drawer.open img {
          display: block;
          position: absolute;
          top: 30px;
          right: 20px;
        }

        .side-drawer.open .cart-mobile {
          display: block;
          position: relative;
          top: auto;
          right: auto;
        }

        .cart-checkout-mobile{
          display: flex;
          align-items: center;
        }
        
        .side-drawer ul li {
          list-style-type: none;
        }
        
        .side-drawer ul a, .side-drawer.open ul a, .principal-link {
          text-decoration: none;
          text-align: center;
          font-size: 25px;
          font-weight: 900;
          font-style: normal;
          font-stretch: normal;
          line-height: 2.2;
          letter-spacing: normal;
          text-align: center;
          color: var(--dark-blue-grey);
        }

        .side-drawer ul li , .side-drawer.open ul li {
          text-decoration: none;
          text-align: center;
          font-size: 25px;
          font-weight: 900;
          font-style: normal;
          font-stretch: normal;
          line-height: 2.2;
          letter-spacing: normal;
          text-align: center;
          color: var(--dark-blue-grey);
          margin-left: 10px;
        }

        .side-drawer ul .secondary-link, .side-drawer.open ul .secondary-link {
          text-decoration: none;
          text-align: center;
          font-size: 17px;
          font-weight: 900;
          font-style: normal;
          font-stretch: normal;
          line-height: 2.2;
          letter-spacing: normal;
          text-align: center;
          color: var(--dark-blue-grey);
        }

        
                                              
        .side-drawer.open ul .last-one:hover {
          color: white;
          border-bottom: 2px solid white;
        }
        
        .side-drawer.open .sidedrawer-tache-background{
          position: absolute;
          left: 0;
          bottom: 1O%;
          width: 148px;
        }                                     
         `}
        </style>
      </nav>
    );
  }
}
;

export default SlideDrawer;