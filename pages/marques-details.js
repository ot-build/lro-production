import React from 'react';
import { withRouter } from 'next/router'
import Layout from "Components/Layout"
import styled from "styled-components"
import ImageBlocText from "Components/ImageBlocText55"
import GreenParallaxQuoteSection from "Components/GreenParallaxQuoteSection"
import GreenBloc from "Components/GreenParagraphLunettes"

class MarquesDetails extends React.Component {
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
        const myquery = query;
        const id = query.product_id;
        const response = await fetch(`${process.env.API_URL}/marques/${id}`)
        const data = await response.json();
        return {
            data, id, myquery
        }
    }

    render() {

        const { data } = this.props;

        return (

            <React.Fragment>
                <Layout title="La Rochelle Optique"
                    description="Site web moderne d'un opticien d'excellence"
                    bannerTitle={data[0].HeaderTitle}
                    bannerImage={data[0].FullWidthImage[0]}
                >
                    <PageContainer>
                        <PageWrapper>

                            <Section1>
                                <ImageBlocText
                                    zindex="0"
                                    titleColor="#feb523"
                                    image={data[0].LeftImage[0].url}
                                    title={data[0].RightTextHeadline}
                                    paragraph={data[0].RightTextParagraph}
                                />
                            </Section1>

                            <Section2>
                                <GreenParallaxQuoteSection quote={data[0].Quote} quoteLegend={data[0].QuoteLegend} />
                            </Section2>

                            <Section3>
                                <Section3Image src={this.state.displayMobile? data[0].BannerImageMobile[0].url : data[0].BannerImage[0].url} />
                                <Section3TextWrapper>
                                    <Section3Title>{data[0].BannerHeadline}</Section3Title>
                                    <Section3Paragraph>{data[0].BannerParagraph}</Section3Paragraph>
                                </Section3TextWrapper>
                            </Section3>

                            <Section2>
                                <GreenBloc
                                    zindex="0"
                                    image={data[0].LastSectionImage[0].url}
                                    title={data[0].LastSectionText}
                                    button={data[0].LastSectionButton}
                                    href={data[0].LastSectionButtonHref}
                                />
                            </Section2>

                        </PageWrapper>
                    </PageContainer>
                </Layout>
            </React.Fragment>
        );

    }
}


export default withRouter(MarquesDetails);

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
width: 100%;
padding: 5%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 70px;
`
const Section2 = styled.div`
width: 100%;
`

const Section3 = styled.div`
width: 100%;
position: relative;
padding-bottom: 10%;
@media (max-width: 768px) {
padding-bottom: 50%;
}
`

const Section3Image = styled.img`
display: block;
width: 100vw;
`

const Section3TextWrapper = styled.div`
padding: 2%;
background-color: white;
position: absolute;
bottom: 5%;
z-index: 3;
width: 60%;
margin: -10% 18% 0 18%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
@media (max-width: 768px) {
padding: 0%;
width: 90%;
margin: 0% 5% 0 5%;
bottom: 0;
padding-bottom: 5%;
}
`

const Section3Title = styled.h2`
margin: 0;
width: 100%;
color: var(--mango);
@media (max-width: 768px) {
margin-top: 10%;
}
`
const Section3Paragraph = styled.p`
width: 60%;
text-align: center;
color: var(--dark-grey);
@media (max-width: 768px) {
width: 90%;
bottom: 0;
}
`

