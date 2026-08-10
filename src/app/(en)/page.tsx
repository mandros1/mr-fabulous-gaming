import Nav from '../components/Nav'
import Footer from '../components/Footer'
import HomeContent from '../components/HomeContent'
import { en } from '@/dictionaries/en'
import '../home.css'

export default function Home() {
  return (
    <>
      <Nav dict={en} page="home" />
      <HomeContent dict={en} />
      <Footer dict={en} />
    </>
  )
}
