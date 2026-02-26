import { useContext, useReducer } from "react";
import { productReducer } from "@/entities/product";
import type { Product } from "@/entities/product";
import { ThemeContext } from "@/features/theme-toggle";


function UseReducerPage() {

    const theme = useContext(ThemeContext)

    console.log(theme)

    const [products, dispatch] = useReducer(productReducer, [])


    const submitHandler: React.SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault()

        const formData = Object.fromEntries(new FormData(event.target)) as {title: string, cost: string}

        const newProduct: Product = {...formData, cost: Number(formData.cost)}

        dispatch({type: 'AddProduct', payload: newProduct})

    }

    const deleteHandler= (index: number) => {
        dispatch({type: 'DeleteProduct', payload: index})
    }

    console.log('products', products)

    return (
    <>
        <h1>UseReducer</h1>
        <form onSubmit={submitHandler}>
            <label htmlFor="title">Название</label>
            <input type="text" name="title"/>
            <label htmlFor="cost">Цена</label>
            <input type="text" name="cost" />
            <input type="submit" value="Создать" />
        </form>
        <div>
            {products.length > 0 && products.map((product, index) => <div key={product.title+index}>
                <h3>Название: {product.title}</h3>
                <h3>Цена: {product.cost}</h3>
                <button onClick={() => deleteHandler(index)}>Удалить</button>
            </div>)}
        </div>
    </>
);
}

export default UseReducerPage;
