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
    const Positions = this.props.elements.map((el, index) => {
      return <Position length={this.props.length} color={this.props.currentIndex == index ? 'white' : 'grey'} />
    })
    return (
      <React.Fragment>
        <div className="text-slide">
          <img style={{ display: 'block', width: '100%', height: '100%' }} src={this.state.displayMobile ? this.props.content.image_mobile : this.props.content.image} alt="slide" />
          <SlideOverlay>
            <Title>{this.props.content.title}</Title>
            <Paragraph>{this.props.content.description}</Paragraph>
            <Alink target="_blank" className="btn" href={this.props.content.href}>{this.props.content.button}</Alink>
            <SlidePositionContainer>
              {Positions}
            </SlidePositionContainer>
          </SlideOverlay>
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
}
`

const Paragraph = styled.p`
width: 40%;
text-align: center;
color: #ffffff;
white-space: pre-wrap;
@media (max-width: 768px){
  width: 80%;
}
`
const SlidePositionContainer = styled.div`
position: absolute;
bottom: 15%;
width: 30%;
display: flex;
justify-content: space-evenly;
@media (max-width: 768px){
  width: 100%;
bottom: 10%;

}
`
const Position = styled.div`
width: ${props => `calc(100% / (${props.length} + 1))`} ;
height: 2px;
margin: 0 2%;
background-color: ${ props => props.color};
@media(max-width: 768px) {
  /* width: ${props => `calc(100% / (${props.length} + 1))`} ; */
}
`

const Alink = styled.a`
margin-top: 3%;
color: white;
border: 2px solid white;
:hover {
  border: 2px solid var(--mango);
  background-color: var(--mango);
}
`