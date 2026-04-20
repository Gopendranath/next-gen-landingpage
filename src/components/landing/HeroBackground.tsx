export function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-80 sm:opacity-100">
      <svg
        className="absolute h-full w-full scale-125 sm:scale-100"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="flowGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="var(--hero-gradient-1)"
              stopOpacity="0.5"
            />
            <stop
              offset="50%"
              stopColor="var(--hero-gradient-2)"
              stopOpacity="0.35"
            />
            <stop
              offset="100%"
              stopColor="var(--hero-gradient-3)"
              stopOpacity="0.15"
            />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M-100,100 C200,50 400,200 600,150 S900,100 1200,200 S1500,300 1600,250"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          className="animate-flow-1"
        />
        <path
          d="M-100,200 C150,300 350,100 550,250 S850,350 1050,200 S1350,100 1600,200"
          stroke="url(#flowGradient)"
          strokeWidth="1.5"
          fill="none"
          filter="url(#glow)"
          className="animate-flow-2"
        />
        <path
          d="M-100,350 C200,400 400,250 600,350 S900,450 1200,350 S1500,250 1600,350"
          stroke="url(#flowGradient)"
          strokeWidth="2.5"
          fill="none"
          filter="url(#glow)"
          className="animate-flow-3"
        />
        <path
          d="M-100,500 C250,450 450,600 650,500 S950,400 1250,500 S1450,600 1600,500"
          stroke="url(#flowGradient)"
          strokeWidth="1.5"
          fill="none"
          filter="url(#glow)"
          className="animate-flow-1"
          style={{ animationDelay: "2s" }}
        />
        <path
          d="M-100,650 C200,700 400,550 600,650 S900,750 1200,650 S1500,550 1600,650"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          className="animate-flow-2"
          style={{ animationDelay: "1s" }}
        />
        <path
          d="M200,-50 L300,850"
          stroke="var(--hero-gradient-2)"
          strokeWidth="0.5"
          strokeOpacity="var(--hero-line-opacity)"
          fill="none"
          className="hidden sm:block"
        />
        <path
          d="M400,-50 L500,850"
          stroke="var(--hero-gradient-2)"
          strokeWidth="0.5"
          strokeOpacity="var(--hero-line-opacity)"
          fill="none"
          className="hidden sm:block"
        />
        <path
          d="M800,-50 L900,850"
          stroke="var(--hero-gradient-2)"
          strokeWidth="0.5"
          strokeOpacity="var(--hero-line-opacity)"
          fill="none"
          className="hidden md:block"
        />
        <path
          d="M1100,-50 L1200,850"
          stroke="var(--hero-gradient-2)"
          strokeWidth="0.5"
          strokeOpacity="var(--hero-line-opacity)"
          fill="none"
          className="hidden lg:block"
        />
      </svg>
    </div>
  )
}
