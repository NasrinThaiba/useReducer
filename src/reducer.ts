export type cartItem = {
        id : number;
        name : string;
        quantity : number;
    };

export type cartState = {
    items : cartItem[];
}

export type cartAction = 
{type : "ADD-ITEM"; payload: {id: number; name: string}} | 
{type : "REMOVE-ITEM"; payload: {id: number}} | {type : "CLEAR-CART"}

export function cartReducer(state: cartState, action: cartAction) : cartState {

    switch (action.type) {
        case "ADD-ITEM" : {
            const existsItem = state.items.some(i => i.id === action.payload.id);

            const newItems = existsItem 
            ? state.items.map(item => item.id === action.payload.id ? {...item, quantity : item.quantity + 1} : item) 
            : [...state.items, {...action.payload, quantity : 1}];

            return {items : newItems}
        }

        case "REMOVE-ITEM" : {
            return {
                items : state.items.filter(item => item.id !== action.payload.id)
            }
        }

        case "CLEAR-CART" : {
            return {
                items : []
            }
        }

        default : throw new Error("Unknown action type")
    }

}