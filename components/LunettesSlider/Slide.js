import React, { Component } from 'react';
import styled from "styled-components"
import posed from 'react-pose';
import Link from "next/link";


const Item = posed.p({
  open: { y: 0 },
  closed: { y: "-100%" }
});

class ImageSlide extends Component {
  constructor(props) {
    super(props);
    this.state = {
    };
  }


  render() {
    const { isOpen } = this.props;

    return (
      <React.Fragment>
        <div className="lunettes-slide">
          <SlideTitle>
            <Title style={{ opacity: this.props.shineYou ? "1" : 0 }} >{this.props.content.prenom[0].text}</Title>
            <Paragraph style={{ opacity: this.props.shineYou ? "1" : 0 }} >{this.props.content.marque[0].text}</Paragraph>
          </SlideTitle>
          <img style={{ display: 'block', width: '101%' }} src={this.props.content.image} alt="slide" />
        </div>
      </React.Fragment>
    )
  }
}
export default ImageSlide;

const SlideTitle = styled.div`
display: flex;
flex-direction: column;
justify-content: space-evenly;
align-items: center;
background-color: transparent;
white-space: pre-line;
`

const Title = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 31px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.33;
letter-spacing: normal;
text-align: center;
color: var(--mango);
`

const Paragraph = styled(Item)`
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
`