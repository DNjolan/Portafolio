export default function Menu() {
    return(
        <header id="inicio">
            <nav className="flex justify-center">
                <ul className="fixed z-100 top-0 flex gap-6 justify-center items-center bg-silver/50 backdrop-blur-sm px-8 py-4 rounded-full font-medium">
                    <li><a href="#inicio" className="relative before:absolute before:-z-10 before:-bottom-[1px] before:left-0 before:right-0 before:bg-spicy-paprika before:w-0 hover:before:w-full before:transition-all before:duration-300 before:ease-in-out before:h-[3px]">Inicio</a></li>
                    <li><a href="#proyectos" className="relative before:absolute before:-z-10 before:-bottom-[1px] before:left-0 before:right-0 before:bg-spicy-paprika before:w-0 hover:before:w-full before:transition-all before:duration-300 before:ease-in-out before:h-[3px]">Proyectos</a></li>
                    <li><a href="#contacto" className="relative before:absolute before:-z-10 before:-bottom-[1px] before:left-0 before:right-0 before:bg-spicy-paprika before:w-0 hover:before:w-full before:transition-all before:duration-300 before:ease-in-out before:h-[3px]">Contacto</a></li>
                </ul>
            </nav>
        </header>
    )
}