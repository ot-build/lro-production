import React, { Component } from 'react';
import Layout from "Components/Layout"
import Prismic from 'prismic-javascript';
import styled from "styled-components";
import { RichText } from 'prismic-reactjs';


class Contact extends Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
        };
    }

    static async getInitialProps({ req, res, query }) {

        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_cookies'));

        const data = await response.results[0] && response.results[0];

        const TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
        const LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
        const LayoutImage = await response.results[0].data.layout_image && response.results[0].data.layout_image;
        const LayoutTitle = await response.results[0].data.layout_title && response.results[0].data.layout_title[0].text;
        const LayoutSubtitle = await response.results[0].data.layout_subtitle && response.results[0].data.layout_subtitle[0].text;

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        return {
            data,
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
        const { TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData, data } = this.props;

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
                        <PageWrapper className='cookie-wrapper'>
                            {RichText.render(data.data.page_content)}
                        </PageWrapper>
                    </PageContainer>

                </Layout>
                <style jsx global>{`
                    .cookie-wrapper * {
                        color: black;
                    }
                `}</style>
            </React.Fragment>

        );
    }
}

export default Contact;


const PageContainer = styled.div`
width: 100vw;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`
const PageWrapper = styled.div`
width: 80%;
padding: 5% 0;

`


