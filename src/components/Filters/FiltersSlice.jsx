import { createSlice } from "@reduxjs/toolkit"; 

export default createSlice({
    name: 'filters',
    initialState: {
        search: '',
        status: 'All',
        priorities: [],
    },
    // Đối với những fields trong reducers
    // nó sẽ tự động tạo ra 1 action creators
    // giúp ta ko cần khai báo tạo ra 1 file actions riêng
    /* vd:
        function statusFilterChange() {
            return {
                type: 'filters/statusFilterChange'
            }
        }
    */
   // Bao nhiêu case => bấy nhiêu field trong reducers
    reducers: {
        searchFilterChange: (state, action) => {
            // RTK giúp viết code mutation
            // hoạt động như unmutation vì nó cài thư viện
            // IMMER
            state.search = action.payload

        },
        statusFilterChange: (state, action) => {
            state.status = action.payload

        },
        prioritiesFilterChange: (state, action) => {
            state.priorities = action.payload

        }
    }
})