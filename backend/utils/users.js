const users = new Map()

function userJoin(socketId, username, group) {
    users.set(socketId, { socketId, username, group })
}

function getGroupUsers(group) {
    return Array.from(users.values()).filter(user => user.group === group)
}

function userLeave(socketId) {
    users.delete(socketId)
}

module.exports = { userJoin, getGroupUsers, userLeave }
