/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo } from "react"
import { integrations, positions, CX, CY, R } from "@/data/integrations"


function IntegrationsSection() {
  return (
    <section className="bg-background px-3 py-10 lg:py-16 overflow-hidden">
      <style>{`
        @keyframes fi0 { 0%,100%{transform:translate(-50%,-50%) translateY(0)}  50%{transform:translate(-50%,-50%) translateY(-6px)} }
        @keyframes fi1 { 0%,100%{transform:translate(-50%,-50%) translateY(0)}  50%{transform:translate(-50%,-50%) translateY(-8px)} }
        @keyframes fi2 { 0%,100%{transform:translate(-50%,-50%) translateY(0)}  50%{transform:translate(-50%,-50%) translateY(-5px)} }
        @keyframes fi3 { 0%,100%{transform:translate(-50%,-50%) translateY(0)}  50%{transform:translate(-50%,-50%) translateY(-7px)} }
        @keyframes fi4 { 0%,100%{transform:translate(-50%,-50%) translateY(0)}  50%{transform:translate(-50%,-50%) translateY(-6px)} }
        @keyframes fi5 { 0%,100%{transform:translate(-50%,-50%) translateY(0)}  50%{transform:translate(-50%,-50%) translateY(-5px)} }
        @keyframes dash-move { to { stroke-dashoffset: -20; } }
      `}</style>

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* Copy + CTA - Left side */}
          <div className="text-center lg:text-left flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-foreground dark:text-white">
                All your key tools, <br className="hidden lg:block"/><span className="italic text-foreground/50 dark:text-white/50">in sync with your meetings</span>
              </h2>
            </div>
            <p className="max-w-md mx-auto lg:mx-0 text-foreground/70 dark:text-white/60 text-base lg:text-lg leading-relaxed font-light">
              Connect Google, Slack, Zoom, Salesforce, HubSpot, and Microsoft &mdash; no tab switching, no missed context. Focus on the conversation, while we handle the data.
            </p>

          </div>

          {/* Orbit diagram - Right side */}
          <div className="relative flex-shrink-0" style={{ width: 420, height: 420, maxWidth: "100%" }}>

            <svg
              viewBox="0 0 420 420"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
              aria-hidden="true"
            >
              {/* Orbit ring */}
              <circle cx={CX} cy={CY} r={R} fill="none" className="stroke-foreground/10 dark:stroke-white/10" strokeWidth="1" strokeDasharray="4 6" />

              {/* Connector lines */}
              {positions.map((pos, i) => (
                <line
                  key={i}
                  x1={CX} y1={CY} x2={pos.x} y2={pos.y}
                  className="stroke-foreground/20 dark:stroke-white/20"
                  strokeWidth="1" strokeDasharray="3 4"
                  style={{ animation: "dash-move 2.8s linear infinite", animationDelay: `${i * 0.46}s` }}
                />
              ))}

              {/* Center pulse */}
              <circle cx={CX} cy={CY} r="24" fill="none" className="stroke-foreground/30 dark:stroke-white/30">
                <animate attributeName="r"              values="24;60"   dur="3s" repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" values="0.3;0"  dur="3s" repeatCount="indefinite" />
              </circle>
            </svg>

            {/* Center hub chip */}
            <div style={{ position: "absolute", left: CX, top: CY, transform: "translate(-50%,-50%)", zIndex: 10 }}>
              <div
                className="flex h-[80px] w-[80px] items-center justify-center rounded-full border border-border dark:border-white/20 bg-accent dark:bg-white/5 backdrop-blur-md text-foreground dark:text-white shadow-lg dark:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
              >
                {/* Globe / network icon */}
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none"
                  stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
            </div>

            {/* Integration icon chips */}
            {integrations.map(({ name, Icon }, i) => (
              <div
                key={name}
                title={name}
                style={{
                  position: "absolute",
                  left: positions[i].x,
                  top: positions[i].y,
                  animation: `fi${i} ${3.4 + i * 0.2}s ease-in-out infinite`,
                  animationDelay: `${i * 0.38}s`,
                }}
              >
                <div className="group flex h-[64px] w-[64px] items-center justify-center rounded-2xl border border-border dark:border-white/10 bg-accent/50 dark:bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:scale-[1.15] dark:hover:bg-white/[0.08] dark:hover:border-white/30 hover:border-border cursor-pointer shadow-md dark:shadow-lg text-foreground dark:text-white">
                  <Icon />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default memo(IntegrationsSection)