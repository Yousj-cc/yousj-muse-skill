// Yousj Muse Skill - C++ example: liquid glass parameters + easing
#include <algorithm>
#include <cmath>
#include <iostream>
#include <sstream>
#include <string>

struct LiquidGlass {
    float blur = 18.0f, saturation = 1.6f, displacement = 24.0f, radius = 28.0f;
    std::string css() const {
        std::ostringstream os;
        os << "backdrop-filter: blur(" << blur << "px) saturate(" << saturation
           << "); border-radius: " << radius << "px;";
        return os.str();
    }
};
float easeOutCubic(float t) { return 1.0f - std::pow(1.0f - t, 3); }
float clampf(float v, float lo, float hi) { return std::max(lo, std::min(hi, v)); }

int main() {
    LiquidGlass glass;
    std::cout << glass.css() << "\n";
    for (int i = 0; i <= 4; ++i) std::cout << easeOutCubic(i / 4.0f) << " ";
    std::cout << "\n";
}
