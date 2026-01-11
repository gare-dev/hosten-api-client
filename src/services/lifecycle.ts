import { AuthService } from "../core/auth";
import tokenManager from "./token-manager";

class LifecycleService {
    private intervalId?: NodeJS.Timeout;
    private authService: AuthService
    private tokenManager: tokenManager
    private refreshing = false

    constructor(authService: AuthService, tokenManager: tokenManager) {
        this.authService = authService;
        this.tokenManager = tokenManager;
    }

    start() {
        this.intervalId = setInterval(() => {
            this.checkToken();
        }, 30_000);
    }

    stop() {
        if (this.intervalId) clearInterval(this.intervalId);
    }

    private checkToken = async () => {
        if (this.refreshing) return;

        if (this.tokenManager.isExpiringSoon()) {
            this.refreshing = true;
            try {
                const token = await this.authService.refreshToken();
                this.tokenManager.set(token);
                // TODO resolver possível bug de não reconectar 
                console.log("Token refreshed successfully.");
            } finally {
                this.refreshing = false;
            }
        }
    };
}

export default LifecycleService;