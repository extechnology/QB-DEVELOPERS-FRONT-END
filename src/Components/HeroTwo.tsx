import { AllProjects } from "@/Hooks/AllProjects"
import MainLoader from "./MainLoader";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function HeroTwo() {


    // ALL PROJECTS DATA 
    const { data, isError, isLoading } = AllProjects()


    const Navigate = useNavigate()


    // Check User
    useEffect(() => {

        const checkuser = () => {

            const User = sessionStorage.getItem("token")

            if (!User) {

                Navigate("/")

            }
        }

        checkuser()

    }, [])



    return (


        <>

            {/* All projects  */}
            <main className="w-full h-auto px-4">

                <h1 className="sm:text-4xl text-xl text-black font-medium text-center py-10 italic">All Projects</h1>


                <div className="sm:px-20">


                    {

                        isLoading || isError ?

                            <MainLoader />

                            :


                            data?.map((item: any, index: number) => (


                                <div key={index}>


                                    <h1 className="text-3xl text-black font-medium mb-5">{item?.Project_name}</h1>

                                    <p className="text-justify py-4 ">{item?.Project_description}</p>



                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {item?.OverallProjectImages.map((imageItem: any, index: number) => (
                                            <div className="col" key={index}>
                                                <img
                                                    src={imageItem.image}
                                                    loading="lazy"
                                                    alt="img"
                                                    className="mx-auto w-full h-auto"
                                                    data-aos="fade-up"
                                                    data-aos-duration="600"
                                                />
                                            </div>
                                        ))}
                                    </div>



                                </div>


                            ))

                    }


                </div>


            </main>



        </>





    )



}
