export const libraryPath =
  "/Users/eladrabinovitch/dev/aztmcorego/build/lib/aztmgocore/bin/libamesh.dylib";

export const meshConfig = {
  mesh_host: "127.0.0.1",
  mesh_port: 443,
  mesh_domain: "connect.mishtamesh.net",
  mesh_use_tls: true,
  mesh_use_inline_tls: true,
  mesh_verify_cert: false,
  mesh_timeout: 15000,
  feature_peer_path: true,
  feature_peer_stream: true,
  peer_uplink_fallback_required: false,
  peer_path_policy: "prefer_peer",
};

export const demoUsers = {
  server: {
    identity: "user1@connect.mishtamesh.net",
    password: "user1pass",
  },
  client: {
    identity: "user2@connect.mishtamesh.net",
    password: "user2pass",
  },
};

export const meshHttp = {
  host: "mesh.demo.internal",
  topic: "demo/http",
};
