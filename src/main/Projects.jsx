import { useState } from "react";

export default function Projects() {
    const [projectOne, setProjectOne] = useState(false);
    const [projectTwo, setProjectTwo] = useState(false);

    return(
        <section id="proyectos" className="py-22">
            <div><h2 className="text-center text-xl sm:text-2xl lg:text-3xl xl:text-4xl underline underline-offset-2 decoration-spicy-paprika">Projects</h2></div>
            <div className="mt-12 grid grid-cols-6 grid-rows-[repeat(6,auto)]">
                <div
                    className="col-span-2 relative h-[500px]"
                    onMouseEnter={() => setProjectOne(true)}
                    onMouseLeave={() => setProjectOne(false)}
                >
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774642825/cumbrexbox_hlaqn4.png"
                        alt="Hero Cumbres Box"
                        id="effect"
                        className="rounded-tl-3xl object-top object-cover w-full h-full"
                    />
                    <a href="https://cumbresbox.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 rounded-tl-3xl bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectOne ? "opacity-100" : "opacity-0")}>
                        <p className="px-2 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-2">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
                <div
                    className="col-span-4 relative h-[500px]"
                    onMouseEnter={() => setProjectTwo(true)}
                    onMouseLeave={() => setProjectTwo(false)}
                >
                    <img
                        src="https://res.cloudinary.com/dugj0ugxo/image/upload/q_auto:good,f_auto/v1774644577/visiontechnology_wgpjqk.png"
                        alt="Hero Cumbres Box"
                        className="rounded-tr-3xl object-[0px_0px] object-cover w-full h-full"
                    />
                    <a href="https://visiontechnology.cl/" target="_blank" className={`absolute top-0 bottom-0 left-0 right-0 rounded-tr-3xl bg-charcoal-brown/40 backdrop-blur-md flex flex-col gap-6 justify-between items-center py-12 transition-all duration-400 ease-in-out cursor-pointer ` + (projectTwo ? "opacity-100" : "opacity-0")}>
                        <p className="px-2 text-pretty">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium id, maiores a labore aliquam quia delectus voluptatem consequatur tempore? Itaque vitae perferendis temporibus. Neque voluptate, corrupti voluptates enim impedit quia exercitationem. Velit, delectus? Id perspiciatis voluptas maxime, asperiores error quasi!</p>
                        <div className="w-full flex justify-end items-center px-2">
                            <button className="bg-floral-white text-carbon-black font-bold px-4 py-2 rounded-full hover:scale-106 transition-all duration-300 ease-in-out cursor-pointer">View project</button>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    )
}