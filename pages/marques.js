require('intersection-observer');
import React, { Component } from 'react';
import styled from "styled-components"
import Prismic from 'prismic-javascript';
import 'isomorphic-fetch'
import Link from "next/link"
import Layout from "Components/Layout"
import Wall1 from "Components/MarquesWallRotated"
import Wall2 from "Components/MarquesWall"
import Wall3 from "Components/MarquesWallThree"

import GreenBloc from "Components/GreenParagraphLunettes"


class Marques extends Component {
    constructor(props) {
        super(props)

        this.state = {
            marques: [],
            displayMobile: false,
            displayAll: false
        }
    }

    displayAll() {
        this.setState(prevState => ({
            displayAll: !prevState.displayAll
        }))
    }

    componentDidMount() {
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 768 });
    }


    static async getInitialProps({ req, res, query }) {
        const result = await fetch(`${process.env.API_URL}/all-marques`)
        const AllMarques = await result.json();

        const selection = await fetch(`${process.env.API_URL}/marques`)
        const SelectionMarques = await selection.json();

        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_marques'));

        const Section1Data = await response.results[0] && response.results[0].data.body[0];
        const Section2Data = await response.results[0] && response.results[0].data.body[1];
        const Section3Data = await response.results[0] && response.results[0].data.body[2];


        const TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
        const LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
        const LayoutImage = await response.results[0].data.layout_image && response.results[0].data.layout_image;
        const LayoutTitle = await response.results[0].data.layout_title && response.results[0].data.layout_title[0].text;
        const LayoutSubtitle = await response.results[0].data.layout_subtitle && response.results[0].data.layout_subtitle[0].text;

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        return {
            Section1Data,
            Section2Data,
            Section3Data,

            AllMarques,
            SelectionMarques,

            TitleBorder,
            LayoutImageLeft,
            LayoutImage,
            LayoutTitle,
            LayoutSubtitle,
            MetaTitle,
            MetaDescription,
            SocialCardData,
        }
    }


    render() {

        const { TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData } = this.props;
        const { Section1Data, Section2Data, Section3Data } = this.props
        const { SelectionMarques, AllMarques } = this.props;

        const marqueArray = SelectionMarques.map(oneMarque => {
            return (
                <Link prefetch href={`marques-details?product_id=${oneMarque.Numero}`}>
                    <ImageSelection src={oneMarque.ImageSelection[0].url} alt="slide" />
                </Link>
            )
        })

        const MobileMarquesArray = SelectionMarques.map(oneMarque => {
            return (
                <Link prefetch href={`marques-details?product_id=${oneMarque.Numero}`}>
                    <MobileMarquesImage src={oneMarque.ImageSelection[0].url} alt="slide" />
                </Link>

            )
        })

        const MobileAllMarquesArray = AllMarques.map(oneMarque => {
            return (
                // <Link prefetch href={`marques-details?product_id=${oneMarque.Numero}`}>
                <MobileMarquesImage src={oneMarque.ImageMarqueThumbnailMobile[0].url} alt="slide" />
                // </Link>
            )
        })



        return (


            <React.Fragment>

                <Layout
                    bannerSub={LayoutSubtitle}
                    bannerTitle={LayoutTitle}
                    bannerImage={LayoutImage}
                    bannerImageLeft={LayoutImageLeft}
                    titleBorder={TitleBorder.url}

                    title={MetaTitle}
                    description={MetaDescription}
                    ogTitle={SocialCardData.og_title && SocialCardData.og_title[0].text}
                    ogDescription={SocialCardData.og_description && SocialCardData.og_description[0].text}
                    ogImage={SocialCardData.og_image}
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text}    >


                    <PageContainer >
                        <PageWrapper>

                            <Section1>
                                <Section1Title>{Section1Data.primary.section1_title[0].text}</Section1Title>
                                {this.state.displayMobile ?
                                    <MobileMarquesSlider>
                                        {MobileMarquesArray}
                                    </MobileMarquesSlider>
                                    :
                                    <Section1CadreContainer>
                                        {marqueArray}
                                    </Section1CadreContainer>
                                }
                                <Section1AllMArquesTitle onClick={() => { this.displayAll() }}>{Section1Data.primary.section1_button[0].text}</Section1AllMArquesTitle>
                            </Section1>



                            <Section2 style={{ display: !this.state.displayAll ? "none" : "block" }}>
                                {this.state.displayMobile ?
                                    <MobileWrapper>
                                        <MobileParagraph>
                                            {Section2Data.primary.section2_description1[0].text}
                                        </MobileParagraph>
                                        <MobileMarquesSlider>
                                            {MobileAllMarquesArray.slice(0, 7)}
                                        </MobileMarquesSlider>
                                    </MobileWrapper>

                                    :
                                    <Wall1 rotate description={Section2Data.primary.section2_description1[0].text}
                                        items={AllMarques}
                                    />
                                }
                            </Section2>

                            <Section3 style={{ display: !this.state.displayAll ? "none" : "block" }} >
                                {this.state.displayMobile ?
                                    <MobileWrapper2>
                                        <MobileParagraph>
                                            {Section2Data.primary.section2_description2[0].text}
                                        </MobileParagraph>
                                        <MobileMarquesSlider>
                                            {MobileAllMarquesArray.slice(7)}
                                        </MobileMarquesSlider>
                                    </MobileWrapper2>
                                    :
                                    <Wall2 description={Section2Data.primary.section2_description2[0].text}
                                        items={AllMarques}
                                    />
                                }
                            </Section3>

                            <Section2 style={{ display: !this.state.displayAll ? "none" : "block" }}>
                                {this.state.displayMobile ?
                                    <MobileWrapper>
                                        <MobileParagraph>
                                            {Section2Data.primary.section2_description1[0].text}
                                        </MobileParagraph>
                                        <MobileMarquesSlider>
                                            {MobileAllMarquesArray.slice(13)}
                                        </MobileMarquesSlider>
                                    </MobileWrapper>

                                    :
                                    <Wall3 rotate description={Section2Data.primary.section2_description1[0].text}
                                        items={AllMarques}
                                    />
                                }
                            </Section2>


                            <Section4 style={{ display: !this.state.displayAll ? "none" : "block" }} >
                                <GreenBloc
                                    zindex="0"
                                    image={Section3Data.primary.section3_image.url}
                                    title={Section3Data.primary.section3_title[0].text}
                                    button={Section3Data.primary.section3_button[0].text}
                                    href={Section3Data.primary.section3_button_href[0].text}
                                />
                            </Section4>


                        </PageWrapper>


                    </PageContainer>

                </Layout>


            </React.Fragment>
        );
    }
}

export default Marques;

const ImageSelection = styled.img`
width: 223px;
height: 298px;
cursor: pointer;
`
const PageContainer = styled.div`
width: 100vw;
`
const PageWrapper = styled.div`
width: 100%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`
const Section1 = styled.div`
width: 100%;
height: 700px;
display: flex;
flex-direction: column;
justify-content: space-evenly;
align-items:center;
background-color: var(--dark-blue-grey);
`
const Section1Title = styled.h3`
font-size: 25px;
font-weight: bold;
font-style: normal;
font-stretch: normal;
line-height: 1.13;
letter-spacing: normal;
text-align: center;
color: #ffffff;
`
const Section1CadreContainer = styled.div`
width: 100%;
display: flex;
justify-content: space-evenly;
align-items: center;
`
const Section1Button = styled.div`
`

const Section1AllMArquesTitle = styled.p`
  font-family: Averta;
  font-size: 17px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: 1.06;
  letter-spacing: normal;
  color: #ffffff;
  border: 1px solid #ffffff;
  padding: 15px 10px;
  border-radius: 15px;
  cursor: pointer;
  &:hover {
    color: var(--dark-blue-grey);
    background-color: white; 
  }
`

const Section2 = styled.div`
width: 100%;
`
const Section3 = styled.div`
width: 100%;
`
const Section4 = styled.div`
width: 100%;
`


const MobileMarquesSlider = styled.section`
@media (max-width: 768px){
    /* margin-top: 10%; */
    width: 95%;
    padding-left: 5%;
    overflow-x: scroll;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
    white-space: nowrap;
    margin-left: 0%;
    justify-content: flex-start;
    padding-bottom: 10%;
}
    ::-webkit-scrollbar{
        width: 3px;
        height: 3px;
      }
    ::-webkit-scrollbar-thumb {
        background: var(--dark-grey);
    }
`

const MobileMarquesImage = styled.img`
@media (max-width: 768px){
    width: 65%;
    padding-right: 7%;
}
`

const MobileParagraph = styled.p`
width: 90%;
margin-left: 5%;
font-family: GTSectraDisplayTrial-Super;
font-size: 30px;
font-weight: normal;
font-style: normal;
font-stretch: normal;
line-height: 1.5;
letter-spacing: normal;
color: var(--dark-grey);
`
const MobileWrapper = styled.div`
padding: 10% 0;
`
const MobileWrapper2 = styled.div`
background-color: #f2f2ed;
padding: 10% 0;
`