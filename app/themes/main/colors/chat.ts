import palette from '../palette'

export default {
  chat: {
    header: {
      date: {
        line: palette.whisper,
      },
    },
    item: {
      text: {
        messageBackground: {
          default: palette.whiteSmoke,
          incoming: palette.pattensBlue,
        },
      },
    },
    control: {
      textInput: {
        background: palette.whiteSmoke,
      },
    },
    list: {
      // TODO: move to item.user or something
      item: {
        onlineStatus: palette.lima,
      },
    },
  },
}
