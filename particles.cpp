// NS Ray — site ambience engine (starfield + shooting star).
// Compiled to WebAssembly (assets/particles.wasm). No libc, no imports,
// deterministic (xorshift32) so every visit looks identical.
//
// Rebuild:
//   python -m ziglang c++ -target wasm32-freestanding -nostdlib \
//     -fno-exceptions -fno-rtti -O2 src/particles.cpp \
//     -Wl,--no-entry -Wl,--export=nsray_init -Wl,--export=nsray_step \
//     -Wl,--export=nsray_count -Wl,--export=nsray_px -Wl,--export=nsray_py \
//     -Wl,--export=nsray_ps -Wl,--export=nsray_pa \
//     -Wl,--export=nsray_shoot_active -Wl,--export=nsray_shoot_x \
//     -Wl,--export=nsray_shoot_y -Wl,--export=nsray_shoot_tail \
//     -o assets/particles.wasm

using u32 = unsigned int;
using i32 = int;

static const u32 STAR_COUNT = 96;
static const float TWO_PI = 6.28318530718f;
static const float PI = 3.14159265359f;

// --- xorshift32: tiny deterministic RNG, no globals from libc needed ---
static u32 rng_state = 0x9E3779B9u;
static u32 xorshift32() {
    u32 x = rng_state;
    x ^= x << 13;
    x ^= x >> 17;
    x ^= x << 5;
    rng_state = x;
    return x;
}
static float frand() { return (float)(xorshift32() & 0xFFFFFFu) / 16777216.0f; }

// --- sin approximation: argument reduction to [-pi/2, pi/2] + Taylor series ---
static float ns_sin(float x) {
    // wrap into [-pi, pi]
    while (x > PI) x -= TWO_PI;
    while (x < -PI) x += TWO_PI;
    // fold into [-pi/2, pi/2]
    if (x > PI / 2.0f) x = PI - x;
    else if (x < -PI / 2.0f) x = -PI - x;
    float x2 = x * x;
    // x - x3/6 + x5/120 - x7/5040 + x9/362880
    return x * (1.0f - x2 * (0.1666666667f - x2 * (0.00833333333f - x2 * (0.0001984127f - x2 * 2.7557319e-6f))));
}

// --- state ---
static float g_time = 0.0f;
static float g_base_x[STAR_COUNT];
static float g_y[STAR_COUNT];
static float g_size[STAR_COUNT];
static float g_phase[STAR_COUNT];
static float g_speed[STAR_COUNT];
static float g_drift[STAR_COUNT];

// shooting star: 9s cycle, 1.15s active
static float g_shoot_clock = 0.0f;
static u32 g_shoot_seed = 1;
static float g_shoot_sx = 0.0f, g_shoot_sy = 0.0f, g_shoot_ex = 0.0f, g_shoot_ey = 0.0f;
static const float SHOOT_CYCLE = 9.0f;
static const float SHOOT_ACTIVE = 1.15f;

extern "C" {

void nsray_init(u32 seed) {
    rng_state = seed ? seed : 0x9E3779B9u;
    g_time = 0.0f;
    g_shoot_clock = 0.0f;
    g_shoot_seed = 1;
    for (u32 i = 0; i < STAR_COUNT; i++) {
        g_base_x[i] = frand();
        g_y[i] = frand();
        g_size[i] = 0.7f + frand() * 1.7f;          // radius in CSS pixels
        g_phase[i] = frand() * TWO_PI;              // twinkle phase
        g_speed[i] = 0.6f + frand() * 1.4f;         // twinkle speed
        g_drift[i] = 0.008f + frand() * 0.012f;     // slow downward drift
    }
}

void nsray_step(float dt) {
    g_time += dt;
    g_shoot_clock += dt;
    if (g_shoot_clock >= SHOOT_CYCLE) {
        // reseed next shooting star trajectory deterministically
        g_shoot_clock = 0.0f;
        g_shoot_seed++;
        u32 s = g_shoot_seed * 2654435761u;
        float r1 = (float)(s & 0xFFFF) / 65535.0f;
        float r2 = (float)((s >> 16) & 0xFFFF) / 65535.0f;
        g_shoot_sx = 0.25f + r1 * 0.75f;
        g_shoot_sy = 0.02f + r2 * 0.18f;
        g_shoot_ex = g_shoot_sx - 0.42f;
        g_shoot_ey = g_shoot_sy + 0.30f;
    }
    for (u32 i = 0; i < STAR_COUNT; i++) {
        g_y[i] += dt * g_drift[i];
        if (g_y[i] > 1.02f) { g_y[i] -= 1.04f; g_base_x[i] = frand(); }
        g_phase[i] += dt * g_speed[i];
        if (g_phase[i] > TWO_PI) g_phase[i] -= TWO_PI;
    }
}

u32 nsray_count() { return STAR_COUNT; }
float nsray_px(u32 i) { return i < STAR_COUNT ? g_base_x[i] + 0.008f * ns_sin(g_time * 0.15f + (float)i * 1.7f) : 0.0f; }
float nsray_py(u32 i) { return i < STAR_COUNT ? g_y[i] : 0.0f; }
float nsray_ps(u32 i) { return i < STAR_COUNT ? g_size[i] : 0.0f; }
float nsray_pa(u32 i) { return i < STAR_COUNT ? 0.35f + 0.65f * (0.5f + 0.5f * ns_sin(g_phase[i])) : 0.0f; }

u32 nsray_shoot_active() { return g_shoot_clock < SHOOT_ACTIVE ? 1u : 0u; }
float nsray_shoot_x() {
    float t = g_shoot_clock / SHOOT_ACTIVE;
    return g_shoot_sx + (g_shoot_ex - g_shoot_sx) * t;
}
float nsray_shoot_y() {
    float t = g_shoot_clock / SHOOT_ACTIVE;
    return g_shoot_sy + (g_shoot_ey - g_shoot_sy) * t;
}
float nsray_shoot_tail() {
    float t = g_shoot_clock / SHOOT_ACTIVE;
    // fade in fast, fade out slow
    float a = t < 0.15f ? t / 0.15f : 1.0f - (t - 0.15f) / 0.85f;
    return a < 0.0f ? 0.0f : a;
}

} // extern "C"
