import React, { Component } from 'react';
import { RichText } from 'prismic-reactjs';
import Prismic from 'prismic-javascript';

import Layout from "Components/Layout"

class BlogDetails extends Component {
    constructor(props) {
        super(props);
        this.state = {
            displayMobile: false,
        };
    }

    componentDidMount() {
        window.scrollTo(0, 0);
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 760 });
    }

    static async getInitialProps({ req, res, query }) {
        const id = query.article_uid;
        // const response = await fetch(`${process.env.API_URL}/marques/${id}`)

        const apiEndpoint = 'https://la-rochelle-optique-blog.prismic.io/api/v2';
        const API = await Prismic.api(apiEndpoint);
        const response = await API.query(Prismic.Predicates.at('document.type', 'blog_post'));

        const data = await response.results.filter(article => {
            return article.uid === id
        })
        const doc = await data[0]

        const MetaTitle = await response.results[0].data.title && response.results[0].data.title[0].text;
        const MetaDescription = await response.results[0].data.meta_description && response.results[0].data.meta_description[0].text;
        const SocialCardData = await response.results[0].data.body1 && response.results[0].data.body1[0].primary;

        return {
            MetaTitle,
            MetaDescription,
            SocialCardData,
            doc
        }
    }




    render() {
        const { MetaTitle, MetaDescription, SocialCardData } = this.props;
        const { doc } = this.props

        return (<React.Fragment>
            <Layout home
                title={MetaTitle}
                description={MetaDescription}
                ogTitle={SocialCardData.og_title && SocialCardData.og_title[0].text}
                ogDescription={SocialCardData.og_description && SocialCardData.og_description[0].text}
                ogImage={SocialCardData.og_image}
                ogUrl={SocialCardData.og_url && SocialCardData.og_url[0].text} >


                <img className="blog-details-banner-image" style={{ width: "100vw" }} src={this.state.displayMobile ? doc.data.banner_image_mobile.url : doc.data.banner_image.url} alt={doc.data.banner_image.alt} />

                <div className="blog-title-container">
                    <h1>{doc.data.page_title[0].text}</h1>
                </div>

                <div className="blog-wrapper"  >
                    {RichText.render(doc.data.corps_article)}
                </div>


            </Layout>

            <style global jsx>
                {`
                    .blog-wrapper {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        width: 70%;
                        margin: 0 auto 5%;
                    }
                    
                    .blog-wrapper * {
                        width: 100%;
                        text-align: left;
                    }

                    .blog-wrapper p{
                        color: var(--dark-grey);
                    }

                
                    .blog-wrapper img {
                        margin-top: 2%;
                    }
                    
                    .blog-wrapper h2 {
                        font-size: 29px;
                    }

                    .blog-title-container {
                        width: 80%;
                        z-index: 2;
                        padding: 5%;
                        margin: auto;
                        background-image: url('/static/images/Beige_background-min.png');
                        background-position: cover;
                        margin-top: -5%;
                        position: relative;
                        margin-bottom: 5%;
                    }

                    .blog-title-container h1{
                        width: 60%;
                        margin: auto;
                        font-family: GTSectraDisplayTrial-Super;
                        font-size: 43px;
                        font-weight: normal;
                        font-style: normal;
                        font-stretch: normal;
                        line-height: 1.33;
                        letter-spacing: normal;
                        text-align: center;
                        color: var(--dark-blue-grey);
                    }

                    @media (max-width: 768px){
                        .blog-wrapper {
                            width: 90%;                            
                        }
                        .blog-wrapper h2 {
                            line-height: 1.5;
                        }
                        .blog-title-container h1 {
                            line-height: 1.5;
                            font-size: 30px;
                        }

                        .blog-title-container {
                            margin-top: -15%;
                        }

                        .blog-details-banner-image{
                            margin-top: 90px;
                        }
                    }
                                        
                    `}
            </style>



        </React.Fragment>);
    }
}

export default BlogDetails;