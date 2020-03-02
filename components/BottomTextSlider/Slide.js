import React, { Component } from 'react';
import styled from "styled-components"
import Link from "next/link"

class ImageSlide extends Component {
  constructor(props) {
    super(props);
    this.state = {
      displayMobile: false,
    };
  }
  componentDidMount() {
    window.addEventListener("resize", this.resize.bind(this));
    this.resize();
  }

  resize() {
    this.setState({ displayMobile: window.innerWidth <= 760 });
  }
  render() {
    return (
      <React.Fragment>
        <div className="bottom-text-slide">
          <img style={{ display: 'block', width: '100%', height: '100%' }} src={this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image} alt={this.props.content.image_alt} />
          <SlideOverlay>
            <Title>{this.props.content.title}</Title>
            <Paragraph>{this.props.content.description}</Paragraph>
            {this.props.content.button &&
              <Link href={this.props.content.button_href}><a style={{ marginTop: "30px" }} className="btn">{this.props.content.button}</a></Link>}
            {/* <DecorationImage src="/static/images/HomePage/Section3/Homepage_section3_img_sectiondecoration.png" /> */}
          </SlideOverlay>
        </div>
      </React.Fragment>
    )
  }
}
export default ImageSlide;

const SlideOverlay = styled.div`
width: 60%;
margin: auto 15%;
padding: 5%;
position: absolute;
left: 0;
right: 0;
bottom: -20%;
display: flex;
flex-direction: column;
justify-content: space-evenly;
align-items: center;
background-color: white;
@media (max-width: 768px){
  position: relative;
  width: 90%;
  margin: 5%;
  padding: 0;
  padding-bottom: 10%;
  margin-top: -10%;
}
`
const Title = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 43px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
text-align: center;
color: var(--mango);
@media (max-width: 768px){
  width: 90%;
  margin: 5%;
  padding: 0;
white-space: pre-wrap;
}
`
const Paragraph = styled.p`
width: 50%;
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.29;
letter-spacing: normal;
text-align: center;
color: var(--dark-grey);
white-space: pre-wrap;
@media (max-width: 768px){
  width: 90%;
  margin: 5%;
  padding: 0;
}
`
const DecorationImage = styled.img`
position: absolute;
bottom: -23px;
`