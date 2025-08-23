import Link from "next/link"
import NFTBox from "./NFTBox"
import { useFetchRecentlyListedNFTs } from "@/hooks/useFetchListedNft"

// Main component that uses the custom hook
export default function RecentlyListedNFTs() {
    const { recentlyListedNFTs, isPending, isError } = useFetchRecentlyListedNFTs()

    if (isPending) return <div>Loading...</div>
    if (isError) return <div>Error loading NFTs</div>

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mt-8 text-center">
                <Link
                    href="/list-nft"
                    className="inline-block py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    List Your NFT
                </Link>
            </div>
            <h2 className="text-2xl font-bold mb-6">Recently Listed NFTs</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {recentlyListedNFTs.length > 0 ? (
                    recentlyListedNFTs.map(nft => (
                        <Link href={`/buy-nft/${nft.nftAddress}/${nft.tokenId}`} key={nft.tokenId}>
                            <NFTBox
                                tokenId={nft.tokenId}
                                contractAddress={nft.nftAddress}
                                price={nft.price}
                            />
                        </Link>
                    ))
                ) : (
                    <img
                        src="/placeholder.png"
                        alt={`NFT`}
                        className="w-full h-auto max-h-96 object-contain bg-zinc-50"
                        onError={() => {
                            console.error("Error loading NFT image")
                        }}
                    />
                )}
            </div>
        </div>
    )
}
