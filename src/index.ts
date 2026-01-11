import { SocketCommandListener } from "./commands";
import { createApiInstace } from "./config/axios";
import { envs } from "./config/envs";
import { AuthService } from "./core/auth";
import HeartbeatService from "./core/heartbeat";
import { SocketService } from "./core/socket";
import LifecycleService from "./services/lifecycle";
import TokenManager from "./services/token-manager";

async function bootstrap() {
    const tokenManager = new TokenManager()
    const api = createApiInstace(envs.BASE_URL)
    const authService = new AuthService(
        api,
        envs.CLIENT_ID,
        envs.CLIENT_SECRET
    )
    const lifecycle = new LifecycleService(authService, tokenManager)
    const socketService = new SocketService(tokenManager)
    const heartbeat = new HeartbeatService(socketService)
    const PM2CommandListener = new SocketCommandListener(socketService)

    lifecycle.start()

    const token = await authService.authenticate()
    tokenManager.set(token)

    await socketService.connect()

    heartbeat.start()

    socketService.onEvent("pm2-command", (data) => {
        PM2CommandListener.pm2Command(data)
    })
}

try {
    bootstrap()
} catch (error) {
    console.error("Error during bootstrap:", error);
}