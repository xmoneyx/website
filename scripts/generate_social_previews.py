"""Generate the branded Open Graph images in static/social."""

import base64
import html
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "static" / "social"
LOGO = ROOT / "static" / "icons" / "android-chrome-512x512.png"

PAGES = {
	"home": ("Stable digital money", "Decentralized payments built for PayTo"),
	"transparency": ("Reserves & transparency", "Explore backing, supply and verification"),
	"minting": ("Mint MoneyX", "Requirements and the minting process"),
	"rates": ("Foreign exchange rates", "Global and digital currency pricing"),
	"faq": ("Questions & answers", "MoneyX, reserves and token controls"),
}


def main() -> None:
	OUTPUT.mkdir(parents=True, exist_ok=True)
	logo = base64.b64encode(LOGO.read_bytes()).decode("ascii")
	for name, (title, subtitle) in PAGES.items():
		svg = f"""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
	<defs>
		<linearGradient id="bg" x2="1" y2="1"><stop stop-color="#10152F"/><stop offset="0.58" stop-color="#342B8D"/><stop offset="1" stop-color="#635BFF"/></linearGradient>
		<radialGradient id="glow"><stop stop-color="#36D9EF" stop-opacity=".62"/><stop offset="1" stop-color="#36D9EF" stop-opacity="0"/></radialGradient>
	</defs>
	<rect width="1200" height="630" fill="url(#bg)"/>
	<circle cx="1030" cy="75" r="435" fill="url(#glow)"/>
	<circle cx="1125" cy="560" r="310" fill="#FFFFFF" opacity=".055"/>
	<path d="M760 630L1200 175M920 630L1200 345" stroke="#FFFFFF" stroke-opacity=".10" stroke-width="2"/>
	<image x="76" y="72" width="100" height="100" xlink:href="data:image/png;base64,{logo}"/>
	<text x="198" y="139" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="42" font-weight="700">MoneyX</text>
	<rect x="76" y="214" width="64" height="5" rx="2.5" fill="#4FE1F3"/>
	<text x="76" y="330" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="62" font-weight="700">{html.escape(title)}</text>
	<text x="78" y="397" fill="#E7E7FF" font-family="Arial, sans-serif" font-size="32">{html.escape(subtitle)}</text>
	<text x="78" y="554" fill="#C8C9F5" font-family="Arial, sans-serif" font-size="22">moneyx.forex</text>
</svg>"""
		with (OUTPUT / f"{name}.png").open("wb") as image:
			subprocess.run(["rsvg-convert", "-f", "png"], input=svg.encode(), stdout=image, check=True)


if __name__ == "__main__":
	main()
