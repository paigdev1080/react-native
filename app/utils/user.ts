const getNickname = (user: Api.User | Api.ChatUser) => user?.profile?.nickname || user?.login

export default {
  getNickname,
}
