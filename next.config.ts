import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    async rewrites() {
        return [
            {
                source: "/api/graphql",
                destination:
                    process.env.NODE_ENV === "development"
                        ? "http://localhost:3001/graphql"
                        : process.env.NEXT_PUBLIC_GRAPHQL_PROD_API_URL!,
            },
        ]
    },
}

export default nextConfig
