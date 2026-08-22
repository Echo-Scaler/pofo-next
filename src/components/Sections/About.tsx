import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {useLanguage} from '../../context/LanguageContext';
import {SectionId, useData} from '../../data/data';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  const {aboutData} = useData();
  const {language} = useLanguage();
  const {profileImageSrc, description, aboutItems} = aboutData;
  return (
    <Section className="bg-neutral-800" sectionId={SectionId.About}>
      <div className={classNames('grid grid-cols-1 gap-y-4', {'md:grid-cols-4': !!profileImageSrc})}>
        {!!profileImageSrc && (
          <div className="col-span-1 flex justify-center md:justify-start">
            <div className="relative h-60 w-44 overflow-hidden rounded-2xl shadow-xl ring-2 ring-orange-500/40 sm:h-72 sm:w-52 md:h-80 md:w-60">
              <Image alt="about-me-image" className="h-full w-full object-cover object-top" src={profileImageSrc} />
            </div>
          </div>
        )}
        <div className={classNames('col-span-1 flex flex-col gap-y-6', {'md:col-span-3': !!profileImageSrc})}>
          <div className="flex flex-col gap-y-3">
            <h2 className="text-2xl font-bold text-white">{language === 'ja' ? '自己紹介' : 'About me'}</h2>
            <div className="space-y-3 text-stone-200">
              {typeof description === 'string'
                ? description
                    .split('\n\n')
                    .filter(Boolean)
                    .map((para, idx) => (
                      <p className="prose-sm text-gray-300 sm:prose-base leading-relaxed" key={idx}>
                        {para.trim()}
                      </p>
                    ))
                : description}
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutItems.map(({label, text, Icon}, idx) => (
              <li className="col-span-1 flex items-start gap-x-2" key={idx}>
                {Icon && <Icon className="h-5 w-5 flex-shrink-0 text-white" />}
                <span className="text-sm font-bold text-white">{label}:</span>
                <span className="text-sm text-gray-300">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
