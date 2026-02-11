import { useLocation } from "react-router-dom";
import { Live } from "@/Hooks/ProjectResources";
import MainLoader from "@/Components/MainLoader";


export default function LiveImages() {

    // Getting Query Params
    const location = useLocation();

    const queryParams = new URLSearchParams(location.search);

    const value = decodeURIComponent(queryParams.get('Value') ?? '');

    const id = decodeURIComponent(queryParams.get('id') ?? '');


    // Data Of Live Images
    const { data, isLoading, isError } = Live(id)

    
    window.scrollTo(0, 0)


    return (


        <>

            <main className="w-full h-auto">


                <h1 className="sm:text-5xl text-[1.3rem] font-bold sm:font-medium italic text-center mt-5">LIVE UPDATES OF {value.toUpperCase()}</h1>


                {

                    isLoading || isError ?

                        <MainLoader />

                        :

                        data.length > 0 ?

                            data?.map((item: any, idx: number) => (


                                <div className="sm:px-16 mt-6 sm:mb-16 mb-10" key={idx} data-aos="fade-up" data-aos-duration="600">


                                    <img src={item?.image} className="w-full mx-auto" loading="lazy" alt={item?.update} />


                                    <p className="text-center font-bold  italic sm:text-2xl">{item?.update}</p>

                                    <p className="italic text-center font-medium text-sm sm:text-base">
                                        Last Updated on {new Date(item?.date).toLocaleString("en-IN", {
                                            timeZone: "Asia/Kolkata",
                                            weekday: "long",
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </p>

                                </div>

                            ))

                            :

                            <div>

                                <h1 className="text-2xl font-medium italic text-center mt-5">No Live Images Found..!</h1>

                            </div>

                }





            </main>


        </>


    )
}
