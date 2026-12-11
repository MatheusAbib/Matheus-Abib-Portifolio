import { translations } from '../../../utils/translations';

export const localized = (value, language) => typeof value === 'string' ? value : translations[language]?.[value?.translationKey] || translations.pt[value?.translationKey] || '';
