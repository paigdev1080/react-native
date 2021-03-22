import palette from '../palette'

export default {
  storybookStoryBackground: palette.night40,
  storybookUseCaseBackground: palette.night20,
  storybookUseCaseLabel: palette.night60,
  storybookUseCaseContentBackground: palette.white,

  __modes: {
    dark: {
      storybookStoryBackground: palette.night80,
      storybookUseCaseBackground: palette.night60,
      storybookUseCaseLabel: palette.night80,
      storybookUseCaseContentBackground: palette.night100,
    },
  },
}
