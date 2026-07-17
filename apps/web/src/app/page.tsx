export default function Home() {
  return (
    <main className="min-h-svh bg-[#fbfaf7] text-[#26231f]">
      <section className="mx-auto flex min-h-svh w-full max-w-[680px] flex-col px-7 py-10 sm:px-10">
        <header className="flex items-center justify-between text-sm text-[#5f5a52]">
          <p className="font-medium">정신차려앱</p>
          <p>호코치</p>
        </header>

        <div className="flex flex-1 flex-col justify-center gap-16">
          <div className="relative h-5 w-5" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-[#c9875b]/35 blur-md" />
            <span className="ambient-dot absolute inset-1 rounded-full bg-[#b66f45]" />
          </div>

          <div className="max-w-[520px] space-y-7">
            <h1 className="text-[2.4rem] font-semibold leading-[1.16] tracking-normal text-balance sm:text-6xl">
              오늘의 상태를 짧게 남기세요.
            </h1>
            <p className="max-w-[430px] text-lg leading-8 text-[#696158]">
              기분, 에너지, 생활 요인, 그리고 머릿속을 차지한 한 가지를 기록합니다.
              호코치는 시간이 지나며 반복되는 패턴을 조용히 짚어줍니다.
            </p>
          </div>
        </div>

        <footer className="pb-2 text-sm leading-6 text-[#7c746a]">
          진단이나 치료가 아니라, 나를 더 선명하게 보기 위한 개인 기록입니다.
        </footer>
      </section>
    </main>
  );
}
