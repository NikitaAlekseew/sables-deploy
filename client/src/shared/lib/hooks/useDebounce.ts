import { useEffect, useState } from "react";

export function useDebounce(inputValue: string, delay: number): string {
    const [debounceState, setDebounsState] = useState('')

     useEffect(() => {
        const debounceTimeOut = setTimeout(() => {
            setDebounsState(inputValue)
        }, delay)

        return () => {
            clearTimeout(debounceTimeOut)
        }

    }, [inputValue, delay])


    return debounceState;
}
