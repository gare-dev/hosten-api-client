import pm2 from "pm2";

class PM2Service {
    connect(): Promise<void> {
        return new Promise((resolve, reject) => {
            pm2.connect(err => {
                if (err) reject(err);
                else resolve();
            });
        });
    }

    disconnect() {
        pm2.disconnect();
    }

    list() {
        return new Promise((resolve, reject) => {
            pm2.list((err, list) => {
                if (err) reject(err);
                else resolve(list);
            });
        });
    }

    restart(app: string | number) {
        return new Promise((resolve, reject) => {
            pm2.restart(app, err => {
                if (err) reject(err);
                else resolve(true);
            });
        });
    }

    stop(app: string | number) {
        return new Promise((resolve, reject) => {
            pm2.stop(app, err => {
                if (err) reject(err);
                else resolve(true);
            });
        });
    }

    start(script: string, options = {}) {
        return new Promise((resolve, reject) => {
            pm2.start({ script, ...options }, err => {
                if (err) reject(err);
                else resolve(true);
            });
        });
    }
}

export const pm2Service = new PM2Service();
