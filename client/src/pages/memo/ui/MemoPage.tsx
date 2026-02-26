import { useCallback, useEffect, useMemo, useState } from "react";
import ChildDemo from "./ChildDemo";
import Calculation from "./Calculation";
import DataFetcher from "./DataFetcher";


function MemoPage() {
    const [count, setCount] = useState<number>(0)
    const [user] = useState({name: 'Nikita'})
    
    console.log('Parent Render')
    
    const number = useMemo(() => {
        return {
            number: 4
        }
    }, [])

    function ckickMe2(arg1: unknown){
        return arg1
    }
    

    const onClickMy = useCallback(() => {
        console.log(ckickMe2(user))
    }, [user])

    useEffect(() => {
        const setIntervalCount = setInterval(() => {
            setCount(prev => prev + 1)
        }, 1000)

        return () => {
            clearInterval(setIntervalCount)
        }
    }, [])

    return (
        <div>
            <h1>Parent Component</h1>
            <h3>{count}</h3>
            <ChildDemo propsNumber={number} user={user} onClickMy={onClickMy}/>
            <Calculation />
            <DataFetcher />
        </div>
    );
}

export default MemoPage;
