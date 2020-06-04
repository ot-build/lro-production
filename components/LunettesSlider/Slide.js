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
    const { displayMobile } = this.props;

    return (
      <React.Fragment>
        <div className="lunettes-slide">
          <SlideTitle>
            <Title style={{ opacity: this.props.shineYou ? "1" : 0 }} >{displayMobile ? this.props.content.prenom_mobile[0].text : this.props.content.prenom[0].text}</Title>
            <Paragraph style={{ opacity: this.props.shineYou ? "1" : 0 }} >{displayMobile ? this.props.content.marque_mobile[0].text : this.props.content.marque[0].text}</Paragraph>
          </SlideTitle>
          <div>
            <img
              style={{
                display: 'block',
                width: displayMobile ? "236px" : '100%',
                height: "auto",
                margin: 'auto'
              }}
              src={displayMobile ? this.props.content.imageMobile : this.props.content.image}
              alt="slide"
            />
          </div>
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
@media (max-width: 760px){
justify-content: center;
align-items: center;
}
`

const Title = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 20px;
font-weight: bold;
font-stretch: normal;
font-style: normal;
line-height: normal;
letter-spacing: 6.3px;
margin-right: -6.3px;
text-align: center;
color: var(--dark-blue-grey);
`

const Paragraph = styled(Item)`
width: 100%;
font-family: Averta;
font-size: 17px;
font-weight: normal;
font-stretch: normal;
font-style: normal;
line-height: 1;
letter-spacing: normal;
color: var(--dark-blue-grey);
text-align: center;
white-space: nowrap;
@media (max-width: 760px){
width: 100%;
}
`