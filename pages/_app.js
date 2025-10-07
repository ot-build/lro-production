require('intersection-observer');
import React from 'react'
import Head from 'next/head'
import { Provider } from 'react-redux'
import App, { Container } from 'next/app'
import withRedux from 'next-redux-wrapper'
import { withRouter } from 'next/router'
import initStore from '../utils/store'

import { ThemeProvider } from 'styled-components';

const theme = {
	colors: {
		primary: '#0070f3',
		offWhite: '#f7f5f0',
		darkGrey: '#333333'
	}
}

/* debug to log how the store is being used */
export default withRedux(initStore, {
	debug: typeof window !== 'undefined' && process.env.NODE_ENV !== 'production'
})(withRouter(
	class MyApp extends App {
		static async getInitialProps({ Component, ctx }) {
			return {
				pageProps: {
					// Call page-level getInitialProps
					...(Component.getInitialProps
						? await Component.getInitialProps(ctx)
						: {})
				}
			}
		}

	componentDidMount() {
		// Wisepops
		(function (W, i, s, e, P, o, p) {
			W['WisePopsObject'] = P; W[P] = W[P] || function () {
				(W[P].q = W[P].q || []).push(arguments)
			}, W[P].l = 1 * new Date();
			o = i.createElement(s),
				p = i.getElementsByTagName(s)[0];
			o.defer = 1; o.src = e; p.parentNode.insertBefore(o, p)
		})
			(window, document, 'script', '//loader.wisepops.com/get-loader.js?v=1&site=dWjoqCwGuo', 'wisepops');
		
		// Popupsmart
		const popupScript = document.createElement('script');
		popupScript.src = 'https://cdn.popupsmart.com/bundle.js';
		popupScript.setAttribute('data-id', '974382');
		popupScript.async = true;
		popupScript.defer = true;
		document.body.appendChild(popupScript);
	}

		render() {
			const { Component, pageProps, store, router } = this.props
			return (
				<Container>
					<Head>
						{/* <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.2/jquery.min.js" />
						<script src="https://cdn.snipcart.com/scripts/2.0/snipcart.js" data-api-key={process.env.SNIPCART_API_KEY} id="snipcart" />
						<link href="https://cdn.snipcart.com/themes/2.0/base/snipcart.min.css" rel="stylesheet" type="text/css" /> */}
						<link href="/static/css/global-styles.css" rel="stylesheet" />
					</Head>
					<Provider store={store}>
						<ThemeProvider theme={theme}>
							<Component router={router} {...pageProps} />
						</ThemeProvider>
					</Provider>
				</Container>
			)
		}
	}
))

