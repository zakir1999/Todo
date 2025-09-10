import { createSlice, nanoid } from '@reduxjs/toolkit';
import initialState  from '../../data/todo';
const todoSlice=createSlice({
    name:'todos',
    initialState:initialState,
    reducers:{
        addTodo:(state,action)=>{
            state.push({id:nanoid(),text:action.payload,completed:false});
        },
        deleteTodo:(state,action)=>{
            return state.filter(t=>t.id!==action.payload);
        },
        toggleTodo:(state,action)=>{
            const todo=state.find(t=>t.id===action.payload);
            if(todo) todo.completed=!todo.completed;
        }

    }
})

export const {addTodo,toggleTodo,deleteTodo}=todoSlice.actions;
export default todoSlice.reducer;

