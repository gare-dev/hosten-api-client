import { jwtDecode } from "jwt-decode";
import { EventEmitter } from "events";

class TokenManager extends EventEmitter {
    private token: string | null = null;
    private exp: number | null = null;

    set(token: string) {
        this.token = token;

        this.emit("token_updated", token)
        const decoded = jwtDecode<{ exp: number }>(token);
        this.exp = decoded.exp;
    }

    get() {
        if (!this.token) {
            throw new Error("Token not initialized");
        }
        return this.token;
    }

    isExpiringSoon(seconds = 120) {
        if (!this.exp) return true;
        const now = Math.floor(Date.now() / 1000);
        return now >= this.exp - seconds;
    }

    clear() {
        this.token = null;
        this.exp = null;
    }
}

export default TokenManager