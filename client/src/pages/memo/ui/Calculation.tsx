import { useMemo, useState } from "react";

const exapsiveFunctionCalc = (number: number) => {
    console.log('Очень дорогие вычисления')
    let result = 0
    for (let i = 0; i < 1000000; i++){
        result += number
    }
    return result
}

function Calculation() {

    const [number, setNumber] = useState(1)

    const result = useMemo(() => exapsiveFunctionCalc(number), [number])


    return (
        <>
            <h1>Результат: {result}</h1>
            <input type="text" onChange={(e) => setNumber(Number(e.target.value))}/>
        </>
    );
}

export default Calculation;
