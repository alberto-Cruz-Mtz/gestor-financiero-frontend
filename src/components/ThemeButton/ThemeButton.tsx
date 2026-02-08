import { Button } from "@heroui/button";
import Icon from "../Icon";
import { useTheme } from "./ThemeContext";

export default function ThemeButton() {
  const { toggleTheme, theme } = useTheme();
  const icon = theme === "light" ? "icon-moon-filled" : "icon-sun-filled";

  return (
    <Button color="warning" variant="shadow" onPress={toggleTheme} isIconOnly>
      <Icon id={icon} size="sm" />
    </Button>
  );
}
