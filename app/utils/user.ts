const getNickname = (user: Api.User | Api.ChatUser, fallback = 'Incognito') =>
  user?.profile?.nickname || user?.login || fallback

export default {
  getNickname,
}
