import { createSlice } from "@reduxjs/toolkit";

const todosSlice =  createSlice({
    name: 'todoList',
    initialState: [
        {id: 1, name: 'Learn Redux Core', completed: true, priority: 'Low'},
        {id: 2, name: 'Learn Redux Toolkit', completed: false, priority: 'Medium'},
        {id: 3, name: 'Learn React-Redux', completed: false, priority: 'High'}

    ],
    // Bao nhiêu case => bấy nhiêu field trong reducers
    reducers: {
        // tự động tạo ra action creators
        addTodo: (state, action) => {
            state.push(action.payload)

        },

        toggleTodoStatus: (state, action) => {
            const currentTodo = state.find(todo => todo.id === action.payload)
            if(currentTodo) {
                currentTodo.completed = !currentTodo.completed
            }
        }

    }

})

export default todosSlice