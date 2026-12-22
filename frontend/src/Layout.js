import { useContext, useEffect, useState } from 'react'
import SocketContext from './Context/SocketContext'

const paths = {
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 6 0 0 1 16 0',
  hash: 'M10 3 6 21M18 3l-4 18M4 9h17M3 15h17',
  down: 'm6 9 6 6 6-6',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  send: 'M21 3 3 10l8 3 3 8zM11 13 21 3',
  leave: 'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5'
}
export function Icon({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={paths[name]} /></svg>
}

export function useConnected() {
  const socket = useContext(SocketContext)
  const [online, setOnline] = useState(socket.connected)
  useEffect(() => {
    const update = () => setOnline(socket.connected)
    update()
    socket.on('connect', update)
    socket.on('disconnect', update)
    return () => {
      socket.off('connect', update)
      socket.off('disconnect', update)
    }
  }, [socket])
  return online
}

export default function Layout({ children }) {
  const online = useConnected()
  return <>
    <header><strong><img src="/mark.svg" alt="" width="38"/>Anonymous Chat</strong>
      <span role="status" className={online ? 'online' : ''}>{online ? 'Connected' : 'Connecting…'}</span>
    </header>
    <main>{children}</main>
  </>
}
