"use client"

import RecentlyListedNFTs from "@/components/RecentlyListed"

export default function Home() {
    return (
        <main>
            <div className="flex items-center justify-center p-4 md:p-6 xl:p-8">
                <RecentlyListedNFTs />
            </div>
        </main>
    )
}
