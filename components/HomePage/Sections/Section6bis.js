import React, { Component } from 'react';
import styled from "styled-components"
import Slider from "Components/EquipeSlider/Slider"
import MobileSlider from "Components/EquipeSlider/MobileSlider"

class Section6 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            displayMobile: false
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
        // const { data } = this.props;
        const { displayMobile } = this.state;

        const data = {
            items: [
                {
                    item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide01.png',
                },
                {
                    item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide02.png',
                },
                {
                    item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide03.png',
                },
                {
                    item_image: '/static/images/Equipe/Homepage_equipe_slider_img_slide04.png',
                },
            ]
        }

        const Mobiledata = {
            items: [
                {
                    item_image: '/static/images/Equipe/Mobile/slide01-elodie.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide02-erwan.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide03-jeremie.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide04-claire.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide05-gael.png',
                },                
                {
                    item_image: '/static/images/Equipe/Mobile/slide06-julie.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide07-katia.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide08-hugo.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide09-justine.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide10-pauline.png',
                },
                {
                    item_image: '/static/images/Equipe/Mobile/slide11-éléonore.png',
                }               
            ]
        }

        return (
            <Section>
                <Wrapper>
                    <TitleContainer>
                        <Subtitle>Une Équipe de</Subtitle>
                        <UnderlinedTitle>CHOC</UnderlinedTitle>
                    </TitleContainer>

                    {displayMobile ? <MobileSlider data={Mobiledata} /> : <Slider data={data} />}
                    {/* <MobileSlider data={Mobiledata} /> */}


                </Wrapper>
            </Section>
        );
    }
}

export default Section6;

const Section = styled.div`
width: 100vw;
height: 900px;
background-color: #f2f2ed;
position: relative;
overflow: visible;
@media (max-width: 1440px){
height: 900px;
padding-top: 50px;
}
`
const Wrapper = styled.div`
width: 100%;
height: 100%;
display: flex;
flex-direction: column;
justify-content: space-between;
padding-top: 5%;
background-image: url('/static/images/Beige_background-min.png');
background-size: cover;
`

const TitleContainer = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;`

const Subtitle = styled.h3`
margin-top: 0;
text-align: center;
@media (max-width: 768px){
    line-height: 1.2;
}
`

const UnderlinedTitle = styled.h2`
margin: 0;
font-family: GTSectraDisplayTrial-Super;
font-size: 100px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 0.57;
letter-spacing: normal;
color: var(--pastel-red);
text-align: center;
padding-bottom: 20px;
/* border-bottom: 40px solid; */
/* border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40; */
@media (max-width: 768px){
    line-height: 1.2;
}
`