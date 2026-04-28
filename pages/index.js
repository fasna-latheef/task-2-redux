import store from "./store.js";
import { cakeBuying,cakeRestocking } from "./cake/cakeaction.js";
import { icecreamBuying,icecreamRestocking } from "./icecream/icecreamaction.js";

const unsubscribe=store.subscribe(()=>console.log("the current activity is ",store.getState()))
console.log("initial store status ",store.getState())
store.dispatch(cakeBuying(5))
store.dispatch(cakeBuying(5))
store.dispatch(cakeRestocking(6))
store.dispatch(icecreamBuying(4))
store.dispatch(icecreamRestocking(10))
unsubscribe()
