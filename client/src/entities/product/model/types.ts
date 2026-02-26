export type Product = {
    title: string,
    cost: number
}

export type Action<T, P> = {
    type: T,
    payload: P
}



export type ActionProduct = 
 | Action<'AddProduct', Product> 
 | Action<'DeleteProduct', number>
