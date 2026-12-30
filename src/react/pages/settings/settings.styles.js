/*
 * @agents Styles of a settings section (card, title, helper text). The general settings of ui-crm reuse them,
 * so every settings tab looks the same.
 */
import {useMemo} from 'react';
import {StyleSheet} from 'react-native';

import {useThemePalette} from '../../styles/themePalette';

export const settingsSectionStyles = palette => ({
  sectionCard: {
    backgroundColor: palette.cardBackground,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    padding: 18,
    marginBottom: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  sectionIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: palette.cardIconBorder,
    marginRight: 12,
  },
  sectionHeaderCopy: {
    flex: 1,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.cardText,
  },
  sectionTitleHelp: {
    marginLeft: 8,
  },
  helperText: {
    fontSize: 13,
    color: palette.textSecondary,
    marginBottom: 14,
  },
});

export const useSettingsStyles = () => {
  const palette = useThemePalette();

  return useMemo(() => StyleSheet.create(settingsSectionStyles(palette)), [palette]);
};
