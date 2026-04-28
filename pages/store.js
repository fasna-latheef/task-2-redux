import {createStore,combineReducers} from 'redux'

import { CakeReducer } from './cake/cakereducer.js'
import { icecreamReducer } from './icecream/icecreamreducer.js'
const rootReducer=combineReducers({
    cake:CakeReducer,
    iceCream:icecreamReducer

})
const store=createStore(rootReducer)
export default store