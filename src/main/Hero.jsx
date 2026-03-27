export default function Hero() {
    return(
        <section className="flex justify-evenly items-center gap-12 max-w-[900px] mx-auto mt-30">
            <div className="flex-1/2 flex justify-end">
                <img
                    src="https://res.cloudinary.com/dugj0ugxo/image/upload/v1774641443/yo_zqfe83.jpg"
                    alt="Foto de Perfil"
                    width={320}
                    height={320}
                    className="rounded-full aspect-square object-[0px_-26px] object-cover w-full h-full max-w-[320px] max-h-[320px] border-2 border-silver"
                />
            </div>
            <div className="flex-1/2">
                <h1 className="underline underline-offset-2 decoration-spicy-paprika text-xl sm:text-2xl lg:text-3xl xl:text-4xl">I'm Daniel Nieto</h1>
                <p className="pt-2">Full Stack Web Developer Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veritatis repudiandae dolore eaque ipsam ut. Repellendus, quaerat necessitatibus commodi sit suscipit dolorem eos? Velit quasi odit, quos mollitia fuga quo quae.</p>
            </div>
        </section>
    )
}