/*
 * @agents Theme tokens (theme store + company theme) used by the request screens and, through ui-crm,
 * by the general settings. Colors always come from the theme, never fixed.
 */
import {useMemo} from 'react';

import {useStore} from '@store';

const normalizeThemeColors = themeColors => {
  if (!themeColors) {
    return {};
  }

  if (typeof themeColors === 'object' && !Array.isArray(themeColors)) {
    return themeColors;
  }

  if (typeof themeColors !== 'string') {
    return {};
  }

  try {
    const parsedColors = JSON.parse(themeColors);
    return parsedColors &&
      typeof parsedColors === 'object' &&
      !Array.isArray(parsedColors)
      ? parsedColors
      : {};
  } catch {
    return {};
  }
};

export const buildThemePalette = themeColors => ({
  badgeBorder: themeColors.badgeBorder,
  badgeDisabledBackground: themeColors.badgeDisabledBackground,
  badgeDisabledText: themeColors.badgeDisabledText,
  badgeSelectedBackground: themeColors.badgeSelectedBackground,
  badgeSelectedBorder: themeColors.badgeSelectedBorder,
  badgeSelectedText: themeColors.badgeSelectedText,
  buttonBackground: themeColors.buttonBackground,
  buttonBackgroundSecondary: themeColors.buttonBackgroundSecondary,
  buttonBorder: themeColors.buttonBorder,
  buttonBorderSecondary: themeColors.buttonBorderSecondary,
  buttonIcon: themeColors.buttonIcon,
  buttonIconSecondary: themeColors.buttonIconSecondary,
  buttonText: themeColors.buttonText,
  buttonTextSecondary: themeColors.buttonTextSecondary,
  cardBackground: themeColors.cardBackground,
  cardBorder: themeColors.cardBorder,
  cardIconColor: themeColors.cardIconColor,
  cardIconBackground: themeColors.cardIconBackground,
  cardIconBorder: themeColors.cardIconBorder,
  cardText: themeColors.cardText,
  containerTransparentBackground: themeColors.containerTransparentBackground,
  error: themeColors.error,
  iconActive: themeColors.iconActive,
  iconDanger: themeColors.iconDanger,
  iconDisabled: themeColors.iconDisabled,
  iconInfo: themeColors.iconInfo,
  iconSuccess: themeColors.iconSuccess,
  iconWarning: themeColors.iconWarning,
  info: themeColors.info,
  inputBackground: themeColors.inputBackground,
  inputBorder: themeColors.inputBorder,
  inputDisabledBackground: themeColors.inputDisabledBackground,
  inputDisabledText: themeColors.inputDisabledText,
  inputIcon: themeColors.inputIcon,
  inputPlaceholderText: themeColors.inputPlaceholderText,
  inputText: themeColors.inputText,
  listItemBackground: themeColors.listItemBackground,
  listItemBorder: themeColors.listItemBorder,
  listItemSelectedBackground: themeColors.listItemSelectedBackground,
  listItemSelectedBorder: themeColors.listItemSelectedBorder,
  listItemSubtitleText: themeColors.listItemSubtitleText,
  listItemText: themeColors.listItemText,
  loadingSpinner: themeColors.loadingSpinner,
  modalBackground: themeColors.modalBackground,
  modalBorder: themeColors.modalBorder,
  modalCloseIcon: themeColors.modalCloseIcon,
  modalHeaderText: themeColors.modalHeaderText,
  modalOverlay: themeColors.modalOverlay,
  modalText: themeColors.modalText,
  overlayBackground: themeColors.overlayBackground,
  navigationActiveBackground: themeColors.navigationActiveBackground,
  navigationBackground: themeColors.navigationBackground,
  navigationBorder: themeColors.navigationBorder,
  navigationText: themeColors.navigationText,
  pageBackground: themeColors.pageBackground,
  primary: themeColors.primary,
  success: themeColors.success,
  switchDisabledThumb: themeColors.switchDisabledThumb,
  switchDisabledTrack: themeColors.switchDisabledTrack,
  switchOffThumb: themeColors.switchOffThumb,
  switchOffTrack: themeColors.switchOffTrack,
  switchOnThumb: themeColors.switchOnThumb,
  switchOnTrack: themeColors.switchOnTrack,
  textMuted: themeColors.textMuted,
  textPrimary: themeColors.textPrimary,
  textSecondary: themeColors.textSecondary,
  warning: themeColors.warning,
});

export const useThemePalette = () => {
  const themeStore = useStore('theme');
  const peopleStore = useStore('people');

  const themeColors = useMemo(
    () => ({
      ...normalizeThemeColors(themeStore.getters.colors),
      ...normalizeThemeColors(
        peopleStore.getters.currentCompany?.theme?.colors,
      ),
    }),
    [
      themeStore.getters.colors,
      peopleStore.getters.currentCompany?.id,
      peopleStore.getters.currentCompany?.theme?.colors,
    ],
  );

  return useMemo(
    () => buildThemePalette(themeColors),
    [themeColors],
  );
};
