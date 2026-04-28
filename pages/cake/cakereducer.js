import {initialCakeState,BUY_CAKE,RESTOCK_CAKE} from "./cakeaction.js"

export function CakeReducer(state=initialCakeState,action){

    switch(action.type){
        case BUY_CAKE:
            return{
                noOfCakes:state.noOfCakes-action.payload
            }
            case RESTOCK_CAKE:
            return{
                noOfCakes:state.noOfCakes+action.payload
            }
            

            default:
                return state
    }
    }

