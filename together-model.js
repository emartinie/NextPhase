// Each participant owns their own position. Only explicit shared references cross the room boundary.
export function initialStudy(reference){return {reference,following:false,returnReference:null,lastShared:0};}
export function explore(state,reference){return {...state,reference,following:false};}
export function follow(state,shared){
  if(!shared)return state;
  return {...state,reference:shared.reference,following:true,returnReference:state.following?state.returnReference:state.reference,lastShared:shared.sequence};
}
export function receive(state,shared){return state.following&&shared&&shared.sequence>state.lastShared?{...state,reference:shared.reference,lastShared:shared.sequence}:state;}
export function independent(state){return {...state,following:false};}
export function returnToOwnStudy(state){return {...state,reference:state.returnReference||state.reference,following:false,returnReference:null};}

