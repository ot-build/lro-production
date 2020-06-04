import React, { Component } from 'react';
import Layout from "Components/Layout"
import styled from "styled-components";
import Link from "next/link";
import Prismic from 'prismic-javascript';

class LunettesPage extends Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
            shineYou1: false,
            shineYou2: false,
            shineYou3: false,
            shineYou4: false,
            shineAll: true,
            displayMobile: false
        };
        this.lunettesRef = React.createRef()
    }

    componentDidMount() {
        if (this.lunettesRef.current.clientWidth <= 768) {
            this.setState({ displayMobile: true })
        }
    }
    static async getInitialProps({ req, res, query }) {
        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);

        const response = await API.query(Prismic.Predicates.at('document.type', 'page_lunettes'));

        const TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
        const LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
        const LayoutImage = response.results[0].data.layout_image && response.results[0].data.layout_image;
        const LayoutTitle = await response.results[0].data.layout_title && response.results[0].data.layout_title[0].text;
        const LayoutSubtitle = await response.results[0].data.layout_subtitle && response.results[0].data.layout_subtitle[0].text;
        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        const Section1Data = await response.results[0].data.body[0].items;
        return {
            TitleBorder,
            LayoutImageLeft,
            LayoutImage,
            LayoutTitle,
            LayoutSubtitle,
            MetaTitle,
            MetaDescription,
            SocialCardData,

            Section1Data,
        }
    }

    render() {
        const { Section1Data } = this.props;
        const { TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData } = this.props;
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
                    ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text}>

                    <PageContainer ref={this.lunettesRef} >
                        <PageWrapper>
                            <Section1>
                                <Link prefetch href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Homme"}` : `lunettes-genre?type=${"Homme"}`}>
                                    <ImageContainer
                                        onMouseEnter={() => this.setState({ shineAll: false, shineYou1: true })}
                                        onMouseLeave={() => this.setState({ shineAll: true, shineYou1: false })}>
                                        <Image src={this.state.displayMobile ? Section1Data[0].image_mobile.url : Section1Data[0].image.url} shineAll={this.state.shineAll} shineYou={this.state.shineYou1}
                                        />
                                        <ImageTitle shineText={this.state.shineYou1} >{Section1Data[0].title[0].text}</ImageTitle>
                                    </ImageContainer>
                                </Link>
                                <Link prefetch href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Femme"}` : `lunettes-genre?type=${"Femme"}`}>
                                    <ImageContainer
                                        onMouseEnter={() => this.setState({ shineAll: false, shineYou2: true })}
                                        onMouseLeave={() => this.setState({ shineAll: true, shineYou2: false })}>
                                        <Image src={this.state.displayMobile ? Section1Data[1].image_mobile.url : Section1Data[1].image.url} shineAll={this.state.shineAll} shineYou={this.state.shineYou2}
                                        />
                                        <ImageTitle shineText={this.state.shineYou2}  >{Section1Data[1].title[0].text}</ImageTitle>
                                    </ImageContainer>
                                </Link>

                                <Link prefetch href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Enfant"}` : `lunettes-genre?type=${"Enfant"}`}>
                                    <ImageContainer
                                        onMouseEnter={() => this.setState({ shineAll: false, shineYou3: true })}
                                        onMouseLeave={() => this.setState({ shineAll: true, shineYou3: false })} >
                                        <Image src={this.state.displayMobile ? Section1Data[2].image_mobile.url : Section1Data[2].image.url} shineAll={this.state.shineAll} shineYou={this.state.shineYou3}
                                        />
                                        <ImageTitle shineText={this.state.shineYou3}>{Section1Data[2].title[0].text}</ImageTitle>
                                    </ImageContainer>
                                </Link>
                            </Section1>

                            <Section1>
                                {/* <Link prefetch href={this.state.displayMobile ? `lunettes-genre-mobile?type=${"Enfant"}` : `lunettes-genre?type=${"Enfant"}`}>
                                    <ImageContainer
                                        onMouseEnter={() => this.setState({ shineAll: false, shineYou3: true })}
                                        onMouseLeave={() => this.setState({ shineAll: true, shineYou3: false })} >
                                        <Image src={this.state.displayMobile ? Section1Data[2].image_mobile.url : Section1Data[2].image.url} shineAll={this.state.shineAll} shineYou={this.state.shineYou3}
                                        />
                                        <ImageTitle shineText={this.state.shineYou3}>{Section1Data[2].title[0].text}</ImageTitle>
                                    </ImageContainer>
                                </Link> */}
                                {/* <Link prefetch href={this.state.displayMobile ? `lunettes-outlet-mobile` : `lunettes-outlet`}>
                                    <ImageContainer
                                        onMouseEnter={() => this.setState({ shineAll: false, shineYou4: true })}
                                        onMouseLeave={() => this.setState({ shineAll: true, shineYou4: false })} >
                                        <Image src={this.state.displayMobile ? Section1Data[3].image_mobile.url : Section1Data[3].image.url} shineAll={this.state.shineAll} shineYou={this.state.shineYou4}
                                        />
                                        <ImageTitle shineText={this.state.shineYou4}>{Section1Data[3].title[0].text}</ImageTitle>
                                    </ImageContainer>
                                </Link> */}
                            </Section1>

                        </PageWrapper>
                    </PageContainer>
                </Layout>
            </React.Fragment >

        );
    }
}

export default LunettesPage;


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
margin-top: 5%;
width: 100%;
display: flex;
flex-wrap: wrap;
justify-content: space-evenly;
@media (max-width: 768px){
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
`
const ImageContainer = styled.div`
width: 554px;
height: 411px;
margin-bottom: 100px;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
cursor: pointer;
position: relative;
@media (max-width: 768px){
    width: 335px;
    height: 275px;
    margin-bottom: 5%;
}
`
const ImageTitle = styled.h3`
margin-top: -250px;
text-align: center;
font-family: Averta;
font-size: 43px;
font-weight: 900;
font-style: normal;
font-stretch: normal;
line-height: 1.58;
letter-spacing: normal;
text-align: center;
color: #ffffff;
opacity: ${props => props.shineText ? "1" : "0"};
border-bottom: 40px solid;
border-image: url('/static/images/HomePage/Section1/Homepage_herosection_icon_wordline.svg') 40;
`
const Image = styled.img`
margin-top: -150px;
width: 100%;
height: 100%;
opacity: ${props => props.shineAll || props.shineYou ? 1 : 0.2};
transition: all ease 0.3s;
`