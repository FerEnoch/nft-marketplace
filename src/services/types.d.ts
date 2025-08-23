type NFTQueryType = {
    allItemListeds: {
        nodes: Array<{
            blockNumber: number
            network: string
            nftAddress: string
            price: string
            tokenId: string
            seller: string
            txHash: string
            contractAddress: string
        }>
    }
    allItemCanceleds: {
        nodes: Array<{
            nftAddress: string
            tokenId: string
            contractAddress: string
        }>
    }
    allItemBoughts: {
        nodes: Array<{
            tokenId: string
            nftAddress: string
        }>
    }
}
