export async function fetchAgentTruth(baseUrl: string) {
    const url = new URL("/.well-known/agent.json", baseUrl);

    const res = await fetch(url.toString(), {
        headers: { Accept: "application/json" }
    });

    if (!res.ok) return null;

    const json = await res.json();

    if (json.schema_version !== "0.1") {
        throw new Error("Unsupported agent schema");
    }

    return json;
}
