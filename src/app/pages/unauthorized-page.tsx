import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function UnauthorizedPage() {
  const { t } = useTranslation(['common']);

  return (
    <div className="flex h-screen items-center justify-center px-4">
      <div className="space-y-4 text-center">
        <h2 className="text-2xl font-bold">403 - {t('common:unauthorized_title')}</h2>
        <p className="text-muted-foreground">{t('common:unauthorized_message')}</p>
        <Link to="/" className="inline-block text-primary hover:underline">
          {t('common:return_home')}
        </Link>
      </div>
    </div>
  );
}
