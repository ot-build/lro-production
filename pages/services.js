import React, { Component } from 'react';
import Layout from "Components/Layout"
import Prismic from 'prismic-javascript';
import styled from "styled-components";
import BlocText from "Components/TitleTextButton"
import ImageBlocText from "Components/ImageBlocTextServices"
import UnderlinedBlocText from "Components/UnderlinedTitleTextButton"
import Plx from 'react-plx';

const parallaxRedAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: 350,
                property: 'translateY',
            },
        ],
    },
];
const parallaxBlueAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 100,
                endValue: -100,
                property: 'translateY',
            },
        ],
    },
];
const parallaxYellowAsset = [
    {
        start: 'self',
        duration: 800,
        properties: [
            {
                startValue: 0,
                endValue: -350,
                property: 'translateY',
            },
        ],
    },
];

class Services extends Component {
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
    static async getInitialProps({ req, res, query }) {
        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_services'));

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
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text}     >

                    <PageContainer>
                        <PageWrapper>
                            <Section1>
                                <BlocText title={Section1Data.primary.page_title[0].text}
                                    paragraph={Section1Data.primary.page_description[0].text}
                                    align="center"
                                />
                            </Section1>

                            <Section2>
                                <ImageBlocText
                                    zindex="1"
                                    image={this.state.displayMobile ? Section2Data.items[0].item_image_mobile.url : Section2Data.items[0].item_image.url}
                                    title={Section2Data.items[0].item_title[0].text}
                                    paragraph={Section2Data.items[0].item_description[0].text}
                                />
                                <ImageBlocText
                                    marginLeft={this.state.displayMobile ? "0" : "10%"}
                                    marginTop={this.state.displayMobile ? "0" : "-5%"}
                                    zindex="2"
                                    image={this.state.displayMobile ? Section2Data.items[1].item_image_mobile.url : Section2Data.items[1].item_image.url}
                                    title={Section2Data.items[1].item_title[0].text}
                                    paragraph={Section2Data.items[1].item_description[0].text}
                                />
                                <ImageBlocText
                                    marginTop={this.state.displayMobile ? "0" : "-5%"}
                                    zindex="3"
                                    image={this.state.displayMobile ? Section2Data.items[2].item_image_mobile.url : Section2Data.items[2].item_image.url}
                                    title={Section2Data.items[2].item_title[0].text}
                                    paragraph={Section2Data.items[2].item_description[0].text}
                                />
                                <ImageBlocText
                                    marginLeft={this.state.displayMobile ? "0" : "10%"}
                                    marginTop={this.state.displayMobile ? "0" : "-5%"}
                                    zindex="4"
                                    image={this.state.displayMobile ? Section2Data.items[3].item_image_mobile.url : Section2Data.items[3].item_image.url}
                                    title={Section2Data.items[3].item_title[0].text}
                                    paragraph={Section2Data.items[3].item_description[0].text}
                                />
                                <Plx className='Services-RedAsset' parallaxData={parallaxRedAsset}>
                                    <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxsquare.svg' />
                                </Plx>
                                <Plx className='Services-BlueAsset' parallaxData={parallaxBlueAsset}>
                                    <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxcircle.svg' />
                                </Plx>
                                <Plx className='Services-YellowAsset' parallaxData={parallaxYellowAsset}>
                                    <ImageAsset src='/static/images/HomePage/Section2/Homepage_section2_icon_parallaxtriangle.svg' />
                                </Plx>
                            </Section2>

                            <Section3>
                                <UnderlinedBlocText
                                    subtitle={Section3Data.primary.section3_subtitle[0].text}
                                    title={Section3Data.primary.section3_title[0].text}
                                    paragraph={Section3Data.primary.section3_description[0].text}
                                    button={Section3Data.primary.section3_button[0].text}
                                    href={Section3Data.primary.section3_button_href[0].text}
                                    align="center"
                                />
                            </Section3>

                        </PageWrapper>
                    </PageContainer>

                    <style jsx global>
                        {`                                               
                        .Services-RedAsset {
                            position: absolute;
                            top: 30%;
                            right: 200px;
                        }
                        .Services-BlueAsset{
                            position: absolute;
                            top: 0;
                            right: 0;
                        }
                        .Services-YellowAsset{
                            position: absolute;
                            bottom: 0;
                            right: 0;
                        } 
                        @media (max-width: 768px){
                            .Services-RedAsset {
                                display: none;
                            }
                            .Services-BlueAsset {
                                display: none;
                            }
                            .Services-YellowAsset{
                               display: none;
                            }  
                        }
                        
                        `}
                    </style>
                </Layout>
            </React.Fragment>

        );
    }
}

export default Services;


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
const Section1 = styled.section`
width: 50%;
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
    width: 90%;
    margin: 5% 10%;
}
`
const Section2 = styled.section`
position: relative;
width: 100%;
padding: 10% 0;
display: flex;
justify-content: space-around;
align-items: center;
flex-direction: column;
background-image: url('/static/images/Beige_background-min.png');
background-position: cover;
@media (max-width: 768px){
    padding: 0;
}
`
const ImageAsset = styled.img``

const Section3 = styled.section`
width: 100%;
display: flex;
@media (max-width: 768px){
    flex-direction: column;
    height: auto;
}
`
