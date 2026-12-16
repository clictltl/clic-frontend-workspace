// assets
export { default as logoClic } from './assets/logo-clic.svg';

// types
export * from './types/global.d';
export * from './types/asset';
export * from './types/project';
export * from './types/telemetry';

// auth
export { useAuth, checkLogin, getNonce, refreshNonce } from './auth/auth';
export { default as AuthMenu } from './auth/AuthMenu.vue';

// composables
export { useHistoryActions, useHistoryShortcuts } from './composables/useHistoryShortcuts';
export { useEditorBootstrap } from './composables/useEditorBootstrap';
export type { EditorBootstrapOptions } from './composables/useEditorBootstrap';

//plugins
export { piniaInteractionHistoryPlugin } from './plugins/piniaInteractionHistory';

// utils
export { decodeHtml } from './utils/decodeHtml';
export { copyText } from './utils/clipboard';
export { apiErrorMessage, requestErrorMessage, API_ERROR_KEYS, ApiError, NetworkError } from './utils/apiErrors';
export type { ApiErrorCode } from './utils/apiErrors';
export { exportClicFile, importClicFile } from './utils/projectIO';
export { useSharedAssetStore } from './utils/useSharedAssetStore';
export { createSharedProjects } from './utils/useSharedProjects';
export * from './utils/id';
export { getAppVersionInfo } from './utils/appVersion';
export { formatSiteDate } from './utils/siteDate';
export { appGuideUrl } from './utils/appGuide';
export type { AppGuide } from './utils/appGuide';
export type { AppVersionInfo } from './utils/appVersion';

// ui
export { default as AppHeader } from './ui/AppHeader.vue';
export { default as RuntimeHeader } from './ui/RuntimeHeader.vue'
export { default as LanguageSwitcher } from './ui/LanguageSwitcher.vue'
export { default as FileMenu } from './ui/FileMenu.vue';
export { useToast } from './ui/useToast';
export { default as ToastContainer } from './ui/ToastContainer.vue';
export { default as LinkExpiryNote } from './ui/LinkExpiryNote.vue';

// ui/modals
export { default as SaveAsModal } from './ui/modals/SaveAsModal.vue';
export { default as OpenProjectModal } from './ui/modals/OpenProjectModal.vue';
export { default as DeleteProjectModal } from './ui/modals/DeleteProjectModal.vue';
export { default as ShareModal } from './ui/modals/ShareModal.vue';
export { default as PublishModal } from './ui/modals/PublishModal.vue';
export { default as UnsavedChangesModal } from './ui/modals/UnsavedChangesModal.vue';
export { default as NeedSaveModal } from './ui/modals/NeedSaveModal.vue';
export { default as InvalidShareLinkModal } from './ui/modals/InvalidShareLinkModal.vue';
export { default as BaseModal } from './ui/modals/BaseModal.vue';
export { default as ConfirmModal } from './ui/modals/ConfirmModal.vue';

// analytics
export * from './analytics/matomo';
export { telemetryService } from './analytics/telemetry';
export * from './analytics/telemetryApi';

// replay
export { useReplayEngine, formatReplayTime, parseTelemetryTimestamp } from './replay/useReplayEngine';
export type { ReplayEngine } from './replay/useReplayEngine';
export { isPatchMutation, applyPatchMutation } from './replay/patches';
export type { ReplayEventView } from './replay/types';
export { default as ReplaySessionList } from './replay/ReplaySessionList.vue';
export { default as ReplayPlayerBar } from './replay/ReplayPlayerBar.vue';
export { default as ReplayEventFeed } from './replay/ReplayEventFeed.vue';

// i18n
export { i18n, setLocale, availableLocales, ENABLE_LANGUAGE_SWITCHER } from './i18n';
export type { SupportedLocales } from './i18n';