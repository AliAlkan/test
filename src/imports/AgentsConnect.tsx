import svgPaths from "./svg-g0us4su4y0";

function IconShieldCheck() {
  return (
    <div className="relative shrink-0 size-[42px]" data-name="Icon / ShieldCheck">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
        <g id="Icon / ShieldCheck">
          <path d={svgPaths.p9508270} id="Vector" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
}

function Frame100() {
  return (
    <div className="bg-[#262626] content-stretch flex items-center justify-center relative rounded-[32px] shrink-0 size-[96px]">
      <IconShieldCheck />
    </div>
  );
}

function IconGithub() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Github">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Github">
          <path d={svgPaths.p2a601780} id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#932794] content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[20px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <IconGithub />
      <div className="flex flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">Connect GitHub</p>
      </div>
    </div>
  );
}

function Frame107() {
  return (
    <div className="content-stretch flex h-[40px] items-center relative shrink-0">
      <Button />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-full">
      <Frame100 />
      <div className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#a3a3a3] text-[0px] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] mb-0">This agent requires GitHub connection.</p>
        <p>
          <span className="leading-[20px]">{`You can manage access anytime in `}</span>
          <span className="font-['SF_Pro:Semibold',sans-serif] font-semibold leading-[20px] text-[#4299d9]" style={{ fontVariationSettings: "'wdth' 100" }}>
            Settings
          </span>
          <span className="leading-[20px]">.</span>
        </p>
      </div>
      <Frame107 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[20px] py-[28px] relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function IconCodeXml() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon / CodeXml">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon / CodeXml">
          <path d={svgPaths.p3da54200} id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Frame111() {
  return (
    <div className="bg-[#404040] content-stretch flex items-center justify-center relative rounded-[60px] shrink-0 size-[34px]">
      <IconCodeXml />
    </div>
  );
}

function Frame110() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
      <Frame111 />
      <p className="font-['SF_Pro:Medium',sans-serif] font-medium leading-[20px] overflow-hidden relative shrink-0 text-[#fafafa] text-[14px] text-ellipsis" style={{ fontVariationSettings: "'wdth' 100" }}>
        EvoCoder
      </p>
    </div>
  );
}

function IconChevronDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ChevronDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ChevronDown">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function CommandTrigger() {
  return (
    <div className="bg-[#404040] content-stretch flex gap-[4px] h-[40px] items-center justify-center overflow-clip pl-[3px] pr-[14px] relative rounded-[9999px] shrink-0" data-name="_CommandTrigger">
      <Frame110 />
      <IconChevronDown />
    </div>
  );
}

function Frame108() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <CommandTrigger />
    </div>
  );
}

function Frame106() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame108 />
    </div>
  );
}

function Footer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Footer">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[16px] relative w-full">
          <Frame106 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#171717] content-stretch flex flex-col items-start relative rounded-[16px] shrink-0 w-[896px]">
      <div aria-hidden="true" className="absolute border border-[#262626] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame3 />
      <Footer />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative rounded-[16px] shrink-0 w-[896px]">
      <Frame2 />
    </div>
  );
}

function Frame109() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-center pb-[40px] pt-[56px] relative shrink-0 w-full">
      <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-none min-w-full overflow-hidden relative shrink-0 text-[#e5e5e5] text-[36px] text-center text-ellipsis w-[min-content] whitespace-nowrap">Hand this off to an agent</p>
      <Frame4 />
    </div>
  );
}

function IconSearch() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Search">
          <path d={svgPaths.p3114e300} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Input() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-[320px]" data-name="Input">
      <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[10px] py-[8px] relative rounded-[inherit] size-full">
        <IconSearch />
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-none overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis" style={{ fontVariationSettings: "'wdth' 100" }}>
          Search
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function IconGitPullRequest() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.pe53700} id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function IconChevronDown1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ChevronDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ChevronDown" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function CommandTrigger1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[36px] items-center overflow-clip px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-name="_CommandTrigger" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.6) 100%), linear-gradient(90deg, rgb(38, 38, 38) 0%, rgb(38, 38, 38) 100%)" }}>
      <IconGitPullRequest />
      <p className="font-['SF_Pro:Medium',sans-serif] font-medium leading-[20px] overflow-hidden relative shrink-0 text-[#fafafa] text-[14px] text-ellipsis" style={{ fontVariationSettings: "'wdth' 100" }}>
        Agent
      </p>
      <IconChevronDown1 />
    </div>
  );
}

function IconListFilter() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ListFilter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ListFilter">
          <path d={svgPaths.p6e51700} id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function IconChevronDown2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ChevronDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ChevronDown" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function CommandTrigger2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[36px] items-center overflow-clip px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-name="_CommandTrigger" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.6) 100%), linear-gradient(90deg, rgb(38, 38, 38) 0%, rgb(38, 38, 38) 100%)" }}>
      <IconListFilter />
      <p className="font-['SF_Pro:Medium',sans-serif] font-medium leading-[20px] overflow-hidden relative shrink-0 text-[#f5f5f5] text-[14px] text-ellipsis" style={{ fontVariationSettings: "'wdth' 100" }}>
        Status
      </p>
      <IconChevronDown2 />
    </div>
  );
}

function IconArrowDownNarrowWide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ArrowDownNarrowWide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ArrowDownNarrowWide">
          <path d={svgPaths.p1b969400} id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function IconChevronDown3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ChevronDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ChevronDown" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function CommandTrigger3() {
  return (
    <div className="content-stretch flex gap-[8px] h-[36px] items-center overflow-clip px-[12px] py-[6px] relative rounded-[8px] shrink-0 w-[144px]" data-name="_CommandTrigger" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.6) 100%), linear-gradient(90deg, rgb(38, 38, 38) 0%, rgb(38, 38, 38) 100%)" }}>
      <IconArrowDownNarrowWide />
      <p className="flex-[1_0_0] font-['SF_Pro:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Recently created
      </p>
      <IconChevronDown3 />
    </div>
  );
}

function IconLayoutGrid() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / LayoutGrid">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / LayoutGrid">
          <g id="Vector">
            <path d={svgPaths.p1cfa1bc0} stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
            <path d={svgPaths.p2cfdb900} stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
            <path d={svgPaths.p17f25d40} stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
            <path d={svgPaths.p15fb5e00} stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function TabsTrigger() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[12px] py-[6px] relative rounded-[6px] shrink-0 w-[28px]" data-name="_Tabs / Trigger">
      <IconLayoutGrid />
    </div>
  );
}

function IconRows() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Rows3">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Rows3">
          <path d={svgPaths.p30dab040} id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function TabsTrigger1() {
  return (
    <div className="bg-[#0a0a0a] content-stretch flex gap-[10px] h-full items-center justify-center px-[12px] py-[6px] relative rounded-[6px] shrink-0 w-[28px]" data-name="_Tabs / Trigger">
      <IconRows />
    </div>
  );
}

function Tabs() {
  return (
    <div className="bg-[#262626] content-stretch flex h-[36px] items-center p-[4px] relative rounded-[8px] shrink-0" data-name="Tabs">
      <TabsTrigger />
      <TabsTrigger1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <CommandTrigger1 />
      <CommandTrigger2 />
      <CommandTrigger3 />
      <Tabs />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Input />
      <Frame5 />
    </div>
  );
}

function Checkbox() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#737373] text-[12px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-none overflow-hidden">Name</p>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[192px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#737373] text-[12px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-none overflow-hidden">Agent</p>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#737373] text-[12px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-none overflow-hidden">Created</p>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <div className="h-[10.667px] relative w-[5.333px]" data-name="Vector">
            <div className="absolute inset-[-5.16%_-10.31%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.43333 11.7667">
                <path d={svgPaths.p1fa5c0} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[190px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#737373] text-[12px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-none overflow-hidden">Status</p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[32px] py-[12px] relative w-full">
          <Frame26 />
          <Frame28 />
          <Frame25 />
          <Frame21 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame83() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">Methodological Frameworks</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox1 />
      <Frame83 />
    </div>
  );
}

function IconGitPullRequest1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame87() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest1 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame87 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconLoader() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Loader">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_5072)" id="Icon / Loader">
          <path d={svgPaths.p2f1e6700} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
        <defs>
          <clipPath id="clip0_1_5072">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconLoader />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Thread initialization</p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame6 />
    </div>
  );
}

function IconEllipsis() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis />
    </div>
  );
}

function Frame36() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame13 />
          <Frame22 />
          <Frame18 />
          <Frame23 />
          <Frame12 />
        </div>
      </div>
    </div>
  );
}

function Checkbox2() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame84() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">Identifying Gaps in the Existing Literature</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox2 />
      <Frame84 />
    </div>
  );
}

function IconGitPullRequest2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest2 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame88 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconLoader1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Loader">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_5072)" id="Icon / Loader">
          <path d={svgPaths.p2f1e6700} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
        <defs>
          <clipPath id="clip0_1_5072">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconLoader1 />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Section 4 writing</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame7 />
    </div>
  );
}

function IconEllipsis1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis1 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame14 />
          <Frame27 />
          <Frame29 />
          <Frame30 />
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Checkbox3() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame85() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">Predicting Turnover: Regression Experiment #4</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox3 />
      <Frame85 />
    </div>
  );
}

function IconGitPullRequest3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame89() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest3 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame89 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconLoader2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Loader">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_5072)" id="Icon / Loader">
          <path d={svgPaths.p2f1e6700} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
        <defs>
          <clipPath id="clip0_1_5072">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconLoader2 />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">{`Assembly & export`}</p>
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame8 />
    </div>
  );
}

function IconEllipsis2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis2 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame16 />
          <Frame32 />
          <Frame33 />
          <Frame34 />
          <Frame17 />
        </div>
      </div>
    </div>
  );
}

function Checkbox4() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame86() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">{`Data Cleaning & Feature Engineering Brainstorm`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox4 />
      <Frame86 />
    </div>
  );
}

function IconGitPullRequest4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame90() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest4 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame90 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconCheck() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Check">
          <path d={svgPaths.p39be50} id="Vector" stroke="var(--stroke-0, #4ADE80)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.8) 0%, rgba(10, 10, 10, 0.8) 100%), linear-gradient(90deg, rgb(84, 255, 167) 0%, rgb(84, 255, 167) 100%)" }}>
      <IconCheck />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#4ade80] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Complete</p>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame9 />
    </div>
  );
}

function IconEllipsis3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis3 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame35 />
          <Frame37 />
          <Frame38 />
          <Frame39 />
          <Frame40 />
        </div>
      </div>
    </div>
  );
}

function Checkbox5() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame91() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">{`Data Cleaning & Feature Engineering Brainstorm`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox5 />
      <Frame91 />
    </div>
  );
}

function IconGitPullRequest5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame92() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[6px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest5 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame92 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconCheck1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Check">
          <path d={svgPaths.p39be50} id="Vector" stroke="var(--stroke-0, #4ADE80)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.8) 0%, rgba(10, 10, 10, 0.8) 100%), linear-gradient(90deg, rgb(84, 255, 167) 0%, rgb(84, 255, 167) 100%)" }}>
      <IconCheck1 />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#4ade80] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Complete</p>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame10 />
    </div>
  );
}

function IconEllipsis4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis4 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame42 />
          <Frame43 />
          <Frame44 />
          <Frame45 />
          <Frame46 />
        </div>
      </div>
    </div>
  );
}

function Checkbox6() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame93() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">Methodological Frameworks</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox6 />
      <Frame93 />
    </div>
  );
}

function IconGitPullRequest6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame94() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[6px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest6 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame94 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconCheck2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Check">
          <path d={svgPaths.p39be50} id="Vector" stroke="var(--stroke-0, #4ADE80)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.8) 0%, rgba(10, 10, 10, 0.8) 100%), linear-gradient(90deg, rgb(84, 255, 167) 0%, rgb(84, 255, 167) 100%)" }}>
      <IconCheck2 />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#4ade80] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Complete</p>
      </div>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame11 />
    </div>
  );
}

function IconEllipsis5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis5 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame48 />
          <Frame51 />
          <Frame52 />
          <Frame53 />
          <Frame54 />
        </div>
      </div>
    </div>
  );
}

function Checkbox7() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame95() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">Developing Protocols for Scoping, Systematic, and Realist Reviews</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox7 />
      <Frame95 />
    </div>
  );
}

function IconGitPullRequest7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[6px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest7 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame96 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconCheck3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Check">
          <path d={svgPaths.p39be50} id="Vector" stroke="var(--stroke-0, #4ADE80)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.8) 0%, rgba(10, 10, 10, 0.8) 100%), linear-gradient(90deg, rgb(84, 255, 167) 0%, rgb(84, 255, 167) 100%)" }}>
      <IconCheck3 />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#4ade80] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Complete</p>
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame60 />
    </div>
  );
}

function IconEllipsis6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis6 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame56 />
          <Frame57 />
          <Frame58 />
          <Frame59 />
          <Frame61 />
        </div>
      </div>
    </div>
  );
}

function Checkbox8() {
  return (
    <div className="bg-[#0a0a0a] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Frame97() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#f5f5f5] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-none overflow-hidden">Designing a Rigorous Knowledge Protocol</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-h-px min-w-px relative">
      <Checkbox8 />
      <Frame97 />
    </div>
  );
}

function IconGitPullRequest8() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.p9cc1880} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame98() {
  return (
    <div className="content-stretch flex gap-[8px] h-[26px] items-center justify-center max-w-[192px] p-[8px] relative rounded-[6px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%), linear-gradient(90deg, rgb(163, 163, 163) 0%, rgb(163, 163, 163) 100%)" }}>
      <IconGitPullRequest8 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px] overflow-hidden">Researcher</p>
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[192px]">
      <Frame98 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[140px]">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">6 Jul 2024</p>
      </div>
    </div>
  );
}

function IconCheck4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Check">
          <path d={svgPaths.p39be50} id="Vector" stroke="var(--stroke-0, #4ADE80)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.8) 0%, rgba(10, 10, 10, 0.8) 100%), linear-gradient(90deg, rgb(84, 255, 167) 0%, rgb(84, 255, 167) 100%)" }}>
      <IconCheck4 />
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] overflow-hidden relative shrink-0 text-[#4ade80] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] overflow-hidden">Complete</p>
      </div>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[190px]">
      <Frame67 />
    </div>
  );
}

function IconEllipsis7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Ellipsis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Ellipsis">
          <g id="Vector">
            <path d={svgPaths.p36e45a00} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p1a14b300} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
            <path d={svgPaths.p2295f880} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0">
      <IconEllipsis7 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[12px] relative w-full">
          <Frame63 />
          <Frame64 />
          <Frame65 />
          <Frame66 />
          <Frame68 />
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Frame24 />
        <Frame36 />
        <Frame50 />
        <Frame31 />
        <Frame49 />
        <Frame41 />
        <Frame47 />
        <Frame55 />
        <Frame62 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#171717] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame105() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[20px] items-start px-[32px] py-[28px] relative w-full">
        <div className="flex flex-col font-['Jost:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#a3a3a3] text-[18px] whitespace-nowrap">
          <p className="leading-none">Recents</p>
        </div>
        <Frame19 />
        <Frame20 />
      </div>
    </div>
  );
}

function Frame112() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[256px] top-[60px] w-[1242px]">
      <Frame109 />
      <Frame105 />
    </div>
  );
}

function Layer() {
  return (
    <div className="h-[36px] relative shrink-0 w-[100px]" data-name="Layer_1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 36">
        <g clipPath="url(#clip0_1_2207)" id="Layer_1">
          <g id="Group">
            <path d={svgPaths.pa09d580} fill="var(--fill-0, #FAFAFA)" id="Vector" />
            <path d={svgPaths.pff1c200} fill="var(--fill-0, #FAFAFA)" id="Vector_2" />
            <path d={svgPaths.p25403680} fill="var(--fill-0, #FAFAFA)" id="Vector_3" />
            <path d={svgPaths.p11ebb200} fill="var(--fill-0, #FAFAFA)" id="Vector_4" />
            <path d={svgPaths.p19652d00} fill="var(--fill-0, #FAFAFA)" id="Vector_5" />
            <path d={svgPaths.p3fca4400} fill="var(--fill-0, #FAFAFA)" id="Vector_6" />
          </g>
          <path d={svgPaths.pa054100} fill="var(--fill-0, #932794)" id="Vector_7" />
        </g>
        <defs>
          <clipPath id="clip0_1_2207">
            <rect fill="white" height="36" width="100" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconSearch1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Search">
          <path d={svgPaths.p3114e300} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function Input1() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[10px] py-[8px] relative size-full">
          <IconSearch1 />
          <p className="flex-[1_0_0] font-['SF_Pro:Regular',sans-serif] font-normal leading-none min-h-px min-w-px overflow-hidden relative text-[#a3a3a3] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            Search...
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#404040] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function InputWrapper() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[32px] items-start relative shrink-0 w-full" data-name="Input Wrapper">
      <Input1 />
    </div>
  );
}

function InputBasic() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[32px] items-start relative shrink-0 w-[224px]" data-name="Input / Basic">
      <InputWrapper />
    </div>
  );
}

function Frame99() {
  return (
    <div className="bg-[#932794] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[32px]">
      <p className="font-['SF_Pro:Medium',sans-serif] font-medium leading-none relative shrink-0 text-[#fafafa] text-[12px] text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
        AP
      </p>
    </div>
  );
}

function Frame101() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0">
      <InputBasic />
      <Frame99 />
    </div>
  );
}

function Frame104() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-center px-[16px] relative rounded-[9999px] shrink-0">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#a3a3a3] text-[15px]">DASHBOARD</p>
    </div>
  );
}

function Frame103() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-center px-[16px] relative rounded-[9999px] shrink-0">
      <p className="font-['Jost:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#a3a3a3] text-[15px]">APP STORE</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[10px] items-center left-1/2 top-1/2">
      <Frame104 />
      <Frame103 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[rgba(10,10,10,0.6)] content-stretch flex items-center justify-between left-0 px-[24px] py-[12px] top-0 w-[1498px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <Layer />
      <Frame101 />
      <Frame1 />
    </div>
  );
}

function IconMessageCirclePlus() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / MessageCirclePlus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / MessageCirclePlus">
          <path d={svgPaths.p26c85980} id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem() {
  return (
    <div className="h-[56px] relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] relative size-full">
          <IconMessageCirclePlus />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">New chat</p>
        </div>
      </div>
    </div>
  );
}

function ContentWrapper() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content Wrapper">
      <div aria-hidden="true" className="absolute border-[#171717] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start px-[16px] relative w-full">
        <BlocksSidebarItem />
      </div>
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <ContentWrapper />
    </div>
  );
}

function IconMessagesSquare() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / MessagesSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_2543)" id="Icon / MessagesSquare">
          <path d={svgPaths.p18a90f00} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
        <defs>
          <clipPath id="clip0_1_2543">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BlocksSidebarItem1() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconMessagesSquare />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Chats</p>
        </div>
      </div>
    </div>
  );
}

function IconBot() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Bot">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Bot">
          <path d={svgPaths.p30c73800} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconBot />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Quick Agents</p>
        </div>
      </div>
    </div>
  );
}

function IconGitPullRequest9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / GitPullRequest">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / GitPullRequest">
          <path d={svgPaths.pe53700} id="Vector" stroke="var(--stroke-0, #D75CDB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem3() {
  return (
    <div className="bg-[#260e36] relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconGitPullRequest9 />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#d75cdb] text-[15px]">Agents</p>
        </div>
      </div>
    </div>
  );
}

function IconLibraryBig() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / LibraryBig">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / LibraryBig">
          <path d={svgPaths.p1d5f3200} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem4() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconLibraryBig />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Knowledge</p>
        </div>
      </div>
    </div>
  );
}

function IconUser() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / User">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / User">
          <path d={svgPaths.p28ea4700} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-[224px]" data-name="Blocks / Sidebar Item">
      <IconUser />
      <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Personas</p>
    </div>
  );
}

function IconListTree() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / ListTree">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ListTree">
          <path d={svgPaths.p22ca4b00} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconListTree />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Lists</p>
        </div>
      </div>
    </div>
  );
}

function IconCreditCard() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / CreditCard">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / CreditCard">
          <path d={svgPaths.p1da25d80} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem7() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconCreditCard />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Plans</p>
        </div>
      </div>
    </div>
  );
}

function IconDatabase() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / Database">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Database">
          <path d={svgPaths.pc79ba00} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem8() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconDatabase />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Data Sources</p>
        </div>
      </div>
    </div>
  );
}

function ContentWrapper1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content Wrapper">
      <div className="content-stretch flex flex-col items-start pb-[8px] px-[16px] relative w-full">
        <BlocksSidebarItem1 />
        <BlocksSidebarItem2 />
        <BlocksSidebarItem3 />
        <BlocksSidebarItem4 />
        <BlocksSidebarItem5 />
        <BlocksSidebarItem6 />
        <BlocksSidebarItem7 />
        <BlocksSidebarItem8 />
      </div>
    </div>
  );
}

function BlocksSidebarItem9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pb-[6px] pt-[12px] px-[10px] relative w-full">
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Today</p>
        </div>
      </div>
    </div>
  );
}

function ContentWrapper3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Content Wrapper">
      <BlocksSidebarItem9 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Predicting Turnover: Regression Experiment #4
      </p>
    </div>
  );
}

function BlocksSidebarItem10() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[10px] py-[6px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Frame69 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Enhancing Academic Writing and Communication
      </p>
    </div>
  );
}

function BlocksSidebarItem11() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[10px] py-[6px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Frame70 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Footnotes and Frameworks
      </p>
    </div>
  );
}

function BlocksSidebarItem12() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[10px] py-[6px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Frame71 />
          </div>
        </div>
      </div>
    </div>
  );
}

function BlocksSidebarItem13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pb-[6px] pt-[12px] px-[10px] relative w-full">
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Yesterday</p>
        </div>
      </div>
    </div>
  );
}

function ContentWrapper4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Content Wrapper">
      <BlocksSidebarItem13 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Methodological Frameworks
      </p>
    </div>
  );
}

function BlocksSidebarItem14() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Frame72 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Enhancing Academic Writing and Communication
      </p>
    </div>
  );
}

function BlocksSidebarItem15() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <Frame73 />
        </div>
      </div>
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Designing a Rigorous Knowledge Protocol
      </p>
    </div>
  );
}

function BlocksSidebarItem16() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <Frame74 />
        </div>
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Ethics and Integrity in Academic Inquiry
      </p>
    </div>
  );
}

function BlocksSidebarItem17() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[10px] py-[6px] relative w-full">
          <Frame75 />
        </div>
      </div>
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Methodological Frameworks
      </p>
    </div>
  );
}

function BlocksSidebarItem18() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <Frame76 />
        </div>
      </div>
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Enhancing Academic Writing and Communication
      </p>
    </div>
  );
}

function BlocksSidebarItem19() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Frame77 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Designing a Rigorous Knowledge Protocol
      </p>
    </div>
  );
}

function BlocksSidebarItem20() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <Frame78 />
        </div>
      </div>
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Ethics and Integrity in Academic Inquiry
      </p>
    </div>
  );
}

function BlocksSidebarItem21() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <Frame79 />
        </div>
      </div>
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[20px] overflow-hidden relative shrink-0 text-[#a3a3a3] text-[14px] text-ellipsis w-full whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Ethics and Integrity in Academic Inquiry
      </p>
    </div>
  );
}

function BlocksSidebarItem22() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[10px] py-[6px] relative w-full">
          <Frame80 />
        </div>
      </div>
    </div>
  );
}

function ContentWrapper2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start pb-[8px] px-[4px] relative shrink-0 w-[210px]" data-name="Content Wrapper">
      <ContentWrapper3 />
      <BlocksSidebarItem10 />
      <BlocksSidebarItem11 />
      <BlocksSidebarItem12 />
      <ContentWrapper4 />
      <BlocksSidebarItem14 />
      <BlocksSidebarItem15 />
      <BlocksSidebarItem16 />
      <BlocksSidebarItem17 />
      <BlocksSidebarItem18 />
      <BlocksSidebarItem19 />
      <BlocksSidebarItem20 />
      <BlocksSidebarItem21 />
      <BlocksSidebarItem22 />
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0">
      <div className="bg-[#171717] col-1 h-[414px] ml-0 mt-0 relative row-1 w-[14px]">
        <div aria-hidden="true" className="absolute border-[#262626] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      </div>
      <div className="bg-[#404040] col-1 h-[254px] ml-[3px] mt-[6px] rounded-[4px] row-1 w-[8px]" />
    </div>
  );
}

function Frame102() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px overflow-clip relative rounded-[8px]" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.6) 100%), linear-gradient(90deg, rgb(38, 38, 38) 0%, rgb(38, 38, 38) 100%)" }}>
      <ContentWrapper2 />
      <Group />
    </div>
  );
}

function Frame81() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
      <div className="content-stretch flex flex-col items-start pb-[16px] px-[16px] relative size-full">
        <Frame102 />
      </div>
    </div>
  );
}

function IconPanelLeft() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / PanelLeft">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / PanelLeft">
          <path d={svgPaths.paee2100} id="Vector" stroke="var(--stroke-0, #A3A3A3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
        </g>
      </svg>
    </div>
  );
}

function BlocksSidebarItem23() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Blocks / Sidebar Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <IconPanelLeft />
          <p className="font-['Jost:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#fafafa] text-[15px]">Collapse sidebar</p>
        </div>
      </div>
    </div>
  );
}

function ContentWrapper5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content Wrapper">
      <div className="content-stretch flex flex-col items-start pb-[16px] px-[16px] relative w-full">
        <BlocksSidebarItem23 />
      </div>
    </div>
  );
}

function BlocksSidebarAssistant() {
  return (
    <div className="absolute bg-[rgba(10,10,10,0.6)] content-stretch flex flex-col gap-[8px] h-[858px] items-start left-0 top-[60px] w-[256px]" data-name="Blocks / Sidebar / Assistant">
      <div aria-hidden="true" className="absolute border-[#171717] border-r border-solid inset-0 pointer-events-none" />
      <Frame82 />
      <ContentWrapper1 />
      <Frame81 />
      <ContentWrapper5 />
    </div>
  );
}

export default function AgentsConnect() {
  return (
    <div className="bg-[#0a0a0a] relative size-full" data-name="Agents _Connect">
      <div className="absolute left-[494px] size-[420px] top-[-325px]">
        <div className="absolute inset-[-142.86%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1620 1620">
            <g filter="url(#filter0_f_1_2983)" id="Ellipse 452">
              <circle cx="810" cy="810" fill="var(--fill-0, #652794)" fillOpacity="0.7" r="210" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1620" id="filter0_f_1_2983" width="1620" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_2983" stdDeviation="300" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Frame112 />
      <Header />
      <BlocksSidebarAssistant />
      <div className="absolute bg-[#171717] h-[918px] left-[1498px] top-0 w-[14px]">
        <div aria-hidden="true" className="absolute border-[#262626] border-l border-solid inset-[0_0_0_-1px] pointer-events-none" />
      </div>
      <div className="absolute bg-[#404040] h-[254px] left-[1501px] rounded-[4px] top-[6px] w-[8px]" />
    </div>
  );
}