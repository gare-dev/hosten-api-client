import { SocketCommandListener } from "./commands";
import { createApiInstace } from "./config/axios";
import { envs } from "./config/envs";
import { AuthService } from "./core/auth";
import HeartbeatService from "./core/heartbeat";
import { SocketService } from "./core/socket";
import LifecycleService from "./services/lifecycle";
import TokenManager from "./services/token-manager";

const RETRY_DELAY = 10000;

function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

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

    const token = await authService.authenticate()
    tokenManager.set(token)

    lifecycle.start()

    await socketService.connect()

    heartbeat.start()

    socketService.onEvent("pm2-command", (data) => {
        PM2CommandListener.pm2Command(data)
    })
}

async function startWithRetry() {
    while (true) {
        try {
            console.log("Starting connection...");
            await bootstrap();
            console.log("Connected successfully!");
            break;
        } catch (error) {
            console.error("Error connecting.");
            console.log(`Trying to reconnect in ${RETRY_DELAY / 1000} seconds...`);
            await sleep(RETRY_DELAY);
        }
    }
}

startWithRetry().catch((error) => {
    console.error("Erro fatal não capturado:", error);
    process.exit(1);
});