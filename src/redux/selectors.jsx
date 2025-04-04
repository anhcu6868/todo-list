import { createSelector } from "@reduxjs/toolkit"
/*
Viết code clean hơn, khi todolistSelector phải dựa vào dữ liệu của selector khác
// dựa vào todolistSelector và searchtextSelector, filterStatusSelector, filterPrioritiesSelector
*/

export const todoListSelector = state => state.todoList
export const searchTextSelector = state => state.filters.search
export const filterStatusSelector = state => state.filters.status
export const filterPrioritiesSelector = state => state.filters.priorities


export const todosRemaningSelector = createSelector(
    todoListSelector, 
    filterStatusSelector,
    searchTextSelector,
    filterPrioritiesSelector,
    (todoList, status, searchText, priorities) => {
        return todoList.filter((todo) => {
            if(status === 'All') {
                return priorities.length ? todo.name.includes(searchText) && 
                priorities.includes(todo.priority) : 
                todo.name.includes(searchText)
            }
            return todo.name.includes(searchText) && 
            (status === 'Completed' ? 
            todo.completed : !todo.completed) && (priorities.length ? priorities.includes(todo.priority) : true)
                                                // nếu có tồn tại > 0   thì kiểm tra có nằm trong   |   còn ko thì trả về mảng rỗng
        })

})