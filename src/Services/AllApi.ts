import { CommonApi } from "./CommonApi";


const Base_url = "https://sample.exstudio.in"

// Login
export const Login = async (data: any, headers: object) => {

    return await CommonApi("POST", `${Base_url}/api/token/`, data, headers)

}


// Get User Projects
export const Projects = async (headers: object) => {

    return await CommonApi("GET", `${Base_url}/projects/`, " ", headers)

}


// Get All Projects
export const GetAllProjects = async (headers: object) => {

    return await CommonApi("GET", `${Base_url}/allprojects/`, " ", headers)

}



// Get Projects images
export const GetProjectsImages = async (id: any) => {

    const params = new URLSearchParams({ id: id.toString() });

    return await CommonApi("GET", `${Base_url}/projectimages?${params.toString()}`, " ", {});

};


// Get 360 images
export const GetThreeSixtyImages = async (id: any) => {

    const params = new URLSearchParams({ id: id.toString() });

    return await CommonApi("GET", `${Base_url}/project360images?${params.toString()}`, " ", {});

};



// Get Live Projects images
export const GetLiveImages = async (id: any) => {

    const params = new URLSearchParams({ id: id.toString() });

    return await CommonApi("GET", `${Base_url}/liveupdates?${params.toString()}`, " ", {});

};
