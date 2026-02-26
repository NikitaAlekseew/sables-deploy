import React, { type JSX } from "react";


type ChildProps = {
    propsNumber: {
        number: number
    },
    user: {
        name: string
    }
    onClickMy: () => void
}

function ChildDemo({ propsNumber, user, onClickMy}: ChildProps ): JSX.Element {

    console.log('Child Render')

    return (
        <>
            <div>
                <h1>Child</h1>
                <h3>{propsNumber.number}</h3>
                <h3>{user.name}</h3>
            </div>
            <button onClick={onClickMy}>Click me</button>
        </>

    );
}

export default React.memo(ChildDemo);
