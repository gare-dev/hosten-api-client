export type PM2CommandType = {
    type: | "PM2_LIST" | "PM2_START" | "PM2_STOP" | "PM2_RESTART" | "PM2_LOGS";
    payload: {
        app?: string | number;
        script?: string
        options?: string
    },
    commandId?: string;
}

