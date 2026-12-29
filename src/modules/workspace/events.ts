export const workspaceEvent = "lumo:workspace-updated";
export function announceWorkspaceChange() {
  if (typeof window !== "undefined")
    window.dispatchEvent(new Event(workspaceEvent));
}
