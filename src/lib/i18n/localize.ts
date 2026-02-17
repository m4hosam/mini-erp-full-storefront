export function localizeText(nameEn: string, nameAr: string, language?: string): string {
  if (language === 'ar') {
    return nameAr || nameEn;
  }
  return nameEn || nameAr;
}

export function toLocale(language?: string): string {
  return language === 'ar' ? 'ar-EG' : 'en-US';
}
