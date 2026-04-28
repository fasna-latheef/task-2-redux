
export const BUY_CAKE="BUY_CAKE"
export const RESTOCK_CAKE="RESTOCK_CAKE"

export const initialCakeState={
    noOfCakes:10
}

export function cakeBuying(value){
    return{
        type:BUY_CAKE,
        payload:value

    }
}
export function cakeRestocking(value){
    return{
        type:RESTOCK_CAKE,
        payload:value,

    }
}

