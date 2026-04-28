
export const BUY_ICECREAM="BUY_ICECREAM"
export const RESTOCK_ICECREAM="RESTOCK_ICECREAM"

export const initialIcecreamState={
    noOfIcecreams:10
}

export function icecreamBuying(value){
    return{
        type:BUY_ICECREAM,
        payload:value

    }
}
export function icecreamRestocking(value){
    return{
        type:RESTOCK_ICECREAM,
        payload:value,

    }
}

