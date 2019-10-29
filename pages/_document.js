require('intersection-observer');
import Document, { Head, Main, NextScript } from "next/document";

import { ServerStyleSheet } from 'styled-components'

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {

    const sheet = new ServerStyleSheet()
    const originalRenderPage = ctx.renderPage
    const isProduction = process.env.NODE_DEV === 'production';

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: App => props => sheet.collectStyles(<App {...props} />)
        })

      const initialProps = await Document.getInitialProps(ctx)
      return {
        ...initialProps,
        isProduction,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        )
      }
    } finally {
      sheet.seal()
    }
  }
  setGoogleTags() {
    return {
      __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'UA-146911573-1');
      `
    };
  }
  render() {
    return (
      <html lang="fr">
        <Head>
          <link rel="shortcut icon" href="/static/favicon.ico?v=2" />

          <meta name="google-site-verification" content="P8rqvN29psSSZfO-zSsdo0-RVorGa0O2FVRcZxvrW0Y" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="application-name" content="La Rochelle Optique" />
          <meta name="apple-mobile-web-app-title" content="La Rochelle Optique" />
          <meta name="theme-color" content="#f60" />
          <meta name="msapplication-navbutton-color" content="#f60" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="black-translucent"
          />
          <meta name="msapplication-starturl" content="/" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, shrink-to-fit=no"
          />

        </Head>
        <body>
          <div className="snipcart-summary summary-container" style={{ position: "absolute", top: "70px", right: "70px", zIndex: "2" }}>
            <a href="#" className="snipcart-checkout cart-logo"><img src="/static/images/shopping-cart.svg" alt="shopping cart" /></a>
            <span className="snipcart-total-items total-items"></span>
          </div>
          <title>La Rochelle Optique</title>

          <Main />
          <NextScript />
          {/* <script
            async
            src="https://www.googletagmanager.com/gtag/js?id=UA-146911573-1"
          /> */}
          {/* We call the function above to inject the contents of the script tag */}
          {/* <script dangerouslySetInnerHTML={this.setGoogleTags()} /> */}
        </body>
      </html>
    );
  }
}

