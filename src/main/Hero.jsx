export default function Hero() {
    return(
        <section className="flex justify-evenly items-center gap-12 max-w-[900px] mx-auto mt-30">
            <div className="flex-1/2 flex justify-end relative">
                <img
                    src="https://res.cloudinary.com/dugj0ugxo/image/upload/v1774641443/yo_zqfe83.jpg"
                    alt="Foto de Perfil"
                    width={320}
                    height={320}
                    className="rounded-full aspect-square object-[0px_-26px] object-cover w-full h-full max-w-[320px] max-h-[320px] border-2 border-silver"
                />
                <div style={{cornerShape: "scoop"}} className="absolute -top-25 left-0 bg-spicy-paprika w-60 h-60 rounded-[34%] -z-10 blur-[100px]"></div>
            </div>
            <div className="flex-1/2 relative">
                <h1 className="underline underline-offset-2 decoration-spicy-paprika text-xl sm:text-2xl lg:text-3xl xl:text-4xl">I'm <span className="relative inline-block py-1 before:absolute before:bg-silver before:inset-0 before:-skew-y-3 before:-z-10"><span className="text-floral-white">Daniel Nieto</span></span></h1>
                <p className="pt-2">Full Stack Web Developer Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veritatis repudiandae dolore eaque ipsam ut. Repellendus, quaerat necessitatibus commodi sit suscipit dolorem eos? Velit quasi odit, quos mollitia fuga quo quae.</p>
                <div style={{cornerShape: "scoop"}} className="absolute top-10 right-0 bg-spicy-paprika w-60 h-60 rounded-[34%] -z-10 blur-[100px]"></div>
            </div>
        </section>
    )
}