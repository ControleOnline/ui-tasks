import {useStore} from '@store';

/** Company whose settings are edited: the selected one, else the main company. */
export default function useSettingsCompanyId() {
  const {currentCompany, mainCompany} = useStore('people').getters;

  return Number(currentCompany?.id || mainCompany?.id || 0) || null;
}
