# TypeScriptSDK-Demo

This repository is a simple external consumer demo for the AZTM TypeScript SDK.

It proves that the SDK can be used from outside the SDK repo to:

- log into the mesh through the auth/bootstrap layer
- intercept outbound HTTP requests on the client side
- receive and handle those requests on the server side through Express
- carry the full request/response flow over AZTM instead of the public network

## Repository Layout

- [client/index.js](/Users/eladrabinovitch/dev/TypeScriptSDK-Demo/client/index.js)
  - logs in as the mesh client
  - enables HTTP interception
  - sends demo `fetch()` requests over AZTM
- [server/index.js](/Users/eladrabinovitch/dev/TypeScriptSDK-Demo/server/index.js)
  - logs in as the mesh server
  - hooks Express into `Session.onMessage()`
  - serves real mesh-backed routes
- [shared/config.js](/Users/eladrabinovitch/dev/TypeScriptSDK-Demo/shared/config.js)
  - holds the real dylib path
  - holds ejabberd session config for both sides
  - holds the demo identities and mesh HTTP topic

## Dependency Model

This demo consumes the SDK directly from the local sibling checkout:

- `@aztm/sdk`: `file:../TypeScriptSDK`

That means it always uses the latest code from your local `TypeScriptSDK` repository.

## Prerequisites

Make sure these are already working locally:

1. the Go core dylib exists at:
   - `/Users/eladrabinovitch/dev/aztmcorego/build/lib/aztmgocore/bin/libamesh.dylib`
2. local ejabberd is running on:
   - `127.0.0.1:443`
3. the SDK repo is checked out and built from the latest branch you want to demo

## Install

From this repo:

```bash
cd /Users/eladrabinovitch/dev/TypeScriptSDK-Demo
npm install
```

## Run The Demo

Open two terminals.

Terminal 1:

```bash
cd /Users/eladrabinovitch/dev/TypeScriptSDK-Demo
npm run server
```

Terminal 2:

```bash
cd /Users/eladrabinovitch/dev/TypeScriptSDK-Demo
npm run client
```

Expected result:

- the server logs into ejabberd through the SDK
- the client logs into ejabberd through the SDK
- the client intercepts `fetch()` requests for `mesh.demo.internal`
- those requests are routed over AZTM to the server session
- Express handles:
  - `GET /demo/health`
  - `POST /demo/echo`
- the client receives normal JSON HTTP responses back through the SDK

## Why This Is Useful

This repo is meant to be a simple but convincing proof that the TypeScript SDK works as an external dependency and not only inside its own test suite.

It demonstrates:

- auth/bootstrap usage
- client interception usage
- server mesh usage
- real mesh traffic over ejabberd
