import { useTranslation } from '../hooks/useTranslation';

const PRESENT_LABEL = { es: 'presente', ca: 'present', gl: 'presente', en: 'present' };

// La ubicación puede ser un texto único o uno por idioma.
const localized = (value, language) => (typeof value === 'object' ? value[language] || value.es : value);

function Entry({ item, language }) {
  const location = localized(item.location, language);
  const desc = item.description[language] || item.description.es;
  const groups = Array.isArray(desc) ? desc : [{ subtitle: null, location, text: desc }];
  const place = item.institution || item.company;
  const year = item.current ? `${item.year} - ${PRESENT_LABEL[language] || PRESENT_LABEL.es}` : item.year;

  return (
    <div className="grid grid-cols-[4.25rem_1fr] sm:grid-cols-[5rem_1fr] items-baseline gap-x-4 sm:gap-x-8 py-7 border-t border-border first:border-t-0">
      <span className="font-display text-base sm:text-xl text-ink-light leading-snug">{year}</span>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug">
            {item.title[language] || item.title.es}
          </h3>
          {place && (
            <p className="text-primary font-semibold text-sm leading-snug">
              <span lang={item.companyLang}>{place}</span>
              {item.companyRoman && <span className="text-ink-light font-normal"> {item.companyRoman}</span>}
              {location && <span className="text-ink-light font-normal"> — {location}</span>}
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
