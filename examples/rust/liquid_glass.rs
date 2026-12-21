// Yousj Muse Skill - Rust example: liquid glass parameters + easing
#[derive(Clone, Copy, Debug)]
pub struct LiquidGlass { pub blur: f32, pub saturation: f32, pub displacement: f32, pub radius: f32 }
impl Default for LiquidGlass {
    fn default() -> Self { Self { blur: 18.0, saturation: 1.6, displacement: 24.0, radius: 28.0 } }
}
impl LiquidGlass {
    pub fn css(&self) -> String {
        format!("backdrop-filter: blur({}px) saturate({}); border-radius: {}px;", self.blur, self.saturation, self.radius)
    }
}
pub fn ease_out_cubic(t: f32) -> f32 { 1.0 - (1.0 - t).powi(3) }
pub fn clamp(v: f32, lo: f32, hi: f32) -> f32 { v.max(lo).min(hi) }
fn main() {
    let glass = LiquidGlass::default();
    println!("{}", glass.css());
    for i in 0..=4 { println!("{:.3}", ease_out_cubic(i as f32 / 4.0)); }
}
