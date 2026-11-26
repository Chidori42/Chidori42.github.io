export type Language = 'en' | 'fr' | 'ar';

export const getDirection = (language: Language): 'ltr' | 'rtl' =>
  language === 'ar' ? 'rtl' : 'ltr';
