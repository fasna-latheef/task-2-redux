import { initialIcecreamState,BUY_ICECREAM,RESTOCK_ICECREAM } from "./icecreamaction.js"
import { BUY_CAKE } from "../cake/cakeaction.js";

export function icecreamReducer(state=initialIcecreamState,action){

    switch(action.type){
        case BUY_ICECREAM:
            return{
                noOfIcecreams:state.noOfIcecreams-action.payload
            }
            case RESTOCK_ICECREAM:
            return{
                noOfIcecreams:state.noOfIcecreams+action.payload
            }
             case BUY_CAKE:
      return {
        ...state,
         noOfIcecreams: state.noOfIcecreams - action.payload
      };
            default:
                return state
    }
    }