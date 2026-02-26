import type { ActionProduct, Product } from "./types"


const reducer = (state: Product[], action: ActionProduct): Product[] => {
    const {type, payload} = action
    switch (type) {
        case 'AddProduct':
            return [...state, payload]
        case 'DeleteProduct':
            return state.filter((_, index) => index !== payload)
        default:
            return state
    }
}


export default reducer
