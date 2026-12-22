import { useState } from 'react'
import Layout, { Icon } from './Layout'
import art from './conversation.svg'

const rooms = ['JavaScript', 'React', 'HTML', 'CSS', 'Node', 'Express', 'MySQL', 'Mongo']

export default function ChatHome({ history }) {
  const [username, setUsername] = useState('')
  const [group, setGroup] = useState(rooms[0])
  function join(event) {
    event.preventDefault()
    history.push('/chat', { username: username.trim(), group })
  }

  return <Layout>
    <section className="card join">
      <div className="art"><img src={art} alt="" /></div>
      <form onSubmit={join}>
        <h1>Join a room</h1>
        <p>Pick a name and a topic to start chatting.</p>
        <label htmlFor="username">Display name</label>
        <div className="field">
          <Icon name="user" />
          <input id="username" placeholder="Enter your name" autoComplete="nickname" required
            pattern=".*\S.*" title="Enter a name with at least one visible character" maxLength={32}
            value={username} onChange={e => setUsername(e.target.value)} />
        </div>
        <label htmlFor="group">Chat room</label>
        <div className="field">
          <Icon name="hash" />
          <select id="group" value={group} onChange={e => setGroup(e.target.value)}>
            {rooms.map(room => <option key={room}>{room}</option>)}
          </select>
          <Icon name="down" />
        </div>
        <button>Join room <Icon name="arrow" /></button>
      </form>
    </section>
  </Layout>
}
