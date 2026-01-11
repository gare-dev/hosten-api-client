import { Pm2ProcessDTO } from "../../domain/dto/pm2-process-dto";

export function mapPm2Process(proc: any): Pm2ProcessDTO {
    return {
        pmId: proc.pm_id,
        name: proc.name,
        pid: proc.pid ?? null,

        status: proc.pm2_env.status,
        uptime: proc.pm2_env.pm_uptime,
        restarts: proc.pm2_env.restart_time,

        cpu: proc.monit.cpu,
        memory: proc.monit.memory,

        execMode: proc.pm2_env.exec_mode,
        instances: proc.pm2_env.instances,
        nodeVersion: proc.pm2_env.node_version,

        logs: {
            out: proc.pm2_env.pm_out_log_path,
            error: proc.pm2_env.pm_err_log_path,
        },
    };
}
