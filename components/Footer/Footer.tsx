'use client';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { Logo } from '@/components/Logo/Logo';
import { footerNavItems, socials } from '@/lib/helpers';
import { SocialLink } from '@/components/SocialLink/SocialLink';
import { EmailLink } from '@/components/EmailLink/EmailLink';
import { config } from '@/lib/config';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const FooterColTitle = ({ children }: { children: React.ReactNode }) => (
  <p className="text-white/40 text-[11px] font-semibold uppercase tracking-[1.5px] mb-[16px] m-0">{children}</p>
);

export const Footer = () => {
  const theme = useTheme();
  const isMob = useMediaQuery(theme.breakpoints.down(765));

  const pathname = usePathname();
  const router = useRouter();

  const scrollTo = (id: string) => {
    if (!id) {
      return;
    }
    if (pathname !== '/') {
      router.push(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const NavButton = ({ label, id, href }: { label: string; id: string; href?: string }) => {
    if (href) {
      return (
        <Link href={href} className="text-white/60 hover:text-white text-[14px] text-left no-underline transition-colors duration-200">
          {label}
        </Link>
      );
    }
    return (
      <button onClick={() => scrollTo(id)} className="text-white/60 hover:text-white text-[14px] text-left transition-colors duration-200 bg-transparent border-none cursor-pointer p-0">
        {label}
      </button>
    );
  };

  return (
    <Box component="footer" aria-label="Футер сайту Укртелеком" className="w-full mt-[60px]" sx={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <Box className="max-w-[1170px] mx-auto px-[24px] py-[40px]">
        {isMob ? (
          <Box className="flex flex-col gap-0">
            <Box className="flex justify-center mb-[28px]"><Logo /></Box>

            <a href={`tel:+38${config.phone}`} className="no-underline flex flex-col items-center mb-[28px]" aria-label={`Зателефонувати: ${config.phone}`}>
              <Box className="w-full rounded-[16px] py-[18px] px-[20px] flex flex-col items-center gap-[4px]" sx={{ background: 'linear-gradient(135deg, rgba(0,179,220,0.15) 0%, rgba(0,179,220,0.05) 100%)', border: '1px solid rgba(0,179,220,0.3)' }}>
                <span className="text-[#00B3DC] text-[26px] font-bold tracking-wide">{config.phone}</span>
              </Box>
            </a>

            <Box className="grid grid-cols-2 gap-[8px] mb-[28px]">
              {footerNavItems.map(({ label, id, href }) => (
                <div key={label}>
                  {href ? (
                    <Link href={href} className="no-underline rounded-[10px] py-[12px] px-[16px] text-white/70 text-[14px] font-medium text-center transition-all duration-200 block" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
                      {label}
                    </Link>
                  ) : (
                    <button onClick={() => scrollTo(id)} className="rounded-[10px] py-[12px] px-[16px] text-white/70 text-[14px] font-medium text-center transition-all duration-200 bg-transparent cursor-pointer w-full" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
                      {label}
                    </button>
                  )}
                </div>
              ))}
            </Box>

            <Box className="flex flex-wrap justify-center gap-x-[16px] gap-y-[8px] mb-[24px]">
              {socials.map(({ label, href }) => <SocialLink key={href} label={label} href={href} className="text-white/50 text-[13px]" />)}
            </Box>

            <Box className="flex justify-center">
              <EmailLink className="text-white/40 text-[13px]" email={config.email ?? ''} />
            </Box>
          </Box>
        ) : (
          <Box className="flex justify-between items-start">
            <Box className="max-w-[280px]">
              <Logo />
              <p className="text-white/50 text-[13px] leading-[1.6] m-0 mt-[16px]">
                Підключення оптичного енергонезалежного інтернету GPON по всій Україні. Швидкість до 1 Гбіт/с. Енергонезалежна мережа до 96 годин.
              </p>
            </Box>

            <Box>
              <FooterColTitle>Навігація</FooterColTitle>
              <Box className="flex flex-col gap-[10px]">
                {footerNavItems.map(({ label, id, href }) => (
                  <NavButton key={label} label={label} id={id} href={href} />
                ))}
              </Box>
            </Box>

            <Box>
              <FooterColTitle>Контакти</FooterColTitle>
              <Box className="flex flex-col gap-[12px]">
                <a href={`tel:+38${config.phone}`} className="no-underline group" aria-label={`Зателефонувати: ${config.phone}`}>
                  <span className="text-[#00B3DC] text-[20px] font-bold group-hover:text-white transition-colors duration-200">{config.phone}</span>
                </a>
                <EmailLink className="text-white/50 hover:text-white text-[13px] transition-colors duration-200" email={config.email ?? ''} />
              </Box>
            </Box>

            <Box>
              <FooterColTitle>Соцмережі</FooterColTitle>
              <Box className="flex flex-col gap-[10px]">
                {socials.map(({ label, href }) => <SocialLink key={href} label={label} href={href} className="text-white/60 hover:text-[#00B3DC] text-[14px]" />)}
              </Box>
            </Box>
          </Box>
        )}
      </Box>

      <Box className="max-w-[1170px] mx-auto px-4 py-[32px]" sx={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white/30 text-[13px] font-semibold mb-[10px]">
          Підключити оптичний енергонезалежний інтернет GPON від Укртелеком по всій Україні
        </p>
        <p className="text-white/25 text-[12px] leading-[1.7] m-0">
          Ми — офіційний представник Укртелеком: допомагаємо підключити оптичний інтернет GPON зі швидкістю до 1 Гбіт/с у Києві, Харкові, Одесі, Дніпрі, Запоріжжі, Львові та інших містах України. Технологія GPON забезпечує стабільний інтернет з енергонезалежністю мережі до 96 годин. Тарифи від {config.internetPrice} грн/міс з фіксованою ціною на 2 роки. <Link href="/blog" className="text-white/40 hover:text-white/70 transition-colors">Читати більше про GPON</Link>.
        </p>
      </Box>

      <Box className="py-[20px]" sx={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.2)' }}>
        <Box className="max-w-[1170px] mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-[8px]">
          <span className="text-white/55 text-[12px] text-center">
            © {new Date().getFullYear()} Офіційний представник АТ «Укртелеком». Послуги звʼязку надає АТ «Укртелеком» —{' '}
            <a href="https://ukrtelecom.ua" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white underline underline-offset-2">ukrtelecom.ua</a>.
          </span>
        </Box>
      </Box>
    </Box>
  );
};
