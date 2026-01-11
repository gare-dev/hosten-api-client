import { SocketService } from "../core/socket";
import { PM2CommandServiceClass, PM2CommandService } from "../services/command-service";
import { PM2CommandType } from "../types/command-type";


export class SocketCommandListener {
    private pm2CommandService: PM2CommandServiceClass
    private socketService: SocketService

    constructor(socketService: SocketService) {
        this.pm2CommandService = PM2CommandService
        this.socketService = socketService
    }

    public async pm2Command(data: PM2CommandType) {
        try {
            const result = await this.pm2CommandService.execute(data);

            this.socketService.emitEvent("server-command-result", {
                commandId: data.commandId,
                status: "success",
                result
            });
        } catch (err) {
            this.socketService.emitEvent("server-command-result", {
                commandId: data.commandId,
                status: "error",
                // error: err.message
            });
        }
    }
}