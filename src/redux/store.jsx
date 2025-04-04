import { configureStore } from '@reduxjs/toolkit'
import filtersSlice from '../components/Filters/FiltersSlice.jsx'
import todoListSlice from '../components/TodoList/todosSlice.jsx'

const store = configureStore({
    reducer: {
        // Tên tính năng / tên Reducer
        filters: filtersSlice.reducer,
        todoList: todoListSlice.reducer,
        
    }
})

export default store
