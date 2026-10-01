def srgb_to_linear(c):
    c = c / 255.0
    if c <= 0.04045:
        return c / 12.92
    else:
        return ((c + 0.055) / 1.055) ** 2.4

def get_luminance(hex_str):
    hex_str = hex_str.lstrip('#')
    r = int(hex_str[0:2], 16)
    g = int(hex_str[2:4], 16)
    b = int(hex_str[4:6], 16)
    return 0.2126 * srgb_to_linear(r) + 0.7152 * srgb_to_linear(g) + 0.0722 * srgb_to_linear(b)

def get_contrast(hex1, hex2):
    l1 = get_luminance(hex1)
    l2 = get_luminance(hex2)
    lighter = max(l1, l2)
    darker = min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)

light_surfaces = {
    'bg-base': '#fafafc',
    'bg-surface': '#ffffff',
    'bg-surface-subtle': '#f4f4f7',
    'bg-surface-inset': '#ebebef'
}

light_texts = {
    'text-primary': '#1d1d1f',
    'text-secondary': '#525257',
    'text-tertiary': '#636366',       # adjusted from #6e6e73 to pass 4.5:1 on all surfaces
    'accent-primary': '#8b1e2d',
    'accent-hover': '#721623',
    'signal-verified': '#1b7340',
    'signal-placeholder': '#9a3412'   # adjusted from #b45309 to pass 4.5:1 on all surfaces
}

dark_surfaces = {
    'bg-base': '#000000',
    'bg-surface': '#141416',
    'bg-surface-subtle': '#1c1c1f',
    'bg-surface-inset': '#26262a'
}

dark_texts = {
    'text-primary': '#f5f5f7',
    'text-secondary': '#a1a1a6',
    'text-tertiary': '#98989d',       # adjusted from #86868b to pass 4.5:1 on all surfaces
    'accent-primary': '#f06277',      # adjusted from #e05a6d to pass 4.5:1 on all surfaces
    'accent-hover': '#f87185',
    'signal-verified': '#30d158',
    'signal-placeholder': '#ffd60a'
}

print("=== CHECKING ALL COMBINATIONS FOR >= 4.5:1 ===")
all_pass = True

print("\n--- LIGHT MODE ---")
for t_name, t_hex in light_texts.items():
    for s_name, s_hex in light_surfaces.items():
        ratio = get_contrast(t_hex, s_hex)
        passed = ratio >= 4.5
        if not passed: all_pass = False
        status = "PASS" if passed else "FAIL (<4.5:1)"
        print(f"{t_name} ({t_hex}) on {s_name} ({s_hex}): {ratio:.2f}:1 -> {status}")

print("\n--- DARK MODE ---")
for t_name, t_hex in dark_texts.items():
    for s_name, s_hex in dark_surfaces.items():
        ratio = get_contrast(t_hex, s_hex)
        passed = ratio >= 4.5
        if not passed: all_pass = False
        status = "PASS" if passed else "FAIL (<4.5:1)"
        print(f"{t_name} ({t_hex}) on {s_name} ({s_hex}): {ratio:.2f}:1 -> {status}")

print(f"\nALL PAIRS PASS WCAG AA (>= 4.5:1): {all_pass}")
