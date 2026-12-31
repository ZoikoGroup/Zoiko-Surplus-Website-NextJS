import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { solutionsMenu } from "@/lib/site";

const ASSET_BASE = "/images/header/solutions";

function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}

export default function SolutionsMenu({ onNavigate }: { onNavigate: () => void }) {
  const { hero, groups, promo } = solutionsMenu;

  return (
    <div
      id="solutions-menu"
      role="region"
      aria-label="Solutions"
      className="absolute top-[77px] left-1/2 z-50 w-[min(1325.32px,calc(100vw-40px))] -translate-x-1/2 overflow-hidden rounded-b-[18px] bg-white font-[family-name:var(--font-figtree)] shadow-[0_28px_60px_0_rgba(2,30,58,0.26)]"
    >
      <div className="flex flex-col gap-5 p-3 lg:flex-row lg:items-stretch lg:justify-center lg:gap-4 xl:gap-[22px]">
        {/* Left featured dark navy-teal card */}
        <div className="relative flex shrink-0 flex-col gap-[5px] overflow-hidden rounded-[12px] bg-[linear-gradient(147deg,#021E3A_0%,#07455A_100%)] px-[20px] pt-[24px] pb-[78px] lg:w-[168px] xl:w-[172px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[278.47px] left-[-103.19px] h-[110px] w-[258px] rounded-[92px] bg-[#D49A35]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[286.47px] left-[-30.96px] h-[110px] w-[258px] rounded-[92px] bg-[#138F86]"
          />

          <Image
            src={hero.icon}
            alt=""
            width={38}
            height={38}
            className="relative z-10 size-[38px] shrink-0"
          />

          <div className="relative z-10 pt-[12.02px]">
            <p className="text-[22px] leading-[1.2] font-bold text-white">{hero.title}</p>
          </div>

          <p className="relative z-10 text-[14.5px] leading-[21.02px] font-normal text-white">
            <Lines lines={hero.descriptionLines} />
          </p>

          <Link
            href={hero.link.href}
            onClick={onNavigate}
            className="group relative z-10 mt-0.5 inline-flex h-[33px] w-fit items-center gap-[5.8px] text-[14.5px] leading-[21px] font-semibold text-[#7FE6D7] transition-opacity hover:opacity-90"
          >
            <span>{hero.link.label}</span>
            <Image
              src={`${ASSET_BASE}/all-solutions-arrow.svg`}
              alt=""
              width={16}
              height={16}
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Three link columns: For Sellers, For Buyers, For Partners */}
        <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-0">
          {groups.map((group, index) => (
            <div
              key={group.title}
              className={`flex flex-col gap-[7.3px] pt-[14px] pb-[12px] ${
                index > 0 ? "lg:border-l lg:border-[#DCE4EA] lg:pl-4 xl:pl-[22px]" : ""
              } ${index < groups.length - 1 ? "lg:pr-3 xl:pr-[22px]" : ""}`}
            >
              <div className="flex items-center gap-[10px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[9px] bg-[#E2F6F2]">
                  <Image src={group.icon} alt="" width={23} height={23} className="size-[23px]" />
                </span>
                <h3 className="text-[16.5px] leading-[20.63px] font-bold text-[#0B2340]">{group.title}</h3>
              </div>

              <p className="text-[14px] leading-[19.59px] font-normal text-[#4A5C70]">
                <Lines lines={group.descriptionLines} />
              </p>

              <ul className="flex flex-col pt-[0.7px]">
                {group.links.map((link, linkIdx) => (
                  <li
                    key={link.titleLines.join(" ")}
                    className={linkIdx > 0 ? "border-t border-[#EDF1F4]" : undefined}
                  >
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="group flex items-center gap-[10px] py-[12px] transition-colors hover:text-[#08695F]"
                    >
                      <Image src={link.icon} alt="" width={20} height={20} className="size-[20px] shrink-0" />
                      <span
                        className={`flex-1 text-[14.8px] font-medium text-[#0B2340] transition-colors group-hover:text-[#08695F] ${
                          link.titleLines.length > 1 ? "leading-[18.48px]" : "leading-[18.5px]"
                        }`}
                      >
                        <Lines lines={link.titleLines} />
                      </span>
                      <Image
                        src={`${ASSET_BASE}/item-arrow-right.svg`}
                        alt=""
                        width={16}
                        height={16}
                        className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right promo photo card */}
        <div className="relative flex min-h-[240px] shrink-0 items-stretch overflow-hidden rounded-[12px] bg-[linear-gradient(111deg,#021E3A_19%,#0B4A5E_100%)] lg:w-[270px] xl:w-[330px]">
          <Image
            src={promo.image}
            alt={promo.alt}
            fill
            sizes="(min-width: 1280px) 330px, 270px"
            className="object-cover"
          />
          <div className="relative z-10 flex w-full flex-col justify-end py-[20px] pr-[20px] pl-[22px]">
            <Link
              href={promo.ctaHref}
              onClick={onNavigate}
              className="group inline-flex h-[40px] w-fit items-center justify-center gap-[8px] rounded-full border border-white/82 bg-white px-[16px] py-[8.5px] text-[14px] leading-[1.5] font-semibold whitespace-nowrap text-[#1E2126] transition hover:bg-[#F4F7F9]"
            >
              <span>{promo.ctaLabel}</span>
              <Image
                src={`${ASSET_BASE}/explore-platform-arrow.svg`}
                alt=""
                width={18}
                height={18}
                className="size-[18px] transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
