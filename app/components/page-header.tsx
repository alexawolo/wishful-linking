interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <header className="flex md:items-center md:gap-3 flex-col md:flex-row pb-2">
      <h1 className="md:text-2xl text-lg uppercase font-semibold tracking-wider">
        {title}
      </h1>
      <h2 className="text-xs text-gray-400 uppercase">{subtitle}</h2>
    </header>
  );
};
