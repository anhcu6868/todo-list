import { Col, Row, Input, Button, Select, Tag, Space } from 'antd'
import Todo from '../Todo'
import {useDispatch, useSelector} from 'react-redux'
import todosSlice from './TodosSlice'
import { useState } from 'react'
import {v4 as uuidv4} from 'uuid'
import { todosRemaningSelector } from '../../redux/selectors'

export default function TodoList() {
  // useState
  const [todoName, setTodoName] = useState('')
  const [todoPriority, setTodoPriority] = useState('Medium')

  // useSelector là 1 custom hook của react-redux, 
  // dùng để nhận dữ liệu từ kho chung(store)
  // viết hàm selector mún nhận dữ liệu từ tg nào từ store riêng
  // 1 file, để sau nay ko cần sửa nhiều chỗ, giống action
  const todoList = useSelector(todosRemaningSelector)
  // const searchText = useSelector(searchTextSelector)
  
  // Sử dụng useDispatch của react-redux để bắn dữ liệu từ UI đi.
  const dispatch = useDispatch()

  // handler functions
  function handleInputTodo(e) {
    setTodoName(e.target.value)

  }
  function handleSelectPriority(value) {
    setTodoPriority(value)

  }
  
  function handleAddTodo() {
    dispatch(todosSlice.actions.addTodo({
      id: uuidv4(),
      name: todoName,
      completed: false,
      priority: todoPriority,
    }))

    setTodoName('')
    setTodoPriority('Medium')


  }
  return (

    <Row style={{ height: 'calc(100% - 40px)' }}>
      <Col span={24} style={{ height: 'calc(100% - 40px)', overflowY: 'auto' }}>
        {todoList.map(todo => 
          <Todo 
            key={todo.id}
            id={todo.id}
            name={todo.name} 
            prioriry={todo.priority}
            completed={todo.completed}
          />)}
      </Col>
      <Col span={24}>
        <Space.Compact style={{ display: 'flex' }} compact="true">
          <Input value={todoName} onChange={handleInputTodo}/>
          <Select onChange={handleSelectPriority} value={todoPriority} defaultValue="Medium">
            <Select.Option value='High' label='High'>
              <Tag color='red'>High</Tag>
            </Select.Option>
            <Select.Option value='Medium' label='Medium'>
              <Tag color='blue'>Medium</Tag>
            </Select.Option>
            <Select.Option value='Low' label='Low'>
              <Tag color='gray'>Low</Tag>
            </Select.Option>
          </Select>
          <Button onClick={handleAddTodo} type='primary'>
            Add
          </Button>
        </Space.Compact>
      </Col>
    </Row>
  );
}
