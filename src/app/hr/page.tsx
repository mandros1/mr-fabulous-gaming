import Nav from '../components/Nav'
import Footer from '../components/Footer'
import HomeContent from '../components/HomeContent'
import { hr } from '@/dictionaries/hr'
import '../home.css'

export default function Home() {
  return (
    <>
      <Nav dict={hr} page="home" />
      <HomeContent dict={hr} />
      <Footer dict={hr} />
    </>
  )
}
