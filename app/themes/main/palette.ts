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
}

export type Palette = Record<keyof typeof palette, string>

export default palette
