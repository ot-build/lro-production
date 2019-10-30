import React, { Component } from 'react';
import styled from "styled-components";
import Link from "next/link";
import { RichText } from 'prismic-reactjs';
import Prismic from 'prismic-javascript';
import Layout from "Components/Layout"
import ImageBlocText from "Components/BlogImageBlocText"
import BlocText from "Components/TitleTextButton"

import Section3 from "Components/BlogTextSlider/Slider"

class PrismicBlog extends Component {
    constructor(props) {
        super(props);
        this.state = {
            displayMobile: false,
            specialitesPageData: [],
            sliderData: [],
            section1Data: [],
            section2Data: [],
            section3Data: [],
            doc: null,
            FacebookData: [],
            metaDescription: "",
            metaTitle: "",
            isServer: true
        };
        this.mySpecInput = React.createRef()


    }

    componentDidMount() {
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 760 });
    }


    static async getInitialProps({ req, res, query }) {
        const apiEndpoint = 'https://la-rochelle-optique-blog.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'blog_post'));

        const apiEndpoint2 = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API2 = await Prismic.api(apiEndpoint2);
        const response2 = await API2.query(Prismic.Predicates.at('document.type', 'blog_page'));

        const TitleBorder = response2.results[0].data.title_border && response2.results[0].data.title_border;
        const LayoutImageLeft = response2.results[0].data.layout_image_left && response2.results[0].data.layout_image_left;
        const LayoutImage = await response2.results[0].data.layout_image && response2.results[0].data.layout_image;
        const LayoutTitle = await response2.results[0].data.layout_title && response2.results[0].data.layout_title[0].text;
        const LayoutSubtitle = await response2.results[0].data.layout_subtitle && response2.results[0].data.layout_subtitle[0].text;
        const Section2Data = await response2.results[0].data.body && response2.results[0].data.body[0]

        const MetaTitle = await response2.results[0].data.title && response2.results[0].data.title[0].text;
        const MetaDescription = await response2.results[0].data.meta_description && response2.results[0].data.meta_description[0].text;
        const SocialCardData = await response2.results[0].data.body1 && response2.results[0].data.body1[0].primary;

        const doc = await response.results
        return {
            TitleBorder,
            LayoutImageLeft,
            LayoutImage,
            LayoutTitle,
            LayoutSubtitle,
            MetaTitle,
            MetaDescription,
            SocialCardData,
            Section2Data,

            doc
        }
    }


    render() {
        const { doc, Section2Data } = this.props;
        const { TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData } = this.props;
        var articleList;
        if (doc[0]) {
            articleList = doc.map((oneBlogArticle, index) => {
                return (
                    <ImageBlocText
                        marginLeft={index % 2 && !this.state.displayMobile ? "5%" : "-5%"}
                        marginTop={index == 0 ? "5%" : "10%"}
                        image={this.state.displayMobile ? oneBlogArticle.data.thumbnail_page_blog.mobile.url : oneBlogArticle.data.thumbnail_page_blog.url}
                        title={oneBlogArticle.data.page_title[0].text}
                        paragraph={oneBlogArticle.data.description[0].text}
                        button={oneBlogArticle.data.button[0].text}
                        href={oneBlogArticle.uid}
                    />
                )
            })
        }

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
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text} >

                    <PageContainer>
                        <PageWrapper>
                            <Section1>
                                {articleList}
                            </Section1>
                            <Section2>
                                <BlocText title={Section2Data.primary.section2_title[0].text}
                                    paragraph={Section2Data.primary.section2_description[0].text}
                                    align="center"
                                />
                            </Section2>

                            <Section3 data={Section2Data} />

                        </PageWrapper>
                    </PageContainer>

                </Layout>
            </React.Fragment>

        );
    }
}

export default PrismicBlog;


const PageContainer = styled.div`
width: 100vw;
`
const PageWrapper = styled.div`
width: 100%;
margin: 5% 0 0 0;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
@media (max-width: 768px){
 margin-top: 0;
}
`

const Section1 = styled.div`
width: 80%;
@media (max-width: 768px){
    width: 100%;
}
`

const Section2 = styled.section`
width: 50%;
padding: 0 25%;
display: flex;
justify-content: center;
align-items: center;
background-color: #f2f2ed;
@media (max-width: 768px){
    width: 100%;
}
`