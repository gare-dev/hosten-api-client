import { Socket } from "socket.io-client";
import TokenManager from "../services/token-manager";
import { io } from "socket.io-client";
import { envs } from "../config/envs";
import { EventEmitter } from "events";


export class SocketService {
    private socket?: Socket

    constructor(private tokenManager: TokenManager) {
        this.tokenManager.on("token_updated", this.onTokenUpdated)
    }

    async connect() {
        this.socket = io(envs.CORE_SOCKET_URL, {
            extraHeaders: {
                token: this.tokenManager.get()
            }
        });
    }

    public emitEvent(event: string, data: any) {
        if (!this.socket) {
            throw new Error("Socket is not connected.");
        }

        this.socket.emit(event, data);
    }

    public onEvent<T = any>(event: string, callback: (data: T) => void) {
        if (!this.socket) {
            throw new Error("Socket is not connected.");
        }

        this.socket.on(event, callback);
    }

    private onTokenUpdated = (token: string) => {
        if (!this.socket) return;

        this.socket.auth = { token };
        this.socket.disconnect();
        this.socket.connect();
    }
}