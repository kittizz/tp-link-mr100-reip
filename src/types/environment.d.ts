declare global {
    namespace NodeJS {
        interface ProcessEnv {
            TP_LINK_ENDPOINT: string
            TP_LINK_PASSWORD: string
        }
    }
}

export {}
