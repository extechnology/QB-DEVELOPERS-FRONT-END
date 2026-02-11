import { useQuery } from "@tanstack/react-query"
import { Projects } from "@/Services/AllApi";



export const UserProjects = () => {

    return useQuery({

        queryKey: ["Projects"],
        queryFn: async () => {

            try {

                const token = sessionStorage.getItem("token")

                const headers = { Authorization: `Bearer ${token}` }

                const response = await Projects(headers);
                return response.data;


            } catch (error) {


                console.error("Error fetching products:", error);
                throw error; 
            }


        },

        refetchOnWindowFocus: false

    })

}