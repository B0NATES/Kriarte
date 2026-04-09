export function createWebSocketBridge(config) {
  if (!config || !config.enabled || !config.url) {
    return {
      mode: "standby",
      client: null,
      connect() {
        return null;
      },
    };
  }

  return {
    mode: "enabled",
    client: null,
    connect() {
      this.client = new WebSocket(config.url);
      return this.client;
    },
  };
}
