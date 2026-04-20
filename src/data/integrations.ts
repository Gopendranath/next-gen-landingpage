import {
  GoogleCalendarIcon,
  MicrosoftIcon,
  ZoomIcon,
  SlackIcon,
  HubSpotIcon,
  SalesforceIcon,
} from "@/components/icons/IntegrationIcons"

export const integrations = [
  { name: "Google", Icon: GoogleCalendarIcon },
  { name: "Slack", Icon: SlackIcon },
  { name: "Zoom", Icon: ZoomIcon },
  { name: "Salesforce", Icon: SalesforceIcon },
  { name: "HubSpot", Icon: HubSpotIcon },
  { name: "Microsoft", Icon: MicrosoftIcon },
]

export const CX = 210
export const CY = 210
export const R = 152

export const positions = [0, 60, 120, 180, 240, 300].map((deg) => {
  const rad = ((deg - 90) * Math.PI) / 180
  return { x: CX + R * Math.cos(rad), y: CY + R * Math.sin(rad) }
})
