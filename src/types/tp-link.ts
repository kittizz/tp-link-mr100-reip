enum NetworkPreferredMode {
    UMTS_ONLY = '1',
    LTE_ONLY = '2',
    LTE_PREFERRED = '3',
}

interface LTEConfig {
    networkPreferredMode?: NetworkPreferredMode
    profileID?: string
    profileName?: string
    pdpType?: string
    ipv4ApnType?: string
    ipv4Apn?: string
    ipv4Username?: string
    ipv4Password?: string
    ipv4AuthType?: string
    ipv6ApnType?: string
    ipv6Apn?: string
    ipv6Username?: string
    ipv6Password?: string
    ipv6AuthType?: string
    profileAction?: string
    activeProfile?: string
}

export type { LTEConfig }
export { NetworkPreferredMode }
