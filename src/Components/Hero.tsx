import { UserProjects } from "@/Hooks/UserProjects"
import { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import BlurFade from "./ui/blur-fade"
import BoxReveal from "./ui/box-reveal"
import PulsatingButton from "./ui/pulsating-button"
import MainLoader from "./MainLoader"

export default function Hero() {



    // Project Data's
    const { data, error, isLoading, isError } = UserProjects()


    const Navigate = useNavigate()


    // Check User
    useEffect(() => {

        const checkuser = () => {

            const User = sessionStorage.getItem("token")

            if (!User || error) {

                Navigate("/")

            }
        }

        checkuser()

    }, [])



    return (

        <>


            <section className="w-full">


                <div className="">

                    <div className="mx-auto h-full px-4 py-10 sm:max-w-xl md:max-w-full md:px-24 md:py-20 lg:max-w-screen-xl lg:px-8">


                        <div className="flex flex-col items-center justify-between lg:flex-row">

                            <div className="">

                                <div className="lg:max-w-xl lg:pr-5">

                                    <BoxReveal boxColor={"#5046e6"} duration={0.5}>

                                        <h2 className="mb-6 max-w-xl text-5xl leading-snug tracking-tight text-gray-900 sm:text-8xl">
                                            Welcome
                                            to
                                            <span className="my-1 inline-block text-4xl sm:text-7xl  border-b-8 border-black font-bold text-gray-900">Q-DEVELOPERS</span>
                                        </h2>
                                    </BoxReveal>

                                    <BoxReveal boxColor={"#5046e6"} duration={0.5}>
                                        <p className="text-base text-gray-700">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque it.</p>
                                    </BoxReveal>
                                </div>


                                <div className="mt-10 flex flex-col items-center md:flex-row">

                                    <a href="#projects" className="mb-3 inline-flex h-12 w-full items-center justify-center rounded bg-blue-700 px-6 font-bold tracking-wide text-white shadow-md transition duration-200 md:mr-4 md:mb-0 md:w-auto focus:outline-none hover:bg-blue-800">Explore Your Live Projects →</a>

                                </div>


                                <div className="mt-12 flex flex-col space-y-3 divide-gray-300 text-sm text-gray-700 sm:flex-row sm:space-y-0 sm:divide-x">
                                    <div className="flex max-w-xs space-x-2 px-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                    </div>
                                    <div className="flex max-w-xs space-x-2 px-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                                        </svg>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                    </div>
                                </div>


                            </div>


                            <div className="relative hidden lg:ml-32 lg:block lg:w-1/2">

                                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto my-6 h-10 w-10 animate-bounce rounded-full bg-blue-50 p-2 lg:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 17l-4 4m0 0l-4-4m4 4V3" />
                                </svg>

                                <div className="w-fit rounded-[6rem] mx-auto overflow-hidden rounded-tl-none rounded-br-none bg-orange-400">

                                    <img className="-mb-20" loading="lazy" src="/WhatsApp Image 2024-12-23 at 11.30.48_8c2d1717.jpg" alt="" />


                                </div>

                            </div>

                        </div>


                    </div>


                </div>



                {/* Projects */}
                <div className="border-t py-10 w-full" id="projects">

                    <h2 className="mb-6   text-5xl leading-snug tracking-tight text-gray-900 sm:text-7xl text-center font-medium">Projects</h2>


                    {

                        isLoading || isError ?

                            < MainLoader />

                            :

                            data?.map((item: any, index: number) => (


                                <div key={index}>

                                    <BlurFade delay={0.5} inView>




                                        <div className="border-b">

                                            <div className="m-10 overflow-hidden md:pl-8 max-w-7xl mx-auto sm:py-10" data-aos="fade-up" data-aos-duration="600">

                                                <div className="flex flex-col overflow-hidden bg-white sm:flex-row md:h-80">

                                                    <div className="flex w-full flex-col p-4 sm:w-1/2 sm:p-8 lg:w-1/2">

                                                        <h2 className="text-xl font-bold text-gray-900 md:text-2xl lg:text-5xl">{item?.project_name}</h2>
                                                        <p className="mt-2 text-lg">By Q-DEVELOPERS</p>
                                                        <p className="mt-4 mb-8 max-w-xl text-gray-500 text-[1.1rem] text-justify">{item?.project_description}</p>
                                                    </div>

                                                    <div className="order-first ml-auto h-60 w-full bg-gray-700 sm:order-none sm:h-auto sm:w-1/2 lg:w-[50%]">
                                                        <img className="h-full w-full object-cover" src={item?.full_view_img} loading="lazy" />
                                                    </div>

                                                </div>

                                            </div>


                                            <div className="max-w-7xl mx-auto" data-aos="zoom-in" data-aos-duration="600">

                                                <img src={item?.full_view_360} className="mx-auto w-full" loading="lazy" alt="" />



                                            </div>



                                            <section className="sm:py-10 py-8">

                                                <div className="max-w-screen-xl mx-auto px-4 md:px-8">

                                                    <div className="max-w-xl mx-auto sm:text-center">

                                                        <h3 className="text-gray-800 text-3xl font-semibold sm:text-6xl">
                                                            Look Inside
                                                        </h3>

                                                    </div>

                                                    <div className="sm:mt-12 mt-5">

                                                        <ul className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">

                                                            {
                                                                item?.CategorySam.map((item: any, idx: number) => (

                                                                    <li key={idx} data-aos="fade-up" data-aos-duration="600">

                                                                        <Link to={`/singleview?Value=${encodeURIComponent(item?.name)}&&id=${encodeURIComponent(item?.project)}`}>

                                                                            <div className="w-full h-60 sm:h-52 md:h-56">
                                                                                <img
                                                                                    src={item?.Category_logo}
                                                                                    className="w-full h-full object-cover object-center shadow-md rounded-xl"
                                                                                    alt={item?.name}
                                                                                    loading="lazy"
                                                                                />
                                                                            </div>
                                                                            <div className="mt-4">
                                                                                <h4 className="text-lg text-gray-700 font-semibold">{item?.name}</h4>
                                                                                <p className="text-indigo-600">{item.title}</p>
                                                                            </div>

                                                                        </Link>

                                                                    </li>

                                                                ))
                                                            }

                                                        </ul>

                                                    </div>


                                                    {/* Live images */}
                                                    <div className="mt-5 w-full flex justify-center items-center">

                                                        <Link to={`/live?Value=${encodeURIComponent(item?.project_name)}&&id=${encodeURIComponent(item?.id)}`}>

                                                            <PulsatingButton className="bg-red-600 font-bold w-52" pulseColor="#FF0000">See Live Updates</PulsatingButton>

                                                        </Link>

                                                    </div>

                                                </div>

                                            </section>

                                        </div>

                                    </BlurFade>

                                </div>

                            ))

                    }

                </div>



            </section>


        </>
    )
}
