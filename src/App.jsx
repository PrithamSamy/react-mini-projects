import { useEffect, useRef, useState } from 'react'
import './App.css'

function CounterApp() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h2>Counter App</h2>
      <div className="countBox">{count}</div>
      <div className="row">
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}

function TodoApp() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  const addTask = () => {
    if (text.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    }
    setTasks([...tasks, newTask])
    setText('')
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const startEdit = (task) => {
    setEditId(task.id)
    setEditText(task.text)
  }

  const saveEdit = (id) => {
    if (editText.trim() === '') return
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    )
    setEditId(null)
    setEditText('')
  }

  return (
    <div className="card">
      <h2>To Do List App</h2>
      <div className="row">
        <input
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="list">
        {tasks.map((task) => (
          <div className="listItem" key={task.id}>
            {editId === task.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
              </>
            ) : (
              <>
                <span
                  className={task.completed ? 'done' : ''}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.text}
                </span>
                <div className="smallRow">
                  <button onClick={() => startEdit(task)}>Edit</button>
                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function StudentFormApp() {
  const [form, setForm] = useState({
    name: '',
    rollNo: '',
    course: ''
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState([])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}

    if (form.name.trim() === '') {
      newErrors.name = 'Name is required'
    }

    if (form.rollNo.trim() === '') {
      newErrors.rollNo = 'Roll No is required'
    } else if (!/^[0-9]+$/.test(form.rollNo)) {
      newErrors.rollNo = 'Roll No must be numeric'
    }

    if (form.course.trim() === '') {
      newErrors.course = 'Course is required'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitted([...submitted, form])
    setForm({
      name: '',
      rollNo: '',
      course: ''
    })
    setErrors({})
  }

  return (
    <div className="card">
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="text"
          name="rollNo"
          placeholder="Roll No"
          value={form.rollNo}
          onChange={handleChange}
        />
        {errors.rollNo && <p className="error">{errors.rollNo}</p>}

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />
        {errors.course && <p className="error">{errors.course}</p>}

        <button type="submit">Submit</button>
      </form>

      {submitted.length > 0 && (
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Course</th>
              </tr>
            </thead>
            <tbody>
              {submitted.map((student, index) => (
                <tr key={index}>
                  <td>{student.name}</td>
                  <td>{student.rollNo}</td>
                  <td>{student.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function ApiFetchApp() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  return (
    <div className="card">
      <h2>API Fetching App</h2>

      {loading ? (
        <div className="loaderBox">
          <div className="loader"></div>
          <p>Loading</p>
        </div>
      ) : (
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function ChatApp() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello', sender: 'system' }
  ])
  const bottomRef = useRef(null)

  const sendMessage = () => {
    if (message.trim() === '') return

    setMessages([
      ...messages,
      {
        id: Date.now(),
        text: message,
        sender: 'user'
      }
    ])

    setMessage('')
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="card">
      <h2>Simple Chat Interface</h2>

      <div className="chatBox">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={msg.sender === 'user' ? 'chatUser' : 'chatSystem'}
          >
            {msg.text}
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div className="row">
        <input
          type="text"
          placeholder="Type message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}

function App() {
  const [active, setActive] = useState('counter')

  return (
    <div className="page">
      <h1>React Mini Projects</h1>

      <div className="nav">
        <button onClick={() => setActive('counter')}>Counter</button>
        <button onClick={() => setActive('todo')}>To Do</button>
        <button onClick={() => setActive('form')}>Form</button>
        <button onClick={() => setActive('api')}>API</button>
        <button onClick={() => setActive('chat')}>Chat</button>
      </div>

      {active === 'counter' && <CounterApp />}
      {active === 'todo' && <TodoApp />}
      {active === 'form' && <StudentFormApp />}
      {active === 'api' && <ApiFetchApp />}
      {active === 'chat' && <ChatApp />}
    </div>
  )
}

export default App