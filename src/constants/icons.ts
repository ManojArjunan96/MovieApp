export const ICONS = {
  // Common
  close: { name:'close', type: 'mc'},

  // Login
  arrowBack: { name: "chevron-left", type: "mc" },
  arrowDown: { name: "chevron-down", type: "mc" },
  infoIcon: { name: 'privacy-tip', type: 'mi' },
  arrowForward: { name: 'arrow-forward', type: 'mi' },


  // Tabs
  home: { name: "home-outline", type: "mc" },
  search: { name: "magnify", type: "mc" },
  favorites: { name: "heart-outline", type: "mc" },
  profile: { name: "account-outline", type: "mc" },

  // Movie screen related
  rightArrow: { name: 'keyboard-arrow-right', type: 'mi'},
  movie: { name: "movie-open-outline", type: "mc" },
  play: { name: "play-circle-outline", type: "mc" },
  star: { name: "star-outline", type: "mc" },
  search_trendingNow: { name: 'search', type: 'mi'},
  close_trendingNow: { name: 'close', type: 'mi'},
  empty_bookmarks: { name: 'bookmark-outline', type: 'mc'},
  empty_favorite: { name: 'heart-outline', type: 'mc'},
  empty_favorite_add: { name: 'heart-plus', type: 'mc'},


  md_arrowback: { name: 'arrow-back', type: 'mi'},
  md_play_arrow: { name: 'play-arrow', type: 'mi'},
  md_bookmark: { name: 'bookmark', type: 'mi'},
  md_bookmark_border: { name: 'bookmark-outline', type: 'mc'},
  md_favorite: { name: 'heart', type: 'mc'},
  md_favorite_border: { name: 'heart-outline', type: 'mc'},
  md_thumb_up: { name: 'thumb-up', type: 'mi'},



  // Genres
  action: { name: "sword", type: "mc" },
  comedy: { name: "emoticon-outline", type: "mc" },
  romance: { name: "heart", type: "mc" },
  thriller: { name: "alert-circle-outline", type: "mc" },
  fantasy: { name: "magic-staff", type: "mc" },
  scifi: { name: "rocket-outline", type: "mc" },
  animation: { name: "animation-outline", type: "mc" },
  sports: { name: "basketball", type: "mc" },
  western: { name: "cowboy", type: "mc" },
  mystery: { name: "incognito", type: "mc" },
  musical: { name: "music-note-outline", type: "mc" },

  // States
  empty: { name: "view-dashboard-outline", type: "mc" },

  // Notifications
  movie_notifications: { name: "movie", type: "mc" },
  checkCircle: { name: "check-circle", type: "mi" },
  trending: { name: "whatshot", type: "mi" },
  recommend: { name: "thumb-up-outline", type: "mc" },
  payments: { name: "payments", type: "mi" },
  playlist_addCheck: { name: "playlist-add", type: "mi" },
  trending_up: { name: "trending-up", type: "mi" },
  person: { name: "account-check-outline", type: "mc" },
  lock: { name: "lock", type: "mi" },
  dark_mode: { name: "dark-mode", type: "mi" },
  system_update: { name: "system-update", type: "mi" },
  local_offer: { name: "local-offer", type: "mi" },


  // Profile screen
  keyBoard_right_arrow: { name: 'keyboard-arrow-right', type:'mi'},

  linked_accounts: { name: 'manage-accounts', type: 'mi'},
  my_interests: { name: 'interests', type: 'mi'},
  manage_cards: { name: 'credit-card', type: 'mi'},
  payment_upi: { name: 'payments', type: 'mi'},
  payment_history: { name: 'receipt-long', type: 'mi'},
  contact_us: { name: 'support-agent', type: 'mi'},
  privacy_policy: { name: 'privacy-tip', type: 'mi'},
  terms_conditions: { name: 'description', type: 'mi'},
  app_info: { name: 'info', type: 'mi'},

    
  // Profile 
  profile_Icon: {name: 'account-outline', type: 'mc'},
  camera: { name: 'camera', type: 'mc'},
  gallery: { name: 'photo-library', type: 'mi'},

  // ----- Cards Sections
  empty_state_myInterests: { name: 'view-dashboard-outline', type: 'mc'},




  // Payment Success
  round_check_success: { name: 'check', type:'mi'},

} as const;

export type IconKey = keyof typeof ICONS;
export type IconType = "mc" | "mi";

export const ICON_KEYS = {
  CLOSE: 'close',
  INFO_ICON: 'infoIcon',

  PROFILE_ICON: 'profile_Icon',

  LINKED_ACCOUNTS: "linked_accounts",
  MY_INTERESTS: "my_interests",
  MANAGE_CARDS: "manage_cards",
  PAYMENT_UPI: "payment_upi",
  PAYMENT_HISTORY: "payment_history",
  CONTACT_US: "contact_us",
  PRIVACY_POLICY: "privacy_policy",
  TERMS_CONDITIONS: "terms_conditions",
  APP_INFO: "app_info",

  DEFAULT_EMPTY_ICON: 'empty',
  EMPTY_STATE_MY_INTERESTS: 'empty_state_myInterests',
  EMPTY_FAVORITE_ADD: 'empty_favorite_add',
  EMPTY_BOOK_MARKS: 'empty_bookmarks',

} as const;