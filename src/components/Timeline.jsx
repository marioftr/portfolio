import { useTranslation } from '../hooks/useTranslation';

const CURRENT_LABEL = { es: 'En curso', ca: 'En curs', gl: 'En curso', en: 'Ongoing' };

function Entry({ item, language }) {
  const desc = item.description[language] || item.description.es;
  const groups = Array.isArray(desc) ? desc : [{ subtitle: null, location: item.location, text: desc }];
  const place = item.institution || item.company;

  return (
    <div className="grid grid-cols-[4.25rem_1fr] sm:grid-cols-[5rem_1fr] items-baseline gap-x-4 sm:gap-x-8 py-7 border-t border-border first:border-t-0">
      <span className="font-display text-base sm:text-xl text-ink-light leading-snug">{item.year}</span>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug">
            {item.title[language] || item.title.es}
            {item.current && (
              <span className="ml-3 align-middle inline-block rounded-full border border-primary/50 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary font-sans">
                {CURRENT_LABEL[language] || CURRENT_LABEL.es}
              </span>
            )}
          </h3>
          {place && (
            <p className="text-primary font-semibold text-sm leading-snug">
              {place}
              {item.location && <span className="text-ink-light font-normal"> — {item.location}</span>}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {groups.map((group, idx) => (
            <div key={idx} className="flex flex-col gap-1">
              {group.subtitle && (
                <h4 className="text-primary font-semibold text-sm leading-snug">
                  {group.subtitle}
                  {group.location && <span className="text-ink-light font-normal"> — {group.location}</span>}
                </h4>
              )}
              <p className="text-ink-light text-sm leading-relaxed max-w-xl">{group.text}</p>
            </div>
          ))}
        </div>

        {item.tags?.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Tools">
            {item.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-ink-light">{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function TimelineColumn({ eyebrow, items, language }) {
  return (
    <div>
      <p className="text-ink-light font-bold uppercase tracking-[0.15em] text-xs mb-2">{eyebrow}</p>
      <div>
        {items.map((item) => <Entry key={item.id} item={item} language={language} />)}
      </div>
    </div>
  );
}

export default function Timeline({ experience, education }) {
  const { language, t } = useTranslation();
  const experienceLabel = { es: 'Experiencia', ca: 'Experiència', gl: 'Experiencia', en: 'Experience' };

  return (
    <div className="flex flex-col gap-14">
      <TimelineColumn eyebrow={experienceLabel[language] || experienceLabel.es} items={experience} language={language} />
      <TimelineColumn eyebrow={t('education_title')} items={education} language={language} />
    </div>
  );
}
