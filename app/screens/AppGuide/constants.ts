import { Platform } from 'react-native'

import {
  appGuideJourneyImage,
  appGuideMoneyImage,
  appGuidePossibilitiesImage,
  appGuideSecureImage,
  appGuideSolutionsImage,
  appGuideStayAlwaysImage,
  appGuideWelcomeImage,
} from 'assets/images'

import { TRUSTWALLET_APPSTORE_APP_URL, TRUSTWALLET_GOOGLE_APP_URL } from 'constants/values'

import t from 'services/i18n'

const TRUSTWALLET_URL = Platform.select({
  ios: TRUSTWALLET_APPSTORE_APP_URL,
  android: TRUSTWALLET_GOOGLE_APP_URL,
}) as string

const SCREENS = [
  {
    id: 1,
    title: t('screen.appGuide.screen.welcome.title'),
    description: t('screen.appGuide.screen.welcome.description'),
    image: appGuideWelcomeImage,
  },
  {
    id: 2,
    title: t('screen.appGuide.screen.secure.title'),
    description: t('screen.appGuide.screen.secure.description'),
    image: appGuideSecureImage,
  },
  {
    id: 3,
    title: t('screen.appGuide.screen.solutions.title'),
    description: t('screen.appGuide.screen.solutions.description'),
    image: appGuideSolutionsImage,
  },
  {
    id: 4,
    title: t('screen.appGuide.screen.journey.title'),
    description: t('screen.appGuide.screen.journey.description'),
    image: appGuideJourneyImage,
  },
  {
    id: 5,
    title: t('screen.appGuide.screen.stayAlways.title'),
    description: t('screen.appGuide.screen.stayAlways.description'),
    image: appGuideStayAlwaysImage,
  },
  {
    id: 6,
    title: t('screen.appGuide.screen.possibilities.title'),
    description: t('screen.appGuide.screen.possibilities.description'),
    image: appGuidePossibilitiesImage,
  },
  {
    id: 7,
    title: t('screen.appGuide.screen.money.title'),
    description: t('screen.appGuide.screen.money.description'),
    image: appGuideMoneyImage,
    urlTitle: t('screen.appGuide.button.downloadTrustWalletApp'),
    url: TRUSTWALLET_URL,
  },
]

export { SCREENS }
