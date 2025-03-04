# tp-link-mr100-reip

A Node.js server application for controlling TP-Link MR100 4G LTE Mobile WiFi Router. This project allows you to switch network modes between LTE-only and LTE-preferred through a simple HTTP API.

## Prerequisites

- Node.js 18 or higher
- pnpm

## Installation

1. Clone the repository:
```bash
git clone https://github.com/kittizz/tp-link-mr100-reip.git
cd tp-link-mr100-reip
```

2. Install dependencies:
```bash
pnpm i
```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following variables:
```bash
TP_LINK_ENDPOINT=http://192.168.x.x
TP_LINK_PASSWORD=your_router_password
```

## Development

Run the development server with hot reload:
```bash
pnpm dev
```

The server will start at http://localhost:3000

## Build

Build the TypeScript project:
```bash
pnpm build
```

## Production

Run the production server:
```bash
pnpm start
```

## Environment Variables

| Variable           | Description                                               |
| ------------------ | --------------------------------------------------------- |
| `TP_LINK_ENDPOINT` | The URL of your TP-Link router (e.g., http://192.168.1.1) |
| `TP_LINK_PASSWORD` | The admin password for your router                        |

## API Endpoints

### GET /
Returns a simple "Hello TP-Link!" message

### ALL /reip
Triggers network mode switching between LTE-only and LTE-preferred modes for change ip address

## Environment

- Built with [Hono](https://hono.dev/) - Fast, Lightweight, Web-standards Web Framework
- Uses TypeScript for type safety
- Runs on Node.js server

## Dependencies

- @hono/node-server - HTTP server for Hono
- hono - Web framework
- tl-api - TP-Link API client
- TypeScript for development

## License

MIT