import { GET_RECENT_NFTS } from "@/services/fetchNFTQuery"
import { queryNFTs } from "@/services/fetchNFTsData"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export function useFetchRecentlyListedNFTs() {
    const { data, isPending, isError } = useQuery({
        queryKey: ["recentNFTs"],
        queryFn: () => queryNFTs(GET_RECENT_NFTS),
    })

    const memoized = useMemo(() => {
        if (!data) return []

        const allItemsCancelled = data.allItemCanceleds.nodes
        const allItemsBought = data.allItemBoughts.nodes

        console.log({ allItemsCancelled })
        console.log({ allItemsBought })
        console.log({ "raw listed": data.allItemListeds.nodes })

        const allItemsListed = data.allItemListeds.nodes.filter(nft => {
            const bought = allItemsBought.some(boughtNft => boughtNft.tokenId === nft.tokenId)
            const cancelled = allItemsCancelled.some(
                canceledNft => canceledNft.tokenId === nft.tokenId
            )
            return !bought && !cancelled
        })

        return allItemsListed.slice(0, 20)
    }, [data])

    return { recentlyListedNFTs: memoized, isPending, isError }
}
