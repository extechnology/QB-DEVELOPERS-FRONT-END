import axios from "axios";


export const CommonApi = async (reqmethod: string, apiurl: string, reqbody: any, headers: object) => {



    const config = {


        headers: headers ? headers : { 'Content-Type': 'application/json' },
        method: reqmethod,
        url: apiurl,
        data: reqbody,

    }


    return await axios(config).then((res) => { return res }).catch((err) => { return err })


}