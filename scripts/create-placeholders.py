import os

os.makedirs('public/images/placeholders', exist_ok=True)

def create_svg(path, title, subtitle, accent="#8B1E2D"):
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <rect width="800" height="450" fill="#f4f4f7"/>
  <defs>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="0.5"/>
    </pattern>
  </defs>
  <rect width="800" height="450" fill="url(#grid)"/>
  <rect x="20" y="20" width="760" height="410" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1" rx="8"/>
  <circle cx="400" cy="180" r="48" fill="{accent}" opacity="0.1"/>
  <circle cx="400" cy="180" r="32" fill="{accent}" opacity="0.2"/>
  <text x="400" y="280" font-family="-apple-system, BlinkMacSystemFont, 'Inter', sans-serif" font-size="20" font-weight="600" fill="#1d1d1f" text-anchor="middle">{title}</text>
  <text x="400" y="310" font-family="'JetBrains Mono', monospace" font-size="12" fill="#6e6e73" text-anchor="middle" letter-spacing="1">{subtitle}</text>
</svg>"""
    with open(path, 'w') as f:
        f.write(svg)

def create_avatar(path, initials):
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" fill="#ebebef"/>
  <circle cx="100" cy="80" r="36" fill="#8B1E2D" opacity="0.2"/>
  <path d="M 40 180 C 40 130, 160 130, 160 180 Z" fill="#8B1E2D" opacity="0.15"/>
  <text x="100" y="88" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="600" fill="#8B1E2D" text-anchor="middle">{initials}</text>
</svg>"""
    with open(path, 'w') as f:
        f.write(svg)

# Favicon
favicon = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#8B1E2D"/>
  <path d="M8 16 H14 V10 H20 V22 H24" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>"""
with open('public/favicon.svg', 'w') as f:
    f.write(favicon)

# Avatars
create_avatar('public/images/placeholders/avatar-neutral.svg', 'CE')
create_avatar('public/images/placeholders/alumni-neutral-1.svg', 'AL')
create_avatar('public/images/placeholders/alumni-neutral-2.svg', 'AL')

# Projects
create_svg('public/images/placeholders/project-neuromorphic.svg', 'Neuromorphic NoC', 'HARDWARE • SNN INTERCONNECT')
create_svg('public/images/placeholders/project-swarm.svg', 'Pera Swarm Robotics', 'ROBOTICS • MULTI-AGENT')
create_svg('public/images/placeholders/project-riscv.svg', 'RV32IM 5-Stage Core', 'COMPUTER ARCHITECTURE • FPGA')
create_svg('public/images/placeholders/project-greenhouse.svg', 'Smart Greenhouse IoT', 'CYBER-PHYSICAL • LORAWAN')
create_svg('public/images/placeholders/project-waste.svg', 'Smart Waste Telemetry', 'IOT SENSORS • MESH NETWORK')
create_svg('public/images/placeholders/project-transit.svg', 'School Van Transit Tracking', 'SOFTWARE ENGINEERING • GPS')

# Achievements
create_svg('public/images/placeholders/achievement-idealize.svg', 'IDEALIZE 2026 Champions', 'AGENTIC AI HEALTHCARE DIAGNOSTICS')
create_svg('public/images/placeholders/achievement-octwave.svg', 'OctWave 3.0 Runner-Up', 'WIRELESS TRANSCEIVER PROTOCOLS')
create_svg('public/images/placeholders/achievement-codefest.svg', 'SLIIT CODEFEST Finalists', 'COMPETITIVE PROGRAMMING')
create_svg('public/images/placeholders/achievement-netx.svg', 'NetX IoT 1st Runner-Up', 'SMART IV INFUSION MONITORING')

print("Created all neutral SVG placeholders successfully.")
