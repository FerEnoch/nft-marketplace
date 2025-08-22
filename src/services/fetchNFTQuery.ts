export const GET_RECENT_NFTS = `query {
    allItemListeds(first: 20, orderBy: [BLOCK_NUMBER_DESC, TX_INDEX_DESC]) {
      nodes {
        blockNumber
        network
        nftAddress
        price
        tokenId
        seller
        txHash
        contractAddress
      }
    }
    allItemCanceleds {
      nodes {
        nftAddress
        tokenId
        contractAddress
      }
    }
    allItemBoughts {
      nodes {
        tokenId
        nftAddress
      }
    }
  }`
