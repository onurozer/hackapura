const API_BASE = "https://bot.hacka.network";

let nodeDataPromise;

export function getNodeData() {
  nodeDataPromise ||= fetch(`${API_BASE}/api/nodes/hackapura/`).then((res) => {
    if (!res.ok) throw new Error(`API responded ${res.status}`);
    return res.json();
  });
  return nodeDataPromise;
}

export function photoUrl(id) {
  return `${API_BASE}/api/photos/${id}/image`;
}
