"""Gera client/public/og.png (1200x630) no estilo "Caderno Técnico"."""

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
PAPER = (244, 241, 234)
RAISED = (251, 249, 244)
INK = (22, 24, 29)
SOFT = (86, 90, 99)
RULE = (217, 211, 198)
BRAND = (181, 66, 38)

serif = "/tmp/fonts/InstrumentSerif-Regular.ttf"
serif_italic = "/tmp/fonts/InstrumentSerif-Italic.ttf"
mono = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
sans = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

name_font = ImageFont.truetype(serif, 132)
role_font = ImageFont.truetype(sans, 30)
mono_sm = ImageFont.truetype(mono, 15)
mono_xs = ImageFont.truetype(mono, 13)
monogram_font = ImageFont.truetype(serif_italic, 64)

image = Image.new("RGB", (W, H), PAPER)
draw = ImageDraw.Draw(image)

# grade de caderno
for x in range(0, W, 40):
    draw.line([(x, 0), (x, H)], fill=(233, 228, 218), width=1)
for y in range(0, H, 40):
    draw.line([(0, y), (W, y)], fill=(236, 231, 221), width=1)

# margem vermelha
draw.line([(96, 0), (96, H)], fill=(214, 160, 148), width=2)

# moldura interna
draw.rectangle([40, 40, W - 40, H - 40], outline=INK, width=2)

# etiqueta superior
draw.text((120, 92), "PORTFÓLIO — 2026", font=mono_sm, fill=BRAND)

# nome em duas linhas
draw.text((118, 150), "Antônio José", font=name_font, fill=INK)
draw.text((118, 282), "Ramos Cunha", font=ImageFont.truetype(serif_italic, 132), fill=INK)

# linha e cargo
draw.line([(120, 444), (W - 120, 444)], fill=RULE, width=2)
draw.text((120, 468), "Engenharia da Computação  ·  UI/UX & Front-end", font=role_font, fill=SOFT)
draw.text(
    (120, 522),
    "CEUMA · SÃO LUÍS, MARANHÃO",
    font=mono_xs,
    fill=SOFT,
)

# cartão de monograma
card_w, card_h = 128, 128
card_x, card_y = W - 40 - 48 - card_w, 92
draw.rectangle([card_x, card_y, card_x + card_w, card_y + card_h], fill=RAISED, outline=INK, width=2)
draw.text(
    (card_x + 26, card_y + 24),
    "AC",
    font=monogram_font,
    fill=INK,
)

image.save("client/public/og.png", optimize=True)
print("og.png gerado")
