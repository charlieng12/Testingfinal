import { Platform } from 'react-native';

export const API_CONFIG = {
  BASE_URL: 'https://crashoutbets.com/api',
  VERSION: 'v1',
  TIMEOUT: 60000, // Increased to 60s
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,

  ENDPOINTS: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/create-user',
    LOGOUT: '/auth/logout',

    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',

    REFRESH_TOKEN: '/auth/refresh',

    // IAP
    IOS_VERIFY_RECEIPT: '/iap/ios/verify-receipt',
    IOS_FINALIZE_SIGNUP: '/iap/ios/finalize-signup',

    // Apple auth (NEW)
    APPLE_SIGNUP: '/apple/signup',
    APPLE_LOGIN: '/apple/login',

    // Data / grading / DFS / parlay
    H2H_TODAY: '/h2h/today',
    GRADING_PROPS: '/grading/props',
    DFS_EV: '/dfs/ev',
    PARLAY_GRADE: '/grading/parlay',
    PARLAY_CANDIDATES: '/parlay/candidates',
    PARLAY_OPTIMIZE: '/parlay/optimize',

    // Events / props
    EVENTS_UPCOMING: '/propmadness/events/upcoming',
    EVENT_BY_ID: '/propmadness/events/:eventId',
    EVENT_PROPS: '/propmadness/events/:eventId/props',
    PLAYER_HISTORY: '/propmadness/player/history',

    // User
    USER_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile/update',

    // Players / props / trending
    PLAYERS: '/players',
    PLAYER_DETAIL: '/players/:id',
    PLAYER_STATS: '/players/:id/stats',
    PROPS: '/props',
    TRENDING_PROPS: '/props/trending',
    HOT_STREAKS: '/props/hot-streaks',
    PROP_DETAIL: '/props/:id',

    // Cheat sheet
    CHEAT_SHEET: '/cheat-sheet',
    BEST_OVERS: '/cheat-sheet/overs',
    BEST_UNDERS: '/cheat-sheet/unders',

    // Parlays
    PARLAYS: '/parlays',
    SAVED_PARLAYS: '/parlays/saved',
    SUGGESTED_PARLAYS: '/parlays/suggested',

    // Games
    GAMES: '/games',
    GAMES_TODAY: '/games/today',
    GAME_DETAIL: '/games/:id',
  },
};

const LOCAL_GRADING_BASE_URL = 'http://192.168.18.46:3000';

export const GRADING_BASE_URL = __DEV__
  ? LOCAL_GRADING_BASE_URL
  : API_CONFIG.BASE_URL;

export const SPORT_MAPPING = {
  nba: { sportID: 'BASKETBALL', leagueID: 'NBA' },
  nfl: { sportID: 'FOOTBALL', leagueID: 'NFL' },
  mlb: { sportID: 'BASEBALL', leagueID: 'MLB' },
  nhl: { sportID: 'HOCKEY', leagueID: 'NHL' },
  mls: { sportID: 'SOCCER', leagueID: 'MLS' },
};

export const APP_INFO = {
  NAME: 'CrashOut Bets',
  TAGLINE: 'Sports Analytics & Prop Research',
  VERSION: '1.0.0',
  BUILD_NUMBER: 1,
  BUNDLE_ID: Platform.select({
    ios: 'com.crashoutbets.app',
    android: 'com.crashoutbets.app',
  }),
  COMPANY: 'CrashOut Bets Inc.',
  SUPPORT_EMAIL: 'support@crashoutbets.com',
  WEBSITE: 'https://crashoutbets.com',
  PRIVACY_POLICY_URL: 'https://crashoutbets.com/privacy',
  TERMS_URL: 'https://crashoutbets.com/terms',
  APP_STORE_URL: 'https://apps.apple.com/app/crashoutbets',
  PLAY_STORE_URL: 'https://play.google.com/store/apps/details?id=com.crashoutbets.app',
};

export const FEATURES = {
  SOCIAL_LOGIN: true,
  APPLE_SIGN_IN: Platform.OS === 'ios',
  GOOGLE_SIGN_IN: false,
  PUSH_NOTIFICATIONS: true,
  BIOMETRIC_AUTH: true,
  DARK_MODE_TOGGLE: false,
  ONBOARDING: true,
  PARLAY_BUILDER: true,
  PREMIUM_FEATURES: true,
  ANALYTICS: !__DEV__,
  CRASH_REPORTING: !__DEV__,
  IN_APP_REVIEWS: true,
  SHARE_FEATURE: true,
  OFFLINE_MODE: true,
  DEV_OPTIONS: __DEV__,
  HAPTIC_FEEDBACK: true,
  SKELETON_LOADERS: true,
  PULL_TO_REFRESH: true,
  IN_APP_PURCHASE: true,
  USE_MOCK_DATA: false,
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@crashoutbets/auth_token',
  REFRESH_TOKEN: '@crashoutbets/refresh_token',
  USER_DATA: '@crashoutbets/user_data',
  ONBOARDING_COMPLETED: '@crashoutbets/onboarding_completed',
  FIRST_LAUNCH: '@crashoutbets/first_launch',
  LAST_ACTIVE: '@crashoutbets/last_active',
  SELECTED_SPORT: '@crashoutbets/selected_sport',
  SELECTED_LEAGUE: '@crashoutbets/selected_league',
  FAVORITE_PLAYERS: '@crashoutbets/favorite_players',
  FAVORITE_TEAMS: '@crashoutbets/favorite_teams',
  NOTIFICATION_SETTINGS: '@crashoutbets/notification_settings',
  SAVED_PARLAYS: '@crashoutbets/saved_parlays',
  CURRENT_PARLAY: '@crashoutbets/current_parlay',
  PARLAY_HISTORY: '@crashoutbets/parlay_history',
  RECENT_SEARCHES: '@crashoutbets/recent_searches',
  SEARCH_HISTORY: '@crashoutbets/search_history',
  CACHE_H2H: '@crashoutbets/cache_h2h',
  CACHE_EVENTS: '@crashoutbets/cache_events',
  CACHE_CANDIDATES: '@crashoutbets/cache_candidates',
  CACHE_TIMESTAMP: '@crashoutbets/cache_timestamp',
  THEME_MODE: '@crashoutbets/theme_mode',
  HAPTIC_ENABLED: '@crashoutbets/haptic_enabled',
  BIOMETRIC_ENABLED: '@crashoutbets/biometric_enabled',
  SUBSCRIPTION_STATUS: '@crashoutbets/subscription_status',
  RECEIPT_DATA: '@crashoutbets/receipt_data',
  PLAN_TYPE: '@crashoutbets/plan_type',
};

export const TIMING = {
  ANIMATION_FAST: 150,
  ANIMATION_NORMAL: 300,
  ANIMATION_SLOW: 500,
  SKELETON_DURATION: 1000,
  SEARCH_DEBOUNCE: 500,
  INPUT_DEBOUNCE: 300,
  DATA_REFRESH_INTERVAL: 60000,
  LIVE_DATA_INTERVAL: 30000,
  CACHE_EXPIRY_SHORT: 300000,
  CACHE_EXPIRY_MEDIUM: 900000,
  CACHE_EXPIRY_LONG: 3600000,
  TOAST_SHORT: 2000,
  TOAST_LONG: 4000,
  ALERT_AUTO_DISMISS: 3000,
  SUCCESS_MESSAGE_DURATION: 2000,
  ERROR_MESSAGE_DURATION: 4000,
  SPLASH_MIN_DURATION: 2000,
  REFRESH_THRESHOLD: 80,
  DOUBLE_TAP_DELAY: 300,
};

export const LIMITS = {
  MAX_RECENT_SEARCHES: 10,
  MIN_SEARCH_LENGTH: 2,
  MAX_SEARCH_LENGTH: 50,
  MIN_PARLAY_PICKS: 2,
  MAX_PARLAY_PICKS: 10,
  MAX_SAVED_PARLAYS: 50,
  H2H_DISPLAY_COUNT: 50,
  CANDIDATES_DISPLAY_COUNT: 10,
  EVENTS_DISPLAY_COUNT: 10,
  DEFAULT_EVENTS_LIMIT: 20,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 50,
  MAX_USERNAME_LENGTH: 30,
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 50,
  MAX_GAME_HISTORY: 25,
  MAX_CHART_BARS: 25,
  MAX_FAVORITE_PLAYERS: 50,
  MAX_FAVORITE_TEAMS: 10,
};

export const UI_CONFIG = {
  TAB_BAR_HEIGHT: 64,
  TAB_BAR_ICON_SIZE: 24,
  HEADER_HEIGHT: 56,
  CARD_BORDER_RADIUS: 16,
  BUTTON_HEIGHT: 48,
  BUTTON_HEIGHT_SMALL: 36,
  BUTTON_HEIGHT_LARGE: 56,
  INPUT_HEIGHT: 52,
  AVATAR_SIZE_SMALL: 32,
  AVATAR_SIZE_MEDIUM: 48,
  AVATAR_SIZE_LARGE: 64,
  HIT_RATE_CIRCLE_SIZE: 64,
  HIT_RATE_CIRCLE_SIZE_SMALL: 48,
  HIT_RATE_CIRCLE_SIZE_LARGE: 80,
  BAR_CHART_HEIGHT: 120,
  BAR_WIDTH: 12,
  BAR_GAP: 4,
  KEYBOARD_VERTICAL_OFFSET: Platform.OS === 'ios' ? 40 : 0,
  SAFE_AREA_TOP: Platform.OS === 'ios' ? 44 : 24,
  SAFE_AREA_BOTTOM: Platform.OS === 'ios' ? 34 : 0,
};

export const NOTIFICATION_CHANNELS = {
  PROP_ALERTS: {
    id: 'prop-alerts',
    name: 'Prop Alerts',
    description: 'Notifications for trending props and hot streaks',
    importance: 4,
  },
  GAME_UPDATES: {
    id: 'game-updates',
    name: 'Game Updates',
    description: 'Live game score and stat updates',
    importance: 3,
  },
  PARLAY_TRACKING: {
    id: 'parlay-tracking',
    name: 'Parlay Tracking',
    description: 'Updates on your saved parlays',
    importance: 4,
  },
  GENERAL: {
    id: 'general',
    name: 'General',
    description: 'General app notifications',
    importance: 2,
  },
};

export const SUBSCRIPTION_PLANS = {
  monthly: {
    id: 'com.crashoutbets.premium.monthly',
    price: '$9.99',
    duration: 'Monthly',
    label: 'Monthly Plan',
  },
  yearly: {
    id: 'com.crashoutbets.premium.yearly',
    price: '$99.99',
    duration: 'Yearly',
    label: 'Yearly Plan (Save 20%)',
  },
};

// 🔗 Web auth URLs – Android / web signup redirect
export const AUTH_WEB_URLS = {
  SIGNUP: 'https://crashoutbets.com/signup',
};

const config = {
  API: API_CONFIG,
  SPORT_MAPPING,
  APP: APP_INFO,
  FEATURES,
  STORAGE: STORAGE_KEYS,
  TIMING,
  LIMITS,
  UI: UI_CONFIG,
  NOTIFICATIONS: NOTIFICATION_CHANNELS,
  SUBSCRIPTION: SUBSCRIPTION_PLANS,
  AUTH_WEB_URLS,
  GRADING_BASE_URL,
};

export default config; 