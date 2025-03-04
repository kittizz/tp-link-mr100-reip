import { serve } from '@hono/node-server'
import { prettyJSON } from 'hono/pretty-json'

import { Hono } from 'hono'

import { ACT, authenticate, execute } from 'tl-api'
import { NetworkPreferredMode, type LTEConfig } from './types/tp-link.js'

const app = new Hono()
app.use(prettyJSON({ space: 4 }))
app.get('/', (c) => {
    return c.text('Hello TP-Link!')
})
app.all('/reip', async (c) => {
    const {
        info,
        ...context
    }: { info: any; sessionId: string; tokenId: string } = await authenticate(
        process.env.TP_LINK_ENDPOINT,
        {
            password: process.env.TP_LINK_PASSWORD,
        }
    )
    console.log('info: %j', info)
    console.log('sess: %j', context.sessionId)
    console.log('tokn: %j', context.tokenId)

    const result = await execute(
        process.env.TP_LINK_ENDPOINT,
        [
            [
                ACT.SET,
                'LTE_WAN_CFG',
                {
                    networkPreferredMode: NetworkPreferredMode.LTE_ONLY,
                } satisfies LTEConfig,
                '2,1,0,0,0,0',
                '0,0,0,0,0,0',
            ],
            [
                ACT.SET,
                'LTE_WAN_CFG',
                {
                    networkPreferredMode: NetworkPreferredMode.LTE_PREFERRED,
                } satisfies LTEConfig,
                '2,1,0,0,0,0',
                '0,0,0,0,0,0',
            ],
        ],
        context
    )
    console.dir(result, { depth: 4 })
    return c.json({
        info,
        result,
    })
})

serve(
    {
        fetch: app.fetch,
        port: 3000,
    },
    (info) => {
        console.log(`Server is running on http://localhost:${info.port}`)
    }
)
