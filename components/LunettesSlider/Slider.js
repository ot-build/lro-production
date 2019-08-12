import React, { Component } from 'react';
import Slide from './Slide'
import Dots from './Dots';
import styled from "styled-components"
// import { url } from 'inspector';

export default class Slider extends Component {
  constructor(props) {
    super(props);

    this.state = {
      displayMobile: false,
      content: [],
      translateValue: 0,
      currentIndex: 0,
      doc: []
    }
  }

  goToZero = () => {
    this.setState({
      currentIndex: 0,
      translateValue: 0
    })
  }
  goToOne = () => {
    this.setState({
      currentIndex: 1,
      translateValue: -this.slideWidth()
    })
  }
  goToTwo = () => {
    this.setState({
      currentIndex: 2,
      translateValue: -2 * this.slideWidth()
    })
  }
  goToThree = () => {
    this.setState({
      currentIndex: 3,
      translateValue: -3 * this.slideWidth()
    })
  }

  goToFour = () => {
    this.setState({
      currentIndex: 4,
      translateValue: -4 * this.slideWidth()
    })
  }
  goToFive = () => {
    this.setState({
      currentIndex: 5,
      translateValue: -5 * this.slideWidth()
    })
  }

  goToPrevious = () => {
    if (this.state.currentIndex === 0)
      return;

    this.setState(prevState => ({
      currentIndex: prevState.currentIndex - 1,
      translateValue: prevState.translateValue + this.slideWidth()
    }))
  }

  goToNext = () => {
    if (this.state.currentIndex === this.state.content.length - 1) {
      return this.setState({
        currentIndex: 0,
        translateValue: 0
      })
    }

    // This will not run if we met the if condition above
    this.setState(prevState => ({
      currentIndex: prevState.currentIndex + 1,
      translateValue: prevState.translateValue - this.slideWidth()
    }));
  }


  slideWidth = () => {
    return document.querySelector('.lunettes-slide').clientWidth
  }
  resize() {
    this.setState({ displayMobile: window.innerWidth <= 760 });
  }



  componentDidMount() {
    window.addEventListener("resize", this.resize.bind(this));
    this.resize();
    // const content = this.props.data.items.map(el => {
    //   return (
    //     {
    //       image: el.item_image.url,
    //       title: el.item_title[0].text,
    //       description: el.item_description[0].text,
    //       button: el.item_button ? el.item_button[0].text : '',
    //       button_href: el.item_button_href ? el.item_button_href[0].text : ''
    //     }
    //   )
    // })
    const content = [
      {
        image: '/static/images/HomePage/Section6/monture1.png',
        marque: 'Mykita'
      },
      {
        image: '/static/images/HomePage/Section6/monture2.png',
        marque: 'Théo'
      },
    ]
    this.setState({ content });
  }


  render() {
    return (
      <TextSlider>
        <TextSliderWrapper
          style={{
            transform: `translateX(${this.state.translateValue}px)`,
            transition: 'transform ease-out 0.4s'
          }}>
          {
            this.state.content.map((oneContent, i) => (
              <Slide key={i} content={oneContent}
                displayMobile={this.state.displayMobile}
                currentIndex={this.state.currentIndex}
                goToOne={this.goToOne}
                goToTwo={this.goToTwo}
                goToThree={this.goToThree}
                goToZero={this.goToZero}
                goToFour={this.goToFour}
                goToFive={this.goToFive}
              />
            ))
          }
        </TextSliderWrapper>
        <div className="text-dots-container" >
          <Dots goToNext={this.goToNext}
            goToPrevious={this.goToPrevious} />
        </div>
        <style>
          {
            `            
            .lunettes-slide {
              position: relative;
              display: inline-block;
              width: 100%;
              position: relative;
              // margin-bottom: -5px;
            }                                                                                                                                                                                      
          `
          }
        </style>
      </TextSlider>
    );
  }
}

const TextSlider = styled.div`
  position: relative;
  width: 100%;
  margin: 0 auto;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
`
const TextSliderWrapper = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
`