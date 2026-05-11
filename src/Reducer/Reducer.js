import {  v4 as uuidv4 } from "uuid";

export default function Reducer(state,action){
switch(action.type){
    case "add":{
    const newdataadd = {
      id: uuidv4(),
      title: action.payload.title,
      description: action.payload.inputdescription,
      isComplete: false,
    };
    const add=([...state, newdataadd]);
    return add
    }
    // delet

    case "delete":{
            const delet = state.filter((e) => {
              return e.id !== action.payload.todoid;
            });
            const deleted=(delet);
            return deleted
    }
    case "edit":{
            const edit = state.map((e) => {
      if (e.id === action.payload.todoid) {
        return {
          ...e,
          title: action.payload.newtitle,
          description: action.payload.newdescription,
        };
      }
      return e;
    });
    const edided=(edit);
    return edided
    }
    case "check":{
            const check = state.map((e) => {
      if (e.id === action.payload.todoid) {
        e.isComplete = !e.isComplete;
      }
      return e; // باقي العناصر زي ما هي
    });
    const checked=(check);
    return checked
    }
    default:{
        throw new Error("unkown action is" + action.type)
    }
}
}