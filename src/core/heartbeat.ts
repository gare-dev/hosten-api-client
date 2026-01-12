import EventEmitter from "events";
import { SocketService } from "./socket";

class HeartbeatService extends EventEmitter {
    constructor(private socketService: SocketService) {
        super()
    }

    start() {
        setInterval(() => {
            this.socketService.emitEvent("heartbeat", {
                uptime: process.uptime(),
                memory: process.memoryUsage().rss,
                timestamp: Date.now(),
            });
        }, 30_000);
    }
}

export default HeartbeatService