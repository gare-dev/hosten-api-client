export type Pm2ProcessDTO = {
    pmId: number;
    name: string;
    pid: number | null;

    status: "online" | "stopped" | "errored";
    uptime: number;
    restarts: number;

    cpu: number;
    memory: number;

    execMode: "fork_mode" | "cluster_mode";
    instances: number;
    nodeVersion: string;

    logs: {
        out: string;
        error: string;
    };
};
