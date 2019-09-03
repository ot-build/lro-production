require('intersection-observer');
import Document, { Head, Main, NextScript } from "next/document";

import { ServerStyleSheet } from 'styled-components'

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet()
    const originalRenderPage = ctx.renderPage

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: App => props => sheet.collectStyles(<App {...props} />)
        })

      const initialProps = await Document.getInitialProps(ctx)
      return {
        ...initialProps,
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
  render() {
    return (
      <html lang="en-US">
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
          {/* <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-ND5LH2S"
            height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript> */}
          <title>La Rochelle Optique</title>

          <Main />
          <NextScript />
        </body>
      </html>
    );
  }
}

