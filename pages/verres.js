import React, { Component } from 'react';
import Layout from "Components/Layout"
import styled from "styled-components"
import 'isomorphic-fetch'
import Link from "next/link"
import { connect } from "react-redux";
import { fetchVerres, filterVerres, filtertagVerres } from "../store/actions/verres";
import Prismic from 'prismic-javascript';
import GreenBloc from "Components/GreenParagraphLunettes"


function mapStateToProps(state) {
    return {
        Verres: state.verresInfos.items,
    }
};

class Verres extends Component {
    constructor(props) {
        super(props)

        this.state = {
            openFilter: "openCategorieVerre",
            verres: [],
            show: false,
            checked: "Progressifs",
            modalIsOpen: false
        }
        this.openType = this.openType.bind(this);
        this.combineEvents = this.combineEvents.bind(this);
    }

    componentDidMount() {
        this.props.dispatch(fetchVerres())
            .then(() => {
                this.handleFliter()
            })
    }

    openType(e) {
        e.preventDefault();
        const openFilter = e.target.id;
        if (this.state.openFilter !== openFilter) {
            this.setState({ openFilter });
        } else {
            this.setState({ openFilter: "" });
        }
    }

    handleEvent(event) {
        const { name, checked, value } = event.target;
        // this.props.dispatch(filtertagVerres(name, checked))
        this.setState({ checked: name }, () => {
            this.handleFliter()
        });

    }

    combineEvents(e) {
        this.openType(e);
        this.handleEvent(e);
    }


    handleFliter() {
        let { checked } = this.state;
        let { Verres } = this.props;
        const newVerres = Verres.filter(oneProduct => {
            return oneProduct.Categorie === checked
        })
        this.setState({ verres: newVerres })
    }

    static async getInitialProps({ req, res, query }) {

        const apiEndpoint = 'https://la-rochelle-optique.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'page_verres'));

        const TitleBorder = response.results[0].data.title_border && response.results[0].data.title_border;
        const LayoutImageLeft = response.results[0].data.layout_image_left && response.results[0].data.layout_image_left;
        const LayoutImage = await response.results[0].data.layout_image && response.results[0].data.layout_image;
        const LayoutTitle = await response.results[0].data.layout_title && response.results[0].data.layout_title[0].text;
        const LayoutSubtitle = await response.results[0].data.layout_subtitle && response.results[0].data.layout_subtitle[0].text;

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        const Section1Data = await response.results[0].data.body[0].primary;
        const Section2Data = await response.results[0].data.body[1];
        const Section3Data = await response.results[0].data.body[2];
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
            Section2Data,
            Section3Data,
        }

    }



    render() {
        const { Section1Data, Section2Data, Section3Data } = this.props;

        const { TitleBorder, LayoutImageLeft, LayoutImage, LayoutTitle, LayoutSubtitle, MetaTitle, MetaDescription, SocialCardData } = this.props;


        const { Progressifs, Unifocaux, Solaires, Traitements } = this.props;
        const { verres } = this.state;

        const verreList = verres.map((oneProduct) => {
            return <VerreItem>
                <VerreCardLeft>
                    <VerreCardLeftTextContainer>
                        <VerreCardLeftGamme>{oneProduct.GammeVerre}</VerreCardLeftGamme>
                        <VerreCardLeftMarque>{oneProduct.MarqueVerre}</VerreCardLeftMarque>
                    </VerreCardLeftTextContainer>
                    <LogoImg src={oneProduct.ImageLogo[0].url} alt="verres logo" />
                </VerreCardLeft>
                <VerrCardRight>
                    <VerrCardRightTitle>{oneProduct.HeadLineVerreCard}</VerrCardRightTitle>
                    <VerrCardRighParagraph>{oneProduct.TextVerreCard}</VerrCardRighParagraph>
                </VerrCardRight>
            </VerreItem>
        });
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
                                <Section1Title>
                                    {Section1Data.title[0].text}
                                </Section1Title>
                                <Section1Paragraph>
                                    {Section1Data.description[0].text}
                                </Section1Paragraph>
                            </Section1>



                            <div className="verres-filter-list"  >
                                <div className={`${(this.state.checked == "Progressifs" || this.state.checked == "Unifocaux" || this.state.checked == "Solaires") && this.state.openFilter === "openCategorieVerre" ? "active-verres-dropdown" : "verres-dropdown"}`} >
                                    <label style={{ cursor: "pointer" }} >
                                        <input
                                            id="openCategorieVerre"
                                            className="filter-input"
                                            type="checkbox"
                                            value="Progressifs"
                                            onClick={event => this.combineEvents(event)}
                                            checked={Progressifs}
                                            name="Progressifs"
                                            data-filter="style" />
                                        {Section2Data.primary.verres_button[0].text}
                                    </label>
                                </div>

                                <div className={`${this.state.checked == "Traitements" && this.state.openFilter === "openTraitement" ? "active-verres-dropdown" : "verres-dropdown"}`} >
                                    <label style={{ cursor: "pointer" }} >
                                        <input
                                            id="openTraitement"
                                            className="filter-input"
                                            type="checkbox"
                                            value="Traitements"
                                            onClick={event => this.combineEvents(event)}
                                            checked={Traitements}
                                            name="Traitements"
                                            data-filter="style" />
                                        {Section2Data.primary.traitement_button[0].text}
                                    </label>
                                </div>

                            </div>

                            <div className="verres-background-green" >
                                <div className="open-verres-filter-container" >
                                    <div className={this.state.openFilter === "openCategorieVerre" ? "open-verres-dropdown-menu" : "verres-dropdown-menu"} >
                                        <label className={`verres-dropdown-item ${this.state.checked == "Progressifs" ? "active-verres-dropdown-item" : ""}`}>
                                            <input
                                                className="filter-input"
                                                type="checkbox"
                                                value="Progressifs"
                                                onChange={event => this.handleEvent(event)}
                                                checked={Progressifs}
                                                name="Progressifs"
                                                data-filter="categorieVerre" />
                                            {Section2Data.items[0].categorie_title[0].text}
                                        </label>
                                        <label className={`verres-dropdown-item ${this.state.checked == "Unifocaux" ? "active-verres-dropdown-item" : ""}`}>
                                            <input
                                                className="filter-input"
                                                type="checkbox"
                                                value="Unifocaux"
                                                onChange={event => this.handleEvent(event)}
                                                checked={Unifocaux}
                                                name="Unifocaux"
                                                data-filter="categorieVerre"
                                            />
                                            {Section2Data.items[1].categorie_title[0].text}
                                        </label>
                                        <label className={`verres-dropdown-item ${this.state.checked == "Solaires" ? "active-verres-dropdown-item" : ""}`}>
                                            <input
                                                className="filter-input"
                                                type="checkbox"
                                                value="Solaires"
                                                onChange={event => this.handleEvent(event)}
                                                checked={Solaires}
                                                name="Solaires"
                                                data-filter="categorieVerre"
                                            />
                                            {Section2Data.items[2].categorie_title[0].text}
                                        </label>
                                    </div>
                                </div>
                                <div className="verres-paragraph-container">
                                    <p style={{ display: `${this.state.checked == "Progressifs" ? "block" : "none"}` }} >{Section2Data.items[0].categorie_description[0].text}</p>
                                    <p style={{ display: `${this.state.checked == "Unifocaux" ? "block" : "none"}` }} >{Section2Data.items[1].categorie_description[0].text}</p>
                                    <p style={{ display: `${this.state.checked == "Solaires" ? "block" : "none"}` }} >{Section2Data.items[2].categorie_description[0].text}</p>
                                    <p style={{ display: `${this.state.checked == "Traitements" ? "block" : "none"}` }} >{Section2Data.items[3].categorie_description[0].text}</p>
                                </div>
                            </div>

                            <VerreList>
                                {verreList}
                            </VerreList>

                            <Section3>
                                <GreenBloc
                                    zindex="0"
                                    image={Section3Data.primary.section3_image.url}
                                    title={Section3Data.primary.section3_title[0].text}
                                    button={Section3Data.primary.section3_button[0].text}
                                    href={Section3Data.primary.section3_button_href[0].text}
                                />
                            </Section3>

                        </PageWrapper>

                    </PageContainer>

                </Layout>

                <style global jsx>{
                    `                                                      
                        .verres-filter-list {
                            width: 80%;
                            margin: 0 10%;
                            height: 100px;
                            display: flex;
                            justify-content: center;
                        }
                        .filter-input{
                            cursor: pointer;
                            display: none;
                        }
                        .verres-background-green{
                            background-color: var(--dark-blue-grey);
                            padding: 4%;
                        }
                        
                        .verres-dropdown, .active-verres-dropdown{
                            font-family: Averta;
                            font-size: 17px;
                            font-weight: normal;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: 1.06;
                            letter-spacing: normal;
                            color: var(--dark-blue-grey);
                            white-space: nowrap;
                            height: 60px;
                            padding: 2%;
                            margin: 0 1%;
                            box-sizing: border-box;
                            cursor: pointer;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            border: 1px solid var(--dark-blue-grey);
                            border-radius: 15px;
                        }

                        .active-verres-dropdown {
                            background-color: var(--dark-blue-grey);
                            color: white;
                        }

                        .open-verres-filter-container{
                            width: 80%;
                            margin: 2% 10%;
                        }

                        .verres-dropdown-menu {
                            display: none;
                          }
                                                    
                          
                        .open-verres-dropdown-menu {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            flex-flow: wrap;
                          }

                        .verres-dropdown-item {
                            margin: 0 1%;
                            font-family: Averta;
                            font-size: 23px;
                            font-weight: normal;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: 1.52;
                            letter-spacing: normal;
                            text-align: center;
                            color: #ffffff;
                            cursor: pointer;
                        }

                        .active-verres-dropdown-item {
                        color: var(--mango);
                        font-weight: 400;
                        }     
                        
                        
                        //   -----------

                          .verres-paragraph-container {
                              width: 60%;
                              margin: 0 auto;
                            background-color: var(--dark-blue-grey);
                          }

                          .verres-paragraph-container p {
                              text-align: center;
                          }


                        //   ------------------------------------------
                        //   ------------------------------------------
                        //   ------------------------------------------
                        //   ------------------------------------------
                        //   ------------------------------------------
                        //   ------------------------------------------

                          @media (max-width: 768px){                        
                            .verres-filter-list{
                             flex-direction: column;
                             height: auto;
                             margin-bottom: 5%;
                            }

                            .verres-paragraph-container {
                                width: 87%;
                            }

                            .open-verres-dropdown-menu{
                                justify-content: space-between;
                            }
                            .verres-dropdown, .active-verres-dropdown{
                                margin: 3% auto;
                                padding: 5%;
                                width: 235px;
                            }
                            .verre-list {
                                flex-direction: column;
                                align-items: center;
                            } 
                            .verres-dropdown-item {
                                font-size: 17px;
                            }      
                            .verres-paragraph-container p{
                                color: #ffffff;
                            } 
                            .verres-background-green { 
                                padding : 10% 5%;
                                margin-top: 5%; 
                           }                   
                          }
                                
                          `
                }

                </style>
            </React.Fragment>
        );
    }
}

export default connect(mapStateToProps)(Verres);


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
padding: 5%;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`

const Section1Title = styled.h2`
width: 60%;
color: var(--dark-grey);
  @media (max-width: 768px){
    width: 80%;
  }
`

const Section1Paragraph = styled.p`
width: 60%;
color: var(--dark-grey);
text-align: center;
  @media (max-width: 768px){
    width: 80%;
  }
`

const VerreList = styled.ul`
width: 80%;
margin: 0 10%;
@media (max-width: 768px){
margin: 5%;
padding: 0;
}
`

const VerreItem = styled.li`
list-style-type: none;
display: flex;
justify-content: space-between;
margin: 5%;
@media (max-width: 768px){
flex-direction: column;
align-items: center;
margin: 0;
}
`

const VerreCardLeft = styled.div`
width: 30%;
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
background-color: #f2f2ed;
padding: 3% 0;
@media (max-width: 768px){
width: 100%;
padding: 10% 0;
}
`

const VerreCardLeftTextContainer = styled.div``

const VerreCardLeftGamme = styled.h2`
color: var(--dark-grey);
margin: 0;
`
const VerreCardLeftMarque = styled.h4`
color: var(--dark-grey);
margin-top: 0;
margin-bottom: 80px;
@media (max-width: 768px){
    margin-bottom: 40px;
}
`
const LogoImg = styled.img`
display: block;
width: 200px;
`

const VerrCardRight = styled.div`
width: 60%;
display: flex;
flex-direction: column;
justify-content: center;
@media (max-width: 768px){
width: 100%;
}
`


const VerrCardRightTitle = styled.h5`
color: var(--mango);
width: 100%;
margin: 0;
@media (max-width: 768px){
    margin-top: 20px;
}
`
const VerrCardRighParagraph = styled.p`
color: var(--dark-grey);
width: 100%;
@media (max-width: 768px){
    margin-bottom: 100px;
}
`

const Section3 = styled.section`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
`