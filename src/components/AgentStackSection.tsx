import { useLanguage } from '@/contexts/language-context';
import { useInView } from '@/hooks/use-in-view';

const groups = [
  {
    key: 'platforms',
    items: ['1', '2', '3', '4', '5'],
  },
  {
    key: 'inference',
    items: ['1', '2', '3', '4', '5'],
  },
  {
    key: 'platform',
    items: ['1', '2', '3', '4', '5'],
  },
];

const AgentStackSection = () => {
  const { t } = useLanguage();
  const { ref, inView } = useInView();

  return (
    <section ref={ref} id="agents" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-border">
      <div className="max-w-6xl">
        <h2 className={`fade-ready font-mono-label text-accent mb-4 flex items-center gap-3${inView ? ' in-view' : ''}`}>
          <span className="text-muted-foreground">//</span>
          {t('agents.title')}
        </h2>
        <p
          className={`fade-ready text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 font-light leading-relaxed${inView ? ' in-view' : ''}`}
          style={{ transitionDelay: inView ? '0.05s' : '0s' }}
        >
          {t('agents.intro')}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {groups.map((group, index) => (
            <article
              key={group.key}
              className={`fade-ready glass-shell${inView ? ' in-view' : ''}`}
              style={{ transitionDelay: inView ? `${0.1 + index * 0.08}s` : '0s' }}
            >
              <div className="glass h-full rounded-[calc(var(--radius)-1px)] p-6 flex flex-col gap-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-label text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl md:text-2xl font-display font-medium">
                    {t(`agents.${group.key}.title`)}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {t(`agents.${group.key}.desc`)}
                </p>
                <ul className="space-y-2.5 text-sm text-foreground/85">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{t(`agents.${group.key}.${item}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentStackSection;
