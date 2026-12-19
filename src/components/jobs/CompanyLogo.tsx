import { COMPANIES } from '../../data/companies/companies';
import { cn } from '../../utils/formatters';

interface CompanyLogoProps {
  companyId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CompanyLogo({ companyId, size = 'md', className }: CompanyLogoProps) {
  const company = COMPANIES[companyId];
  const dims =
    size === 'sm'
      ? 'h-8 w-8 text-xs'
      : size === 'lg'
        ? 'h-12 w-12 text-base'
        : 'h-10 w-10 text-sm';

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-md border border-hs-border font-extrabold tracking-tight',
        dims,
        className
      )}
      style={{
        backgroundColor: company?.logoColor ?? '#0F1115',
        color: company?.logoTextColor ?? '#FFFFFF',
      }}
      aria-hidden="true"
    >
      {company?.shortName ?? '?'}
    </div>
  );
}
