import { useState } from "react"

export default function Contacto() {
    const [formData, setFormData] = useState({
        nombre: "",
        correo: "",
        mensaje: ""
    })
    const [flagSendForm, setFlagSendForm] = useState(false)
    const [flagSuccessSendForm, setFlagSuccessSendForm] = useState(false)
    const [flagErrorSendForm, setFlagErrorSendForm] = useState(false)
    const [messageError, setMessageError] = useState({
        flag: false,
        message: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Data Form: ", formData)
        
        const nombre = formData.nombre.trim()
        const correo = formData.correo.trim()
        const mensaje = formData.mensaje.trim()

        if (nombre.length === 0 && correo.length === 0 && mensaje.length === 0) {
            setMessageError({
                flag: true,
                message: 'Todos los campos son obligatorios.'
            })
            return
        } else if (nombre.length < 3 || nombre.length > 50) {
            setMessageError({
                flag: true,
                message: 'El nombre debe tener entre 3 y 50 caracteres.'
            })
            return
        } else if (correo.length < 5 || correo.length > 100) {
            setMessageError({
                flag: true,
                message: 'El correo debe tener entre 5 y 100 caracteres.'
            })
            return
        } else if (mensaje.length < 100 || mensaje.length > 1000) {
            setMessageError({
                flag: true,
                message: 'El mensaje debe tener entre 100 y 1000 caracteres.'
            })
            return
        } else {
            setMessageError({
                flag: false,
                message: ''
            })
        }


        setFlagSendForm(true)

        setTimeout(() => {
            setFlagSuccessSendForm(true)
        }, 3000)

        setTimeout(() => {
            setFlagSuccessSendForm(false)
            setFlagErrorSendForm(true)
        }, 5000)
    }

    return(
        <section id="contacto" className="py-22">
            <div className="relative">
                <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl text-center pb-12"><span className="relative inline-block px-1 py-2 before:absolute before:inset-0 before:bg-silver before:-z-10 before:-skew-y-3"><span className="underline underline-offset-4 decoration-4 decoration-spicy-paprika">Contacto</span></span></h2>
                <div style={{cornerShape: 'scoop'}} className="absolute -top-20 right-20 w-60 h-60 bg-spicy-paprika rounded-[34%] blur-[100px] -z-10"></div>
            </div>
            <div className="max-w-[600px] w-full mx-auto">
                <form onSubmit={handleSubmit} className="bg-silver rounded-2xl p-6 sm:p-8 lg:p-12 xl:p-16 flex flex-col gap-6">
                    <label htmlFor="nombre">
                        <p className="pl-4 text-charcoal-brown font-medium underline underline-offset-2 decoration-2 text-md sm:text-lg">Nombre *</p>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            placeholder="Juanito Perez"
                            value={formData.nombre}
                            onChange={handleChange}
                            className="bg-charcoal-brown w-full rounded-full mt-1 px-4 py-2 text-font-medium text-floral-white focus:outline-spicy-paprika focus:outline-2 focus:ring-2 focus:ring-spicy-paprika focus:ring-offset-floral-white transition-all duration-300 ease-in-out"
                        />
                    </label>
                    <label htmlFor="correo">
                        <p className="pl-4 text-charcoal-brown font-medium underline underline-offset-2 decoration-2 text-md sm:text-lg">Correo *</p>
                        <input
                            type="email"
                            id="correo"
                            name="correo"
                            placeholder="juanito@gmail.com"
                            value={formData.correo}
                            onChange={handleChange}
                            className="bg-charcoal-brown w-full rounded-full mt-1 px-4 py-2 text-font-medium text-floral-white"
                        />
                    </label>
                    <label htmlFor="mensaje">
                        <p className="pl-4 text-charcoal-brown font-medium underline underline-offset-2 decoration-2 text-md sm:text-lg">Mensaje *</p>
                        <textarea
                            type="text"
                            id="mensaje"
                            name="mensaje"
                            placeholder="Necesito una cotización..."
                            value={formData.mensaje}
                            onChange={(e) => {
                                const mensaje = e.target.value
                                if (mensaje.length <= 1000) handleChange(e)
                            }}
                            className="bg-charcoal-brown w-full rounded-2xl mt-1 px-4 py-2 text-font-medium text-floral-white resize-none h-30"
                        ></textarea>
                        <p className="text-end pr-4 text-charcoal-brown font-medium">{formData.mensaje.length}/1000</p>
                    </label>
                    { (flagSendForm && !messageError.flag) &&
                        <div className="flex justify-center items-center gap-4 text-charcoal-brown font-medium underline underline-offset-6 decoration-2">
                            {!flagSuccessSendForm && !flagErrorSendForm && <div className="relative w-1 h-6 animate-spin bg-spicy-paprika before:absolute before:content-[''] before:top-1/2 before:-translate-y-1/2 before:left-1/2 before:-translate-x-1/2 before:w-6 before:h-1 before:bg-spicy-paprika"></div>}
                            {<p>{(!flagSuccessSendForm && !flagErrorSendForm) && 'Mandando correo... '}{flagSuccessSendForm && '✅ Correo enviado con éxito! ✅'}{(flagErrorSendForm && !flagSuccessSendForm) && '❌ Error al enviar correo. Por favor, inténtalo de nuevo. ❌'}</p>}
                        </div>
                    }
                    { messageError.flag &&
                        <div className="flex justify-center items-center gap-4 text-charcoal-brown font-medium underline underline-offset-6 decoration-2">
                            <p>❌ {messageError.message} ❌</p>
                        </div>
                    }
                    <div className="flex justify-end items-center">
                        <button type="submit" className="bg-charcoal-brown font-bold px-4 py-2 rounded-full hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer">Enviar</button>
                    </div>
                </form>
            </div>
        </section>
    )
}