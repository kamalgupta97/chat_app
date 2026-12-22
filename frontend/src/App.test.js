import { fireEvent, render, screen } from '@testing-library/react'
import ChatHome from './ChatHome'
import SocketContext from './Context/SocketContext'

test('joins the displayed default room with a trimmed name', () => {
  const history = { push: jest.fn() }
  const socket = { connected: true, on: jest.fn(), off: jest.fn() }
  render(<SocketContext.Provider value={socket}><ChatHome history={history} /></SocketContext.Provider>)
  fireEvent.change(screen.getByLabelText('Display name'), { target: { value: ' Sam ' } })
  fireEvent.click(screen.getByText('Join room'))
  expect(history.push).toHaveBeenCalledWith('/chat', { username: 'Sam', group: screen.getByLabelText('Chat room').value })
})
