import { BottomTabBarProps } from '@react-navigation/bottom-tabs'

type Props = BottomTabBarProps<any>

function MainTabBar({ state, descriptors, navigation }: Props) {
  console.log({ state, descriptors })
  return null
}

export default MainTabBar
