import { useState } from "react";

export default function Projects() {
    const [projectOne, setProjectOne] = useState(false)
    const [projectTwo, setProjectTwo] = useState(false)
    const [projectThree, setProjectThree] = useState(false)
    const [projectFour, setProjectFour] = useState(false)
    const [projectFive, setProjectFive] = useState(false)
    const [projectSix, setProjectSix] = useState(false)

    return(
        <section id="proyectos" className="py-22">
            <div><h2 className="text-center text-xl sm:text-2xl lg:text-3xl xl:text-4xl"><span className="relative inline-block px-1 py-2 before:absolute before:inset-0 before:bg-silver before:-z-10 before:-skew-y-3"><span className="underline underline-offset-4 decoration-4 decoration-spicy-paprika">Projects</span></span></h2></div>
            <div className="relative overflow-hidden mt-12 grid grid-cols-6 grid-rows-[repeat(6,auto)] gap-2 before:absolute before:content-[''] before:top-1/2 before:-translate-y-1/2 before:left-1/2 before:-translate-x-1/2 before:w-250 before:h-250 before:bg-spicy-paprika/60 before:rounded-full before:blur-[200px]">
                {/* Cumbres Box */}
                <div
                    className="col-span-6 md:col-span-2 relative h-auto max-h-[800px] md:h-[500px]"
                    onMouseEnter={() => setProjectOne(true)}
                    onMouseLeave={() => setProjectOne(false)}
                >
                    <p className="absolute top-4 right-4 bg-silver text-carbon-black font-bold px-4 py-2 rounded-full">Cumbrex Box</p>
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774642825/cumbrexbox_hlaqn4.png"
                        alt="Hero Cumbres Box"
                        id="effect"
                        className="border-4 border-silver rounded-t-3xl md:rounded-tl-3xl object-top object-cover w-full h-full"
                    />
                    <a href="https://cumbresbox.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 rounded-tl-3xl bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectOne ? "opacity-100" : "opacity-0")}>
                        <p className="px-4 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-4">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
                {/* TargetIdeals */}
                <div
                    className="col-span-6 md:col-span-4 relative h-[500px]"
                    onMouseEnter={() => setProjectTwo(true)}
                    onMouseLeave={() => setProjectTwo(false)}
                >
                    <p className="absolute top-4 right-4 text-carbon-black bg-silver rounded-full px-4 py-2 font-bold">TargetIdeals</p>
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774874531/targetideals_ygrwwp.png"
                        alt="TargetIdeals"
                        className="border-4 border-silver rounded-tr-3xl object-cover w-full h-full"
                    />
                    <a href="https://www.targetideals.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 rounded-tr-3xl bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectTwo ? "opacity-100" : "opacity-0")}>
                        <p className="p-4 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-4">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
                {/* Bodega Económica */}
                <div
                    className="col-span-6 md:col-span-3 relative h-[500px]"
                    onMouseEnter={() => setProjectThree(true)}
                    onMouseLeave={() => setProjectThree(false)}
                >
                    <p className="absolute top-4 right-4 text-carbon-black bg-silver rounded-full px-4 py-2 font-bold">Bodega Económica</p>
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774874632/bodegaeconomica_ocxyt4.png"
                        alt="Bodega Económica"
                        className="border-4 border-silver object-cover w-full h-full"
                    />
                    <a href="https://www.bodegaeconomica.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectThree ? "opacity-100" : "opacity-0")}>
                        <p className="p-4 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-4">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
                {/* Vision Technology */}
                <div
                    className="col-span-6 md:col-span-3 relative h-[500px]"
                    onMouseEnter={() => setProjectFour(true)}
                    onMouseLeave={() => setProjectFour(false)}
                >
                    <p className="absolute top-4 right-4 text-carbon-black bg-silver rounded-full px-4 py-2 font-bold">Vision Technology</p>
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774644577/visiontechnology_wgpjqk.png"
                        alt="Vision Technology"
                        className="border-4 border-silver object-cover w-full h-full"
                    />
                    <a href="https://visiontechnology.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectFour ? "opacity-100" : "opacity-0")}>
                        <p className="p-4 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-4">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
                {/* Gestor TargetIdeals */}
                <div
                    className="col-span-6 md:col-span-4 relative h-[500px]"
                    onMouseEnter={() => setProjectFive(true)}
                    onMouseLeave={() => setProjectFive(false)}
                >
                    <p className="absolute top-4 right-4 text-carbon-black bg-silver rounded-full px-4 py-2 font-bold">Gestor TargetIdeals</p>
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774874839/gestor_targetideals_hiy0bf.png"
                        alt="Gestor TargetIdeals"
                        className="border-4 border-silver rounded-bl-3xl object-cover w-full h-full"
                    />
                    <a href="/" className={`absolute top-0 bottom-0 left-0 right-0 rounded-bl-3xl bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectFive ? "opacity-100" : "opacity-0")}>
                        <p className="p-4 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-4">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
                {/* Winter Chile */}
                <div
                    className="col-span-6 md:col-span-2 relative h-auto max-h-[800px] md:h-[500px]"
                    onMouseEnter={() => setProjectSix(true)}
                    onMouseLeave={() => setProjectSix(false)}
                >
                    <p className="absolute top-4 right-4 text-carbon-black bg-silver rounded-full px-4 py-2 font-bold">Winter Chile</p>
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774874764/winterchile_mwqbt2.png"
                        alt="Winter Chile"
                        className="border-4 border-silver rounded-br-3xl object-cover w-full h-full"
                    />
                    <a href="https://www.winterchile.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 rounded-br-3xl bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectSix ? "opacity-100" : "opacity-0")}>
                        <p className="p-4 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-4">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    )
}