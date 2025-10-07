import React, { Component } from 'react';
import Link from "next/link";
import Head from "next/head";
import Navigation from "Components/Desktop-navigation";
import Toolbar from 'Components/myNavBar/Toolbar/Toolbar';
import SlideDrawer from 'Components/myNavBar/SlideDrawer/SlideDrawer';
import Backdrop from 'Components/myNavBar/Backdrop/Backdrop';
import AnnouncementBar from 'Components/AnnouncementBar';
import styled from "styled-components"
import GoogleTagManager from 'Components/_Abstract/TagManager'
import ScrollLocator from 'Components/_Abstract/TagManager-ScrollLocator'

import Router from 'next/router';
import { trackPageView } from 'Components/_Abstract/helpers';
// 
// GTM-ND5LH2S

class Layout extends Component {
  constructor(props) {
    super(props);
    this.state = {
      slideDrawerOpen: false,
      displayMobile: false,
    },
      this.layoutRef = React.createRef()

  }

  drawerToggleClickHandler = () => {
    this.setState((prevState) => {
      return { slideDrawerOpen: !prevState.slideDrawerOpen };
    });
  };

  backdropClickHandler = () => {
    this.setState({ slideDrawerOpen: false });
  };

  componentDidMount() {
    if (this.layoutRef.current.clientWidth <= 768) {
      this.setState({ displayMobile: true })
    }
    Router.onRouteChangeStart = url => {
      trackPageView(url);
    };
  }

  render() {
    let backdrop;
    let slideDrawer;
    if (this.state.slideDrawerOpen) {
      backdrop = <Backdrop click={this.backdropClickHandler} />
    }
    const { children, title, description, bannerImage,
      titleBorder, bannerImageLeft, bannerTitle,
      bannerSub, white, home, ogTitle,
      ogDescription, ogUrl, ogImage } = this.props;
    return (
      <React.Fragment>

        <Head>
          <ScrollLocator />
          <GoogleTagManager gtmId="GTM-ND5LH2S" />

          <title>{title}</title>
          <meta name="description" content={description} />
          {/* Facebook cards */}
          <meta property="og:title" content={ogTitle} />
          <meta property="og:description" content={ogDescription} />
          <meta property="og:image" content={ogImage && ogImage.url} />
          <meta property="og:image:alt" content={ogImage && ogImage.alt} />
          <meta property="og:url" content={ogUrl} />
        </Head>

        <AnnouncementBar />

        <header id="header" className="fixed-header" ref={this.layoutRef}>
          <div className="header-wrapper" >
            <Navigation />
            <LinkContainer>
              <Link href="tel:0546415880"><a style={{ padding: "10px 15px", fontSize: "13px" }} className="btn">05 46 41 58 80</a></Link>
            </LinkContainer>
            <Link prefetch href="/">
              <ImageLogo src="/static/images/Navbar_icon_logo.svg" alt="menu-icon" />
            </Link>
            <Toolbar drawerClickHandler={this.drawerToggleClickHandler} />
            <SlideDrawer show={this.state.slideDrawerOpen} click={this.backdropClickHandler} />
            {backdrop}
          </div>
        </header>
        <div className="header-banner-container" >
          <img className="banner-img-right"
            src={bannerImage ?
              this.state.displayMobile && bannerImage.mobile ?
                bannerImage.mobile.url :
                bannerImage.url
              : ""}
            alt={bannerImage ? bannerImage.alt : "banner image"} />
          <img className="banner-img-left" src={bannerImageLeft ?
            this.state.displayMobile && bannerImageLeft.mobile ?
              bannerImageLeft.mobile.url :
              bannerImageLeft.url :
            "/static/images/HomePage/Section1/Homepage_herosection_img_leftplant.png"}
            alt={bannerImageLeft ? bannerImageLeft.alt : "banner image"} />
          <div className="header-title-container">
            <h4>{bannerSub}</h4>
            <h1>{bannerTitle}</h1>
          </div>
        </div>

        {children}

        <Footer>
          <FooterMain>
            <LogoConatiner>
              <img src="/static/images/Navbar_icon_logo.svg" alt="logo La rochelle optique" />
            </LogoConatiner>
            <ListConatiner>
              <List>
                <ListTitle>Services</ListTitle>
                <Link href='/maison'>
                  <ListeElement>La maison</ListeElement>
                </Link>
                <Link href='/equipe'>
                  <ListeElement>L'équipe</ListeElement>
                </Link>
                <Link href='services'>
                  <ListeElement>Services</ListeElement>
                </Link>
                <Link href='/blog'>
                  <ListeElement>Blog</ListeElement>
                </Link>
                <Link href='/nous-rejoindre'>
                  <ListeElement>Recrutement</ListeElement>
                </Link>
                <Link href='/contact'>
                  <ListeElement>Nous contacter</ListeElement>
                </Link>
              </List>
              <List>
                <ListTitle>Produits</ListTitle>
                <Link href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Homme"}` : `lunettes-genre?type=${"Homme"}`}>
                  <ListeElement>Hommes</ListeElement>
                </Link>
                <Link href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Femme"}` : `lunettes-genre?type=${"Femme"}`}>
                  <ListeElement>Femmes</ListeElement>
                </Link>
                <Link href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Enfant"}` : `lunettes-genre?type=${"Enfant"}`}>
                  <ListeElement>Enfants</ListeElement>
                </Link>
                <Link href='/marques'>
                  <ListeElement>Marques</ListeElement>
                </Link>
                <Link href='/verres'>
                  <ListeElement>Verres</ListeElement>
                </Link>
              </List>
              <List>
                <ListTitle>Légal</ListTitle>
                {/* <Link href="/cgu">
                  <ListeElement>CGU</ListeElement>
                </Link> */}
                <Link href="/politique-de-confidentialite">
                  <ListeElement>Confidentialité</ListeElement>
                </Link>
                <Link href="/cookies">
                  <ListeElement>Cookies</ListeElement>
                </Link>
              </List>
            </ListConatiner>
          </FooterMain>
          <FooterBottom>
            <BottomText>© 2020 La Rochelle Optique • Tous droits réservés</BottomText>
            <BottomLogos>
              <a target='_blank' href="https://www.facebook.com/Larochelleoptique/">
                <img src="/static/images/Footer/Homepage_footersection_icon_facebook.png" alt="facebook logo" />
              </a>
              <a target='_blank' href="https://instagram.com/larochelleoptique?igshid=1pb9rz4jrduwg">
                <img src="/static/images/Footer/Homepage_footersection_icon_instagram.png" alt="instagram logo" />
              </a>
              {/* <img src="/static/images/Footer/Homepage_footersection_icon_twitter.png" alt="twitter logo" /> */}
            </BottomLogos>
          </FooterBottom>
        </Footer>


        <style global jsx>{`          
            body {
              background-color: transparent;
              margin: 0;
            }
                   
            header {
              display: block;
              width: 100vw;
              z-index: 2;
              transition: all 0.5s;
              background-color: #f2f2ed;
              margin-top: 84px;
            }
            
            @media (max-width: 768px) {
              header {
                margin-top: 0;
              }
            }

            .header-wrapper{
              width: 100%;
              margin: 0;
              background-color: #f2f2ed;
            }
                    
            .header-banner-container{
              display: ${ home ? 'none' : 'block'};
              height: 430px;
              background-color: ${ white ? 'white' : '#f2f2ed'};
              background-image: url('/static/images/Beige_background-min.png');
              background-position: cover;
              background-size: cover;
              width: 100vw;
              position: relative;
            }

            .header-banner-container .banner-img-right{
              position: absolute;
              right: 0;
              top: 0;
              width: 484px;
            }

            .header-banner-container .banner-img-left{
              position: absolute;
              left: 0;
              top: 0;
              width: 264px;
              height: 430px;
            }
            
            .header-title-container{
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
              width: 100%;
              height: 100%;
            }

            .header-title-container h1{
              margin: 0;
              font-family: Averta;
              font-size: 66px;
              font-weight: 900;
              font-style: normal;
              font-stretch: normal;
              line-height: 1.03;
              letter-spacing: normal;
              text-align: center;
              color: var(--dark-blue-grey);
              border-bottom: 40px solid;
              border-image: url(${titleBorder ? titleBorder : '/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg'}) 40;
            }

            .header-title-container h4{
              margin-top: 0;
              font-family: GTSectraDisplayTrial;
              font-size: 20px;
              font-weight: bold;
              font-style: normal;
              font-stretch: normal;
              line-height: normal;
              letter-spacing: 6.3px;
              text-align: center;
              color: var(--pastel-red);
            }
           
            .header-wrapper .btn{
              display: none;
            }



            @media (max-width: 768px){
               
              header .logo-home {
                padding-left: 0;
              }
              header .logo-home img {
                width: 150px;
              }

                .header-wrapper{
                  height: 90px;
                  background-color: white;
                  position: fixed;
                  top: 0;
                  left: 0;
                  z-index: 1000;
                  display: flex;
                  justify-content: flex-end;
                  align-items: center;
                }

              .header-title-container{
                justify-content: flex-start;
              }

              .header-title-container h4{
                margin-top: 60px;
              }

              .header-banner-container{
              margin-top: 90px;
              height: 475px;
              background-image: url('/static/images/background_mobile.png');
              background-size: cover;
              }


            .header-banner-container .banner-img-right{
              position: absolute;
              right: 0;
              top: 142px;
              width: 375px;
            }

            .header-banner-container .banner-img-left{
              display: none;
              position: absolute;
              left: 0;
              top: auto;
              bottom: 10%;
              width: 90px;
              height: auto;
            }


              .header-title-container h1{
                font-size: 45px;                
              }
  
              .header-title-container h4{
                font-size: 15px;                
              }


              .header-wrapper .btn{
                display: block;
                border: solid 1px var(--dark-blue-grey);
                color: var(--dark-blue-grey);
              }

              .header-wrapper .btn:hover{            
                color: white;
              }
              }

        `}
        </style>

      </React.Fragment>

    )
  }

}

export default Layout;

const Footer = styled.footer`
height: 450px;
width: 100vw;
display: flex;
flex-direction:column;
align-items: center;
justify-content: flex-end;
@media (max-width: 768px){
 height: auto;
}

`
const FooterMain = styled.div`
width: 70%;
padding: 0 15%;
height: 350px;
background-image: url('/static/images/Beige_background-min.png');
background-position: cover;
display: flex;
justify-content: space-between;
align-items: center;
@media (max-width: 768px){
  height: 640px;
  flex-direction: column;
  width: 100%;
justify-content: space-evenly;
}
`

const LogoConatiner = styled.div`
width: 40%;
@media (max-width: 768px){
  width: auto;
  flex-wrap: wrap;
}
`

const ListConatiner = styled.div`
width: 60%;
display: flex;
justify-content: space-between;
@media (max-width: 768px){
width: auto;
justify-content: flex-start;
  flex-wrap: wrap;
}
`
const List = styled.ul`
display: flex;
flex-direction: column;
@media (max-width: 768px){
  width: 45%;
  padding: 0;
  margin-left: 5%;
}
`

const ListTitle = styled.p`
margin-top: 0;
font-family: Averta;
  font-size: 17px;
  font-weight: bold;
  font-style: normal;
  font-stretch: normal;
  line-height: 1.24;
  letter-spacing: normal;
  color: var(--dark-grey);
`
const ListeElement = styled.a`
text-decoration: none;
  font-family: Averta;
  font-size: 17px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: 1.71;
  letter-spacing: normal;
  color: var(--dark-grey);
  list-style-type: none;
  cursor: pointer;
  `

const FooterBottom = styled.div`
height: 100px;
width: 70%;
display: flex;
justify-content: space-between;
align-items: center;
@media (max-width: 768px){
flex-direction: column;
height: 167px;
justify-content: space-evenly;
width: 80%;
}

`
const BottomText = styled.p`
  font-family: Averta;
  font-size: 13px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: 2.23;
  letter-spacing: normal;
  color: var(--dark-grey);
`
const BottomLogos = styled.div`
display: flex;
justify-content: space-between;
width: 20%;
@media (max-width: 768px){
width: 60%;
}
`

const ImageLogo = styled.img`
display: none;
@media (max-width: 768px){
display: block;
width: 70px;
position: absolute;
top: 20px;
left: 20px;
}
`

const LinkContainer = styled.div`
margin-left: 20%;
@media (max-width: 768px){
  margin-left: 0;
  margin-right: 55px;
  margin-top: -5px;
}
`