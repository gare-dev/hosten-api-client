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
