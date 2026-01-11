import { envs } from "../config/envs"
import HttpClient from "../types/http-client"

export class AuthService {
    constructor(
        private http: HttpClient,
        private clientId: string,
        private clientSecret: string
    ) { }

    async authenticate() {
        try {
            const { token } = await this.http.post("/server/auth", {
                clientId: this.clientId,
                clientSecret: this.clientSecret
            })

            return token
        } catch (error) {
            throw error
        }
    }

    async refreshToken() {
        try {
            const { token } = await this.http.post("/server/auth", {
                clientId: this.clientId,
                clientSecret: this.clientSecret
            })
            return token
        } catch (error) {
            throw error
        }
    }
}