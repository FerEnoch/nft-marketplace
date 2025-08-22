import { GET_RECENT_NFTS } from "@/services/fetchNFTQuery"
import { queryNFTs } from "@/services/fetchNFTsData"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export function useFetchListedNft() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["nfts"],
        queryFn: () => queryNFTs(GET_RECENT_NFTS),
    })

    const memoized = useMemo(
        () => ({
            data,
        }),
        [data]
    )

    return { data: memoized, isLoading, isError }
}
