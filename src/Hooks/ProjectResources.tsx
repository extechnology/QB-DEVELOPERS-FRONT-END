import { useQuery } from "@tanstack/react-query"
import { GetLiveImages } from "@/Services/AllApi";


// Live Images
export const Live = (id: any) => {

    return useQuery({

        queryKey: ["Live", id],
        queryFn: async () => {

            if (!id) {
                
                throw new Error("ID is required to fetch projects.");
            }
            try {

                const response = await GetLiveImages(id);
                return response.data;


            } catch (error) {


                console.error("Error fetching products:", error);
                throw error;
            }


        },

        refetchOnWindowFocus: false

    })

}