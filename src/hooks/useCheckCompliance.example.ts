// This is a test file to demonstrate the useCheckCompliance hook usage

import { useCheckCompliance } from "@/hooks/useCheckCompliance"

/* 
Example usage:

const { isCompliant, isLoading, error, checkCompliance } = useCheckCompliance(userAddress)

// isCompliant: boolean | null - null when not checked yet, true/false based on compliance
// isLoading: boolean - true while checking compliance
// error: string | null - error message if compliance check failed
// checkCompliance: function - manually trigger compliance check for a specific address

// The hook automatically checks compliance when the address changes
// For manual checks: await checkCompliance("0x1234...")
*/
