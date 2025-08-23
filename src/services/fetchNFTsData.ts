import { config } from "./config"

export async function queryNFTs(query: string): Promise<NFTQueryType> {
    const response = await fetch(config.LOCAL_INDEXER_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            query,
        }),
    })

    const responseBody = await response.json()
    if (responseBody.errors) {
        throw new Error("Failed to fetch NFTs")
    }

    return responseBody.data
}
