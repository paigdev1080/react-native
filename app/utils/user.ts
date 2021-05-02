const getNickname = (user: any) => user?.profile?.nickname || user?.login

export default {
  getNickname,
}
