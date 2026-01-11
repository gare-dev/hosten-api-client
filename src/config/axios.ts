import axios, { AxiosInstance } from "axios";
import HttpClient from "../types/http-client";


export function createApiInstace(baseURL: string): HttpClient {
    const instance = axios.create({
        timeout: 30000,
        baseURL: baseURL,
        headers: {
            "Content-Type": "application/json",
        },
        responseType: "json",
    });

    return {
        async post(url, body) {
            const res = await instance.post(url, body);
            return res.data
        }
    }
}



// class _Api {
//     private _instance: AxiosInstance;
//     private _baseUrl: string;

//     constructor(apiBaseUrl: string) {
//         this._baseUrl = apiBaseUrl;

//         this._instance = axios.create({
//             timeout: 30000,
//             baseURL: this._baseUrl,
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             responseType: "json",
//         });

//         this._instance.interceptors.response.use((response) => {
//             return { ...response, data: handleDates(response.data) };
//         });
//     }
// }

// const Api = new _Api(envs.BASE_URL ?? "");

// export default Api;

