import React from 'react';

import Link from "next/link"

// 

const SlideDrawer = props => {
  let drawerClasses = 'side-drawer';
  if (props.show) {
    drawerClasses = 'side-drawer open';
  }
  return (
    <nav className={drawerClasses}>
      <img onClick={props.click} src="static/images/close.svg" alt="close logo" />
      <img className="sidedrawer-tache-background" src="/static/images/HomePage/Mobile/Homepage_herosection_img_leftplant_mobile.png" alt="tache background" />
      <ul>
        <div style={{ height: "90px", width: "100%", backgroundColor: 'white', marginBottom: "10%" }}>
          <Link prefetch href="/" >
            <img style={{ position: 'absolute', left: '20px', top: '20px', width: "70px" }} onClick={props.click} src="/static/images/Navbar_icon_logo.svg" alt="close logo" />
          </Link>
        </div>
        <li> <Link prefetch href="/marques"><a onClick={props.click}>Marques</a></Link></li>
        <li> <Link prefetch href="/lunettes"><a onClick={props.click} >Lunettes</a></Link></li>
        <li> <Link prefetch href="/verres"><a onClick={props.click} >Verres</a></Link> </li>
        <li> <Link prefetch href="/maison"><a onClick={props.click} >La maison</a></Link></li>
        <li> <Link prefetch href="/equipe"><a onClick={props.click} >L'équipe</a></Link></li>
        <li> <Link prefetch href="/services"><a onClick={props.click} >Services</a></Link> </li>
        <li> <Link prefetch href="/blog"><a onClick={props.click} >Blog</a></Link></li>
        <li> <Link prefetch href="/contact"><a onClick={props.click} >Contact</a></Link></li>
      </ul >
      <style global jsx>
        {`
         .side-drawer {
          height: 100%;
          background: #f2f2ed;
          position: fixed;
          top: 0;
          right: 0;
          width: 0;
          height: 100vh;
          z-index: 9999;
          transform: translateX(100%);
          transition: all 1s ease;
        }
        
        .side-drawer.open {
          transform: translateX(0);
          width: 100vw;
        }
        
        .side-drawer ul {
          display: none;
        }

        .side-drawer.open ul {
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: all 1s ease;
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
        
        .side-drawer.open ul li {
          list-style-type: none;
        }
        
        .side-drawer.open ul a {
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
};

export default SlideDrawer;