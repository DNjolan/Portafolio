import Footer from "./footer/Footer";
import Menu from "./header/Menu";
import Contacto from "./main/Contacto";
import Hero from "./main/Hero";
import Projects from "./main/Projects";
import { Tecnologias } from "./main/Tecnologias";

export default function App() {
    return(
        <>
        <Menu />
        <main className="max-w-[1320px] w-full mx-auto px-2 sm:px-4 md:px-6 lg:px-8 xl:px-10">
            <Hero />
            <Projects />
            <Tecnologias />
            <Contacto />
        </main>
        <Footer />
        </>
    )
}