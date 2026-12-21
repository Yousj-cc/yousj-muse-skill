"""Yousj Muse Skill - Python example: liquid glass parameters + easing"""
from dataclasses import dataclass

@dataclass
class LiquidGlass:
    blur: float = 18.0
    saturation: float = 1.6
    displacement: float = 24.0
    radius: float = 28.0
    def css(self) -> str:
        return (f"backdrop-filter: blur({self.blur}px) saturate({self.saturation}); "
                f"border-radius: {self.radius}px;")

def ease_out_cubic(t: float) -> float:
    return 1 - (1 - t) ** 3

def clamp(v, lo, hi):
    return max(lo, min(hi, v))

if __name__ == "__main__":
    print(LiquidGlass().css())
    print([round(ease_out_cubic(i / 4), 3) for i in range(5)])
