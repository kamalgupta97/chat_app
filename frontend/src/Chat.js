import { useContext, useEffect, useRef, useState } from 'react'
import { Redirect, Link } from 'react-router-dom'
import SocketContext from './Context/SocketContext'
import Layout, { Icon, useConnected } from './Layout'

export default function Chat({ location }) {
  const { group, username } = location.state || {}
  const socket = useContext(SocketContext)
  const online = useConnected()
  const [users, setUsers] = useState([])
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const log = useRef(null)
  const input = useRef(null)

  useEffect(() => {
    if (!group || !username) return
    const join = () => socket.emit('joinGroup', { username, group })
    const members = data => setUsers(data.users)
    const receive = message => setMessages(list => [...list, {
      ...message, mine: message.socketId === socket.id
    }])
    socket.on('connect', join)
    socket.on('groupUsers', members)
    socket.on('message', receive)
    if (socket.connected) join()
    return () => {
      socket.off('connect', join)
      socket.off('groupUsers', members)
      socket.off('message', receive)
      if (socket.connected) socket.emit('leaveGroup')
    }
  }, [socket, username, group])

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages])

  if (!group || !username) return <Redirect to="/" />

  function send(event) {
    event.preventDefault()
    if (!online || !draft.trim()) return
    socket.emit('chatMessage', draft.trim())
    setDraft('')
    input.current.focus()
  }

  return <Layout>
    <section className="card room">
      <div className="bar">
        <h1><Icon name="hash" />{group}</h1>
        <Link to="/" replace><Icon name="leave" /> Leave room</Link>
      </div>
      <aside>
        <b>{online ? users.length + ' online' : 'Reconnecting…'}</b>
        {online && users.map(user => <div className="person" key={user.socketId}>
          <span>{Array.from(user.username)[0]}</span>
          {user.username}{user.socketId === socket.id && ' (you)'}
        </div>)}
      </aside>
      <div className="messages" ref={log} role="log" aria-label="Messages">
        {messages.map((m, i) => m.socketId ?
          <article key={i} className={m.mine ? 'mine' : ''}>
            <small>{m.mine ? 'You' : m.username} · {m.time}</small>
            <div>{m.text}</div>
          </article> : <p key={i}>{m.text}</p>)}
      </div>
      <form className="composer" onSubmit={send}>
        <input ref={input} autoFocus aria-label="Message" placeholder={'Message #' + group}
          value={draft} onChange={e => setDraft(e.target.value)} />
        <button disabled={!online || !draft.trim()} aria-label="Send message"><Icon name="send" /></button>
      </form>
    </section>
  </Layout>
}
