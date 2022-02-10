function template({ imports, interfaces, componentName, props, jsx, exports }, { tpl }) {
  return tpl`${imports}
import styled, { useTheme } from 'styled-components';
import { margin, system } from 'styled-system';
import { pick } from '@styled-system/props';
${interfaces}

const Wrapper = styled.View\`\${margin};\`
const SvgItem = (${props}) => ${jsx}

const systemProps = system({
  fill: { property: 'fill', scale: 'colors' },
  stroke: { property: 'stroke', scale: 'colors' }
})

function ${componentName}(props) {
  const theme = useTheme()

  return (
    <Wrapper {...pick(props)}>
      <SvgItem {...props} {...systemProps({ ...props, theme })} />
    </Wrapper>
  );
}
${exports}
`
}

module.exports = template
