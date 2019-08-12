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
      <img className="sidedrawer-tache-background" src="/static/images/Footer/tache-backgroun.png" alt="tache background" />
      <ul>
        <h1>Menu.</h1>
        <li> <Link prefetch href="/marques"><a onClick={props.click}>Marques<div className="one-link-line-animation"></div></a></Link></li>
        <li> <Link prefetch href="/lunettes"><a onClick={props.click} >Lunettes<div className="one-link-line-animation"></div></a></Link></li>
        <li> <Link prefetch href="/verres"><a onClick={props.click} >Verres<div className="one-link-line-animation"></div></a></Link> </li>
        <li> <Link prefetch href="/apropos"><a onClick={props.click} >A propos<div className="one-link-line-animation"></div></a></Link></li>
        <li> <Link prefetch href="/services"><a onClick={props.click} >Services<div className="one-link-line-animation"></div></a></Link> </li>
        <li> <Link prefetch href="/contact"><a onClick={props.click} className="last-one" >Nous Contacter<div className="one-link-line-animation"></div></a></Link></li>
      </ul >
      <style global jsx>
        {`
         .side-drawer {
          height: 100%;
          background: #fef2e7;
          position: fixed;
          top: 0;
          left: 0;
          width: 0;
          height: 100vh;
          z-index: 9999;
          transform: translateX(-100%);
          transition: all 5s ease-in-out;
        }
        
        .side-drawer.open {
          transform: translateX(0);
          width: 80vw;
        }
        
        .side-drawer.open ul {
          padding: 0;
          margin: 0;
          margin-top: 5%;
          display: flex;
          flex-direction: column;
          align-items: center;
          /* position: relative; */
        }
        
        .side-drawer.open h1 {
          font-size: 70px;
          margin-bottom: 0;
          margin-top: 0%;
        }
        
        .side-drawer.open img {
          position: absolute;
          top: 20px;
          right: 20px;
        }
        
        .side-drawer.open ul li {
          list-style-type: none;
          margin: 2% 0;
        }
        
        .side-drawer.open ul a {
          text-decoration: none;
          text-align: center;
          font-family: 'GraphicM';
          font-size: 16px;
          font-style: normal;
          position: relative;
          color: black;
          opacity: 0.8;
        }
        
        .side-drawer.open ul .slidedrawer-active-link{
          opacity: 1;
        }
                
        
        .side-drawer.open ul a:hover {
          color: #a42a36;
        }
        
        .side-drawer.open ul .last-one {
        opacity: 1;
        font-weight: bold;
        background: #e16c52;
        padding: 10px 20px;
        color: white;
        }
        
        .side-drawer.open ul .last-one:hover {
          color: white;
          border-bottom: 2px solid white;
        }
        
        .side-drawer.open .sidedrawer-tache-background{
          position: absolute;
          left: 0;
          top: 80%;
          width: 148px;
        }
                              
        @media (max-width: 320px){
          .side-drawer.open h1 {
            font-size: 50px;
          }
        }
         `}
      </style>
    </nav>
  );
};

export default SlideDrawer;