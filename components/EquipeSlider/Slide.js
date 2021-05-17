import React, { Component } from 'react';
import styled from "styled-components"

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
        <div className="equipe-slide">
          {/* <img style={{ display: 'block', width: '100%', height: '100%' }} src={this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image} alt="slide" /> */}
          <img style={{ display: 'block', width: '100%', height: '100%' }} src={this.props.content.image} alt="slide" />
          {/* <SlideOverlay>
            <Title>{this.props.content.title}</Title>
            <Paragraph>{this.props.content.description}</Paragraph>
          </SlideOverlay> */}
        </div>
      </React.Fragment>
    )
  }
}
export default ImageSlide;

const SlideOverlay = styled.div`
position: absolute;
top: 0;
left: 0;
right: 0;
bottom: 0;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
@media (max-width: 768px){
justify-content: flex-start;

}
`
const Title = styled.h2`
margin-top: -10%;
text-align: center;
color: var(--mango);
@media (max-width: 768px){
margin-top: 10%;
white-space: pre-wrap;
width: 80%;
}
`
const Paragraph = styled.p`
width: 40%;
text-align: center;
color: #ffffff;
white-space: pre-wrap;
@media (max-width: 768px){
  width: 90%;
}
`
