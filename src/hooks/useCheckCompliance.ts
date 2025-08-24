import { useState, useEffect } from "react"

interface UseCheckComplianceReturn {
    isCompliant: boolean | null
    isLoading: boolean
    error: string | null
    checkCompliance: (address: string) => Promise<boolean>
}

export function useCheckCompliance(address?: string): UseCheckComplianceReturn {
    const [isCompliant, setIsCompliant] = useState<boolean | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const checkCompliance = async (addressToCheck: string): Promise<boolean> => {
        if (!addressToCheck) return false

        setIsLoading(true)
        setError(null)

        try {
            const response = await fetch("/api/complience", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    address: addressToCheck,
                }),
            })

            if (!response.ok) {
                throw new Error("Network response was not ok")
            }

            const data = await response.json()
            const complianceResult = data.isApproved

            setIsCompliant(complianceResult)
            return complianceResult
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error"
            console.error("Error checking compliance:", error)
            setError(errorMessage)
            setIsCompliant(false)
            return false
        } finally {
            setIsLoading(false)
        }
    }

    // Automatically check compliance when address changes
    useEffect(() => {
        if (address) {
            checkCompliance(address)
        } else {
            setIsCompliant(null)
            setError(null)
        }
    }, [address])

    return {
        isCompliant,
        isLoading,
        error,
        checkCompliance,
    }
}
