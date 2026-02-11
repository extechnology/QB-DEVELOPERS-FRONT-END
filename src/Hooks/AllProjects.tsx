import { useQuery } from "@tanstack/react-query"
import { GetAllProjects } from "@/Services/AllApi";



export const AllProjects = () => {

    return useQuery({

        queryKey: ["AllProjects"],
        queryFn: async () => {

            try {

                const token = sessionStorage.getItem("token")

                const headers = { Authorization: `Bearer ${token}` }

                const response = await GetAllProjects(headers);
                return response.data;


            } catch (error) {


                console.error("Error fetching products:", error);
                throw error;
            }


        },

        refetchOnWindowFocus: false

    })

}