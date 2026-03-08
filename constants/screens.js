export const AUTH_SCREENS = {
  ONBOARDING: 'Onboarding',
  LOGIN: 'Login',
  SIGN_UP: 'SignUp',
  FORGOT_PASSWORD: 'ForgotPassword',
};

export const MAIN_SCREENS = {
  HOME: 'Home',
  DFS: 'DFS',
  CHEAT_SHEET: 'CheatSheet',
  PROP_RESEARCH: 'PropResearch',
  PARLAY_BUILDER: 'ParlayBuilder',
};

export const DETAIL_SCREENS = {
  PLAYER_DETAIL: 'PlayerDetail',
  ALL_TRENDING: 'AllTrending',
  PROP_DETAIL: 'PropDetail',
  STREAKING: 'Streaking',
  RESEARCH_DETAIL: 'ResearchDetail', // NEW
};

export const OTHER_SCREENS = {
  PROFILE: 'Profile',
  SETTINGS: 'Settings',
  NOTIFICATIONS: 'Notifications',
};

export const NAVIGATORS = {
  ROOT: 'Root',
  AUTH_STACK: 'AuthStack',
  MAIN_TABS: 'MainTabs',
  HOME_STACK: 'HomeStack',
  DFS_STACK: 'DFSStack',
  CHEAT_SHEET_STACK: 'CheatSheetStack',
  PROP_RESEARCH_STACK: 'PropResearchStack',
  PARLAY_STACK: 'ParlayStack',
};

export const TAB_NAMES = {
  HOME_TAB: 'HomeTab',
  DFS_TAB: 'DFSTab',
  CHEAT_SHEET_TAB: 'CheatSheetTab',
  PROP_RESEARCH_TAB: 'PropResearchTab',
  PARLAY_BUILDER_TAB: 'ParlayBuilderTab',
};

export const SCREENS = {
  ...AUTH_SCREENS,
  ...MAIN_SCREENS,
  ...DETAIL_SCREENS,
  ...OTHER_SCREENS,
};

export default SCREENS; 