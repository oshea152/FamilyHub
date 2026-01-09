import '../styles/globals.css'
import Head from 'next/head'
import { AuthProvider } from '../contexts/AuthContext'
import { EventProvider } from '../contexts/EventContext'

export default function MyApp({ Component, pageProps }) {
    return (
        <AuthProvider>
            <EventProvider>
                <Head>
                    <title>Family Calendar</title>
                    <meta name="description" content="A beautiful shared calendar for the family" />
                </Head>
                <Component {...pageProps} />
            </EventProvider>
        </AuthProvider>
    )
}
