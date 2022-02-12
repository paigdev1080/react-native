import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export type ContainerProps = PaddingProps

export const Container = styled.View<ContainerProps>`
  align-items: center;
  flex-direction: row;

  ${padding}
`

// type DetailsProps = MarginProps & {
//   hasStatus: boolean
// }

// const detailsHasStatusCss: styleFn = ({ hasStatus }) =>
//   hasStatus
//     ? css`
//         justify-content: space-around;
//       `
//     : css`
//         justify-content: center;
//       `

// export const Details = styled.View<DetailsProps>`
//   flex: 1;
//   height: 50px;

//   ${margin}
//   ${detailsHasStatusCss}
// `

// export const Title = styled(Text)`
//   flex-shrink: 1;
//   color: ${getColor('list.item.title.color')};
// `

// export const Description = styled(Text)`
//   flex-shrink: 1;
//   color: ${getColor('list.item.description.color')};
// `
