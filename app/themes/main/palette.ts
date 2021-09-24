const palette = {
  black: '#000000',
  white: '#ffffff',
  clear: 'rgba(0, 0, 0, 0)',

  flamingo100: '#f7532b',
  flamingo75: '#f37456',
  flamingo50: '#f5927b',
  flamingo25: '#f8b09f',

  night100: '#1f1f1f',
  night80: '#282828',
  night60: '#838383',
  night40: '#d3d3d3',
  night20: '#f5f5f5',

  shamrock: '#2cbe8c',
  sunglow: '#ffc936',
  redOrange: '#ff3636',

  black100: '#171717',

  gray100: '#707070',
  gray90: '#7e7e7e',
  gray80: '#e8e8e8',
  gray60: '#e6e6e6',
  gray70: '#e5e5e5',
  gray20: '#f2f2f2',

  deepBlue100: '#073657',
  deepBlue80: '#073657',
  deepBlue60: '#0A4B77',
  deepBlue40: '#68727F',

  darkBlue: '#083657',

  alto: '#d7d7d7',
  azureRadiance: '#009fff',
  blueRibbon: '#0057ff',
  cornerFlowerBlue: '#718bec',
  dodgerBlue: '#0073f7',
  dolphin: '#685f7f',
  ebonyClay: '#233041',
  jade: '#00AB5E',
  lima: '#48e82e',
  manatee: '#949ba6',
  mirage: '#1c2939',
  mirageDark: '#16202b',
  orange: '#fd7028',
  outerSpace: '#2d3640',
  pattensBlue: '#d6e9ff',
  scienceBlue: '#005cc5',
  silver: '#c4c4c4',
  silverChalice: '#b2b2b2',
  slateGray: '#747d8c',
  tarawera: '#063552',
  treePoppy: '#f7981d',
  veniceBlue: '#0a4d7a',
  whisper: '#eeeeee',
  whiteSmoke: '#f3f3f3',
  hardRed: '#f00000',
  gainsboro: '#d8d8d8',
  charcoal: '#434343',
  snow: '#fcfcfc',
  dustyGray: '#999999',
}

export type Palette = Record<keyof typeof palette, string>

export default palette
