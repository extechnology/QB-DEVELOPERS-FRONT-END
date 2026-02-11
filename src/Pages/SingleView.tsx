import { useLocation } from "react-router-dom";
import { GetProjectsImages, GetThreeSixtyImages } from "@/Services/AllApi";
import { useEffect, useState } from "react";
import MainLoader from "@/Components/MainLoader";


export default function SingleView() {


    const location = useLocation();

    const queryParams = new URLSearchParams(location.search);

    const value = decodeURIComponent(queryParams.get('Value') ?? '');

    const id = decodeURIComponent(queryParams.get('id') ?? '');


    interface Inter {
        image: string;
        category: string;
        id: number;
        project: number;
    }


    const [Images, SetImages] = useState([])

    const [Loading, SetLoading] = useState(true)

    const [ThreeSixty, SetThreeSixty] = useState<Partial<Inter>>({})


    // IMAGES FILTER
    useEffect(() => {


        const ProjectImages = async () => {

            try {

                const response = await GetProjectsImages(id);

                if (response.status >= 200 && response.status <= 300) {

                    const filtered = response.data?.filter((item: any) => item?.category === value && item?.project === parseInt(id));

                    SetImages(filtered)

                    SetLoading(false)

                }
            }
            catch (err) {

                SetLoading(true)
                console.log(err);
                throw (err)


            }

        }



        const Project360 = async () => {

            try {

                const response = await GetThreeSixtyImages(id);

                if (response.status >= 200 && response.status <= 300) {

                    const filtered = response.data?.find((item: any) => item?.category === value && item?.project === parseInt(id));

                    SetThreeSixty(filtered)

                    SetLoading(false)

                }
            }
            catch (err) {

                SetLoading(true)
                console.log(err);
                throw (err)


            }

        }


        ProjectImages();

        Project360()

        window.scrollTo(0, 0)



    }, [])





    return (


        <>



            <main className="w-full h-auto px-4">


                <h1 className="sm:text-7xl text-5xl text-black font-medium text-center py-10 italic">{value} VIEW</h1>



                <div className="sm:px-20">

                    {/* Images */}
                    {

                        Loading ?

                            <div className="h-[90vh] w-full">

                                <MainLoader />

                            </div>

                            :

                            Images?.map((item: any, index: number) => (

                                <img key={index} src={item?.image} loading="lazy" className="w-full mb-7 mx-auto" alt="img" data-aos="fade-up" data-aos-duration="600" />

                            ))

                    }


                    {/* 360 Images */}
                    {

                        Loading ?

                            <MainLoader />

                            :

                            <img src={ThreeSixty?.image} loading="lazy" className="w-full mt-7 mx-auto" alt="img" data-aos="fade-up" data-aos-duration="600" />

                    }

                </div>




            </main>


        </>


    )



}
