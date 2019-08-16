import React, { Component } from 'react';
import Layout from "Components/Layout"
import Prismic from 'prismic-javascript';
import styled from "styled-components";
import BlocText from "Components/TitleTextButton"
import Slider from "Components/BottomTextSliderEquipe/Slider"
import GreenBloc from "Components/GreenParagraphLunettes"


class Equipe extends Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
        };
    }

    static async getInitialProps({ req, res, query }) {

        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_equipe'));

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

                            <Slider data={Section2Data} />

                            <Section2>
                                <GreenBloc
                                    zindex="0"
                                    image={Section3Data.primary.section3_image.url}
                                    title={Section3Data.primary.section3_title[0].text}
                                    button={Section3Data.primary.section3_button[0].text}
                                    href={Section3Data.primary.section3_button_href[0].text}
                                />
                            </Section2>
                        </PageWrapper>
                    </PageContainer>


                </Layout>
            </React.Fragment>

        );
    }
}

export default Equipe;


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
const Section2 = styled.section`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
`

