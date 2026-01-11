import { mapPm2Process } from "../infra/pm2/pm2-mapper";
import { PM2CommandType } from "../types/command-type";
import { pm2Service } from "./pm2-service";

export class PM2CommandServiceClass {
    async execute(data: PM2CommandType) {
        await pm2Service.connect();

        try {
            switch (data.type) {
                case "PM2_LIST":
                    return (await pm2Service.list() as []).map(mapPm2Process)

                case "PM2_RESTART":
                    return await pm2Service.restart(data.payload.app!);

                case "PM2_STOP":
                    return await pm2Service.stop(data.payload.app!);

                case "PM2_START":
                    return await pm2Service.start(
                        data.payload.script!,
                        data.payload.options
                    );
                default:
                    throw new Error("Unknown command");
            }
        } finally {
            pm2Service.disconnect();
        }
    }
}

export const PM2CommandService = new PM2CommandServiceClass();
