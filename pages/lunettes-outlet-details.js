import React from 'react';
import Link from "next/link";
import { withRouter } from 'next/router'
import Layout from "Components/Layout"
import { connect } from "react-redux";


function mapStateToProps(state) {
    return {
        filteredProductArray: state.products.filteredProductArray,
    }
};


class LunetteDetails extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            nextId: "",
            previousId: "",
            previousImg: "",
            nextImg: "",
            currentId: "",
            displayMobile: false,
        };
        this.defineId = this.defineId.bind(this);

    }

    static async getInitialProps({ query }) {
        const id = query.product_id;
        const response = await fetch(`${process.env.API_URL}/lunettes-outlet/${id}`)
        const data = await response.json();
        return {
            data, id
        }
    }



    componentWillReceiveProps(nextProps) {
        const { filteredProductArray, id } = nextProps;
        this.defineId(id, filteredProductArray);
    }

    componentDidMount() {
        // window.scrollTo(0, 0);
        const { filteredProductArray, id } = this.props;
        this.defineId(id, filteredProductArray);
        window.addEventListener("resize", this.resize.bind(this));
        this.resize();
    }

    resize() {
        this.setState({ displayMobile: window.innerWidth <= 760 });
    }

    defineId(id, filteredProductArray) {
        var previousId, nextId;
        var nextImg, previousImg;

        var Ids = filteredProductArray.map((el) => {
            return el._id
        })
        var Imgs = filteredProductArray.map((el) => {
            return el.Photo[0].url
        })
        var currentIndex = Ids.indexOf(id);

        var currentId = Ids[id];

        if (currentIndex === 0) {
            previousId = Ids[Ids.length - 1];
            nextId = Ids[currentIndex + 1];
            previousImg = Imgs[Imgs.length - 1];
            nextImg = Imgs[currentIndex + 1];
        } else if (currentIndex === Ids.length - 1) {
            previousId = Ids[currentIndex - 1];
            nextId = Ids[0];
            previousImg = Imgs[currentIndex - 1];
            nextImg = Imgs[0];
        } else {
            previousId = Ids[currentIndex - 1];
            nextId = Ids[currentIndex + 1];
            previousImg = Imgs[currentIndex - 1];
            nextImg = Imgs[currentIndex + 1];
        }
        this.setState({ previousId, nextId, nextImg, previousImg, currentIndex, currentId })
    }

    render() {
        const { data } = this.props;
        return (
            <React.Fragment>
                <Layout home title="La rochelle optique"
                    description="Site web moderne d'un opticien d'excellence"
                >


                    <section className="product-details">
                        <div className="lunettes-detail-wrapper" >
                            <div className="lunettes-img-container" >
                                <img className="central-img" src={this.state.displayMobile ? data.PhotoLargeMobile[0].url : data.PhotoLarge[0].url} alt="Product " />
                                <div className="lunettes-title-container">
                                    <h4>{data.Marque}</h4>
                                    <h1>{data.Reference}</h1>
                                </div>
                                <p className="price-tag" >150€ <span className="previous-price-tag"> 250€ </span> </p>
                                {/* <p className="couleurs-dispo">Couleurs disponibles en magasin :</p> */}
                                <div className="lunettes-outlet-details-couleur-container">
                                    {data.Couleur.map(oneColor => {
                                        return (
                                            <img style={{ margin: "0 2%" }} src={`/static/images/AssetsFiltre/Couleur/${oneColor}.svg`} alt={oneColor} />
                                        )
                                    })}
                                </div>

                            </div>

                            <div
                                className="snipcart-add-item product__button snip-prod btn"
                                data-item-id={data._id}
                                data-item-name={data.Reference}
                                data-item-price="2"
                                data-item-url={`/lunettes-outlet-details`}
                                data-item-image={data.Photo[0].url}>
                                Ajouter au panier
                            </div>

                            <div className="table-container" style={{ marginTop: "2%" }} >

                                <table>
                                    <tbody>
                                        <tr>
                                            <td>Catégorie</td>
                                            <td className="td-object" >{data.Categorie}</td>
                                        </tr>
                                        <tr>
                                            <td>Genre</td>
                                            <td className="td-object" >{data.Genre}</td>
                                        </tr>
                                        <tr>
                                            <td>Style</td>
                                            <td className="td-object" >{data.Style[0]}  {data.Style[1] ? `- ${data.Style[1]}` : ""}  {data.Style[2] ? `- ${data.Style[2]}` : ""}  {data.Style[3] ? `- ${data.Style[3]}` : ""}</td>
                                        </tr>

                                    </tbody>
                                </table>

                                <table>
                                    <tbody>
                                        <tr>
                                            <td>Forme</td>
                                            <td className="td-object" >{data.Forme[0]} {data.Forme[1] ? `- ${data.Forme[1]}` : ""} </td>
                                        </tr>
                                        <tr>
                                            <td>Couleur</td>
                                            <td className="td-object" >{data.Couleur[0]}  {data.Couleur[1] ? `- ${data.Couleur[1]}` : ""}  {data.Couleur[2] ? `- ${data.Couleur[2]}` : ""}  {data.Couleur[3] ? `- ${data.Couleur[3]}` : ""} </td>
                                        </tr>
                                        <tr>
                                            <td> Matériau </td>
                                            <td className="td-object" >{data.Materiau[0]}  {data.Materiau[1] ? `- ${data.Materiau[1]}` : ""}  {data.Materiau[2] ? `- ${data.Materiau[2]}` : ""}  {data.Materiau[3] ? `- ${data.Materiau[3]}` : ""} </td>
                                        </tr>

                                    </tbody>
                                </table>

                            </div>

                            <div className="navigate-products">
                                <div className="navigate-left"
                                    style={{ display: this.state.previousId ? "block" : 'none' }}>
                                    <img
                                        style={{ display: this.state.previousId ? "block" : 'none' }}
                                        className="lunettes-details-previous-product"
                                        src={this.state.previousImg}
                                        alt="arrow previous product" />
                                    <div className="navigate-text" >
                                        <Link prefetch href={`/lunettes-outlet-details?product_id=${this.state.previousId}`}>

                                            <img
                                                style={{ marginRight: "5px", cursor: "pointer" }}
                                                className="lunettes-details-next-arrow"
                                                src="/static/images/PageEquipe/icon_green_leftarrow.svg"
                                                alt="arrow next product" />
                                        </Link>
                                        <p>Monture précedente</p>
                                    </div>
                                </div>
                                <div className="navigate-right"
                                    style={{ display: this.state.nextId ? "block" : 'none' }}>
                                    <img
                                        style={{ display: this.state.nextId ? "block" : 'none' }}
                                        className="lunettes-details-next-product"
                                        src={this.state.nextImg}
                                        alt="arrow next product" />
                                    <div className="navigate-text navigate-text-right" >
                                        <p>Monture suivante</p>
                                        <Link prefetch href={`/lunettes-outlet-details?product_id=${this.state.nextId}`}>
                                            <img
                                                style={{ marginLeft: "5px", cursor: "pointer" }}
                                                className="lunettes-details-next-arrow"
                                                src="/static/images/PageEquipe/icon_green_rightarrow.svg"
                                                alt="arrow next product" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </section>

                    <style jsx>
                        {
                            `                                                    
                            /* ----------------------------Lunettes Details page ---------------------------- */

                            .snip-prod{
                                margin-top: 2%;
                                cursor: pointer;
                            }

                            .lunettes-detail-wrapper {
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            width: 100vw;
                            margin: auto;
                            }

                            .lunettes-detail-wrapper .btn {
                            margin-top: 5%;
                            }

                            .lunettes-detail-wrapper h4 {
                            font-family: 'Crimson Text' serif;
                            font-size: 47px;
                            font-weight: normal;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: 1.32;
                            letter-spacing: normal;
                            text-align: center;
                            color: #000000;
                            margin: 5%;
                            }

                            /* .lunettes-detail-wrapper img {
                            width: 80%;
                            margin: 1% 10%;
                            height: 300px;
                            } */



                            .lunettes-img-container {
                            width: 90vw;
                            position: relative;
                            display: flex;
                            justify-content: space-evenly;
                            align-items: center;
                            padding-bottom: 7%;
                            background-image: url('/static/images/HomePage/Section1/Homepage_herosection_img_backgroundcolor.png')
                            }
                    

                            .lunettes-img-container .central-img {                                 
                                width: 90%;
                                margin: 0 5%;  
                            }
                            

                            .lunettes-title-container {
                            position: absolute;
                            top: 0;
                            width: 60vw;
                            display: flex;
                            flex-direction: column;
                            justify-content: center;
                            align-items: center;
                            }

                            .lunettes-title-container h1{
                                margin-top: 0;
                                font-size: 66px;
                                font-weight: 900;
                                font-style: normal;
                                font-stretch: normal;
                                line-height: 1.03;
                                letter-spacing: normal;
                                text-align: center;
                                color: var(--dark-blue-grey);

                           }
                            .lunettes-title-container h4{
                                text-transform: uppercase;
                                font-family: GTSectraDisplayTrial;
                                font-size: 20px;
                                font-weight: bold;
                                font-style: normal;
                                font-stretch: normal;
                                line-height: normal;
                                letter-spacing: 6.3px;
                                text-align: center;
                                color: var(--pastel-red);
                            }
                            .price-tag{
                                position: absolute;
                                bottom: 16%;
                                width: 100%;
                                font-family: Averta;
                                font-size: 20px;
                                font-weight: normal;
                                font-stretch: normal;
                                font-style: normal;
                                line-height: 0.9;
                                letter-spacing: normal;
                                color: var(--dark-grey);
                                margin-bottom: 1%;
                                text-align: center;
                              }

                              .previous-price-tag{                                
                                margin-left: 2%;
                                  color: var(--pastel-red);
                                  text-decoration: line-through;
                                }

                            .couleurs-dispo{
                                position: absolute;
                                bottom: 9%;
                                font-family: Averta;
                                font-size: 15px;
                                font-weight: normal;
                                font-stretch: normal;
                                font-style: normal;
                                line-height: 3.03;
                                letter-spacing: normal;
                                color: #141414;
                            }

                            .lunettes-outlet-details-couleur-container{
                                position: absolute;
                                bottom: 7%;
                                width: 40%;
                                display: flex;
                                justify-content: center;
                            }


                            /* ----------------------------Lunettes Details -  Bottom next and previous products  ---------------------------- */

                            .navigate-products{
                                position: relative;
                                width: 80%;
                                display: flex;
                                justify-content: center;
                                margin-bottom: 50px;
                                margin-top: 50px;
                            }
                            
                            .lunettes-details-next-product,
                            .lunettes-details-previous-product{
                                background-color: #f2f2ed;
                                width: 200px;
                            }

                            .navigate-left, .navigate-right {
                                margin: 0 30px;
                            }

                            .navigate-text{
                                display: flex;
                                align-items: center;
                                margin-top: 15px;
                            }

                            .navigate-text-right{
                                justify-content: flex-end;
                            }
                            
                            .navigate-text p{
                                font-family: Averta;
                                font-size: 15px;
                                font-weight: normal;
                                font-stretch: normal;
                                font-style: normal;
                                line-height: normal;
                                letter-spacing: normal;
                                color: var(--dark-grey);
                                margin: 0 10px;
                            }
                            
                            /* ----------------------------Lunettes Details -  Table  ---------------------------- */


                            .table-container {
                            /* width: 100vw; */
                            display: flex;
                            justify-content: center;
                            margin-top: 5%;
                            }

                            .table-container table {
                            width: 45vw;
                            border-collapse: collapse;
                            margin: 0;
                            }

                            .table-container tr {
                            border-bottom: 1px solid var(--mango);
                            }

                            .table-container td {
                            width: 25%;
                            font-size: 18px;
                            font-weight: 500;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: 2.5;
                            letter-spacing: normal;
                            color: #000000;                            
                            }

                            .table-container .td-object {
                            width: 60%;
                            font-family: Averta;
                            font-size: 15px;
                            font-weight: normal;
                            font-style: normal;
                            font-stretch: normal;
                            line-height: 3;
                            letter-spacing: normal;
                            color: var(--dark-grey);

                            }

                            // --------------------------Mobile----------------------------
                            // ------------------------------------------------------------
                            // ------------------------------------------------------------
                            // ------------------------------------------------------------
                            // ------------------------------------------------------------


                            @media (max-width: 768px){
                                                                
                                .lunettes-detail-wrapper {
                                    width: 90vw;
                                    margin-top: 50px;
                                }

                                .lunettes-img-container  {  
                                    margin-top: 10%; 
                                    width: 100vw;
                                    padding-bottom: 30%;                              
                                    display: flex;
                                    flex-direction: column-reverse;
                                    background-image: none;
                                }
                                

                                .lunettes-img-container .central-img {                                 
                                    width: 90vw;
                                    margin: -2% 1%;
                                    margin-bottom: 6%;
                                }


                                .lunettes-img-container .side-img {                                 
                                    height: auto;
                                    width: 15%;
                                }

                                .lunettes-title-container {
                                    position: relative;
                                    width: 80vw;
                                    justify-content: center;
                                    flex-wrap: wrap-reverse;
                                    margin: 10%;
                                    margin-bottom: 0;
                                }

                                .lunettes-title-container img{                                
                                    margin: 0 5%;
                                }


                                .lunettes-title-container h1{
                                    font-size: 45px;
                                    width: 100%;
                                }

                                .lunettes-title-container  h4{
                                    font-size: 15px;
                                }
                                
                                .price-tag{
                                    bottom: 19%;
                                }

                                .navigate-products {
                                    margin-top: 10px;
                                }

                                .lunettes-details-previous-product,
                                .lunettes-details-next-product {
                                    width: 160px;
                                }

                                .navigate-left, .navigate-right {
                                    margin: 0 10px;
                                }

                                .navigate-text-right p{
                                   text-align: right;
                                   margin-right: 15px;
                                }

    
                                .lunettes-outlet-details-couleur-container{
                                    bottom: 12%;                         
                                }

                                .snip-prod{
                                    margin-top: -10%;
                                    margin-bottom: 15%;
                                    cursor: pointer;
                                }

                                .lunettes-detail-wrapper .btn {
                                    margin-top: -10%;
                                    }

                            /* ----------------------------Lunettes Details -  Table  ---------------------------- */
                                

                                .table-container {
                                    margin: 10% 0;
                                    width: 100%;
                                    flex-direction: column;
                                }

                                .table-container table{
                                    width: 100%;
                                }
                               

                            }

                           
    
    
                            `
                        }
                    </style>

                </Layout>
            </React.Fragment>
        );

    }
}


export default connect(mapStateToProps)(withRouter(LunetteDetails));
