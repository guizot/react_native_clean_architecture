import { useAppContainer } from "../providers/AppProviders";

export const useI18n = () => {
  const { i18n } = useAppContainer();
  return i18n;
};
