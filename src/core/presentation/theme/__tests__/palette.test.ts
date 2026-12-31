import {
  ACCENT_PRESETS,
  buildAppTheme,
  isValidAccentColor,
  ZINC,
} from "../palette";

describe("Zinc theme palette", () => {
  it("builds Zinc monochrome light theme by default", () => {
    const theme = buildAppTheme(false);
    expect(theme.isDark).toBe(false);
    expect(theme.accent).toBe("zinc");
    expect(theme.colors.background).toBe(ZINC[50]);
    expect(theme.colors.surface).toBe(ZINC.white);
    expect(theme.colors.primary).toBe(ZINC[900]);
    expect(theme.colors.onPrimary).toBe(ZINC[50]);
    expect(theme.navigationTheme.colors.background).toBe(ZINC[50]);
  });

  it("builds Zinc monochrome dark theme with high-contrast primary", () => {
    const theme = buildAppTheme(true, "zinc");
    expect(theme.isDark).toBe(true);
    expect(theme.colors.background).toBe(ZINC[950]);
    expect(theme.colors.surface).toBe(ZINC[900]);
    expect(theme.colors.primary).toBe(ZINC[50]);
    expect(theme.colors.onPrimary).toBe(ZINC[900]);
    expect(theme.colors.textPrimary).toBe(ZINC[50]);
  });

  it("supports all 6 shared accent presets while preserving Zinc surfaces", () => {
    expect(ACCENT_PRESETS.map((p) => p.id)).toEqual([
      "zinc",
      "blue",
      "green",
      "purple",
      "amber",
      "red",
    ]);

    const blueLight = buildAppTheme(false, "blue");
    expect(blueLight.colors.primary).toBe("#2563EB");
    expect(blueLight.colors.background).toBe(ZINC[50]);
    expect(blueLight.colors.border).toBe(ZINC[200]);

    expect(isValidAccentColor("zinc")).toBe(true);
    expect(isValidAccentColor("purple")).toBe(true);
    expect(isValidAccentColor("unknown")).toBe(false);
  });
});
