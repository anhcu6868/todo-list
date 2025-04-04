import { configureStore } from '@reduxjs/toolkit'
import filtersSlice from '../components/Filters/FiltersSlice'
import todoListSlice from '../components/TodoList/TodosSlice'

const store = configureStore({
    reducer: {
        // Tên tính năng / tên Reducer
        filters: filtersSlice.reducer,
        todoList: todoListSlice.reducer,
        
    }
})

export default store
