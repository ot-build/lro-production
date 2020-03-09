import React, { Component } from 'react';
import Layout from "Components/Layout"
import Prismic from 'prismic-javascript';
import styled from "styled-components";
import BlocText from "Components/TitleTextButton"

import Slider from "Components/BottomTextSlider/Slider"

import ImageBlocText from "Components/ImageBlocText55"
import ImageBlocText1 from "Components/ImageBlocText"
import GreenSection from "Components/HomePage/Sections/Section2"
import UnderlinedBlocText from "Components/UnderlinedTitleTextButton"


class Maison extends Component {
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
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_maison'));

        const Section1Data = await response.results[0] && response.results[0].data.body[0];
        const Section2Data = await response.results[0] && response.results[0].data.body[1];
        const Section3Data = await response.results[0] && response.results[0].data.body[2];
        const Section4Data = await response.results[0] && response.results[0].data.body[3];
        const Section5Data = await response.results[0] && response.results[0].data.body[4];
        const Section6Data = await response.results[0] && response.results[0].data.body[5];
        const Section7Data = await response.results[0] && response.results[0].data.body[6];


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
            Section4Data,
            Section5Data,
            Section6Data,
            Section7Data,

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
        const { Section1Data, Section2Data, Section3Data, Section4Data, Section5Data, Section6Data, Section7Data } = this.props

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

                            <Slider data={Section2Data} />

                            <Section3>
                                <ImageBlocText1
                                    zindex="0"
                                    image={this.state.displayMobile ? Section3Data.primary.section3_image_mobile.url : Section3Data.primary.section3_image.url}
                                    title={Section3Data.primary.section3_title[0].text}
                                    paragraph={Section3Data.primary.section3_description[0].text}
                                />
                            </Section3>

                            <GreenSection data={Section4Data} />

                            <Section5>
                                <ImageBlocText
                                    zindex="0"
                                    titleColor="#feb523"
                                    image={Section5Data.primary.section5_image.url}
                                    title={Section5Data.primary.section5_title[0].text}
                                    paragraph={Section5Data.primary.section5_description[0].text}
                                />
                            </Section5>

                            <Section6>
                                <BlocText
                                    title={Section6Data.primary.section6_title[0].text}
                                    paragraph={Section6Data.primary.section6_description[0].text}
                                    align="center"
                                />
                            </Section6>

                            <LargeImage src={this.state.displayMobile ? Section6Data.primary.section6_image_mobile.url : Section6Data.primary.section6_image.url}
                                alt={Section5Data.primary.section5_image.alt} />

                            <Section7>
                                <UnderlinedBlocText
                                    subtitle={Section7Data.primary.section7_subtitle[0].text}
                                    title={Section7Data.primary.section7_title[0].text}
                                    paragraph={Section7Data.primary.section7_description[0].text}
                                    button={Section7Data.primary.section7_button[0].text}
                                    href={Section7Data.primary.section7_button_href[0].text}
                                    align="center"
                                />
                            </Section7>

                        </PageWrapper>
                    </PageContainer>


                </Layout>
            </React.Fragment>

        );
    }
}

export default Maison;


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
    width: 100%;
}
`
const Section3 = styled.section`
width: 100%;
padding: 17% 0 5% 0;
display: flex;
justify-content: center;
align-items: center;
background-image: url('/static/images/Beige_background-min.png');
background-position: cover;
`

const Section5 = styled.section`
width: 100%;
padding: 5%;
display: flex;
justify-content: center;
align-items: center;
background-image: url('/static/images/Beige_background-min.png');
background-position: cover;
`

const Section6 = styled.section`
width: 50%;
display: flex;
justify-content: center;
align-items: center;
@media (max-width: 768px){
width: 100%;
}
`

const LargeImage = styled.img`
width: 100vw;
`

const Section7 = styled.section`
width: 100%;
display: flex;
@media (max-width: 768px){
    flex-direction: column;
    height: auto;
}
`
