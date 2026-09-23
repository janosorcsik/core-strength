// Exercise catalog for Core Strength — a beginner core-training library.
// All content is real instructional guidance. Every exercise is limited to the
// user's equipment: bodyweight, 2×10 kg dumbbells, and the Discovery 100 3-in-1
// massage set (foam roller, massage ball, roller stick). No other tools required.
//
// `video` is a real YouTube video ID for an embedded demonstration.
//
// Per-exercise fields:
//   guidance    – sets/reps/duration for one session
//   frequency   – how often per week to do it
//   breathing   – breathing cue
//   feelsLike   – where you SHOULD feel it, and what it should NOT feel like
//   progression – how to make it harder once it's easy
//   regression  – how to make it easier if it's too hard
//   safety      – contraindication / warning note

/** @typedef {"core" | "dumbbell" | "posture" | "lowerback" | "mobility" | "recovery"} Category */
/** @typedef {"bodyweight" | "dumbbells" | "roller" | "ball" | "stick"} Equipment */

/**
 * @typedef {object} Exercise
 * @property {string} id
 * @property {string} name
 * @property {Category} category
 * @property {Equipment[]} equipment
 * @property {string[]} target
 * @property {string} video
 * @property {string} summary
 * @property {string[]} steps
 * @property {string} guidance
 * @property {string} frequency
 * @property {string} breathing
 * @property {string} feelsLike
 * @property {string} progression
 * @property {string} regression
 * @property {string} safety
 * @property {string[]} tips
 */

/** @type {Record<Category, { label: string, blurb: string }>} */
export const CATEGORY_META = {
  core: {
    label: "Core",
    blurb: "Bodyweight foundations for a stable, strong midsection.",
  },
  dumbbell: {
    label: "Dumbbell",
    blurb: "Added load with your 2×10 kg dumbbells.",
  },
  posture: { label: "Posture", blurb: "Undo the effects of sitting all day." },
  lowerback: {
    label: "Lower Back",
    blurb: "Gentle, proven moves to ease and protect an aching lower back.",
  },
  mobility: {
    label: "Mobility",
    blurb: "Hips, hamstrings, calves and ankles — support for runs and walks.",
  },
  recovery: {
    label: "Recovery",
    blurb: "Release tight muscles with the massage set.",
  },
};

/** @type {Record<Equipment, string>} */
export const EQUIPMENT_LABEL = {
  bodyweight: "Bodyweight",
  dumbbells: "Dumbbells",
  roller: "Foam roller",
  ball: "Massage ball",
  stick: "Roller stick",
};

// Short definitions for the anatomy jargon used in `target` tags.
// Shown as a tooltip; plain-English terms (Shoulders, Core, …) are omitted.
export const MUSCLE_GLOSSARY = {
  "Transverse abdominis":
    "The deepest ab layer — a natural corset that stabilizes the spine.",
  "Rectus abdominis":
    "The ‘six-pack’ muscle running down the front of the abdomen.",
  Obliques: "Side abs that rotate the torso and resist side-bending.",
  "Quadratus lumborum":
    "A deep low-back muscle connecting ribs to pelvis; a common back-pain culprit.",
  "Erector spinae": "Long muscles along the spine that hold you upright.",
  "Hip flexors": "Front-of-hip muscles that shorten and tighten from sitting.",
  Piriformis:
    "A small, deep glute muscle; when tight it can irritate the sciatic nerve.",
  TFL: "Tensor fasciae latae — a small front-outer hip muscle that overworks in sitters and runners.",
  Lats: "Large back muscles from armpit to lower spine; tight lats restrict overhead reach.",
  Rhomboids:
    "Muscles between the shoulder blades; they pull the blades together for good posture.",
  "Mid-trapezius":
    "Middle part of the trapezius; holds the shoulder blades back and down.",
  "Rotator cuff": "Four small muscles that stabilize the shoulder joint.",
  "Deep neck flexors":
    "Small muscles at the front of the neck that counteract forward-head posture.",
  Suboccipitals:
    "Small muscles at the base of the skull that tighten when the head juts forward.",
  "Thoracic spine":
    "The mid-back — twelve vertebrae that stiffen with desk work.",
  "Lumbar spine":
    "The lower back — five vertebrae that take the brunt of long sitting.",
  "Front delts":
    "Front of the shoulder; often tight in desk workers and pulls the shoulders forward.",
  "Rear delts":
    "Back of the shoulder; usually weak compared to the front in desk workers.",
  Pecs: "Chest muscles; when tight they pull the shoulders forward.",
  Hamstrings:
    "Back-of-thigh muscles; sitting keeps them short, and tight ones tug on the lower back.",
  Glutes: "The hip’s engine — glutes ‘switch off’ with prolonged sitting.",
  Adductors: "Inner-thigh muscles that steady the legs.",
  "Hip rotators": "Deep hip muscles that turn the thigh in and out.",
  "Ankle stabilizers":
    "Small foot and ankle muscles that keep you balanced on uneven ground.",
  Achilles: "The tendon connecting the calf to the heel.",
  Quads: "Front-of-thigh muscles.",
  Calves: "Back of the lower leg — propels every running and walking stride.",
};

/** @type {Exercise[]} */
export const EXERCISES = [
  // ── Core (bodyweight) ────────────────────────────────────────────────
  {
    id: "plank",
    name: "Forearm Plank",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Transverse abdominis", "Rectus abdominis", "Shoulders", "Glutes"],
    video: "mH5Sfb_KTGg",
    summary:
      "The core’s most fundamental brace — teaches your whole midsection to work as one.",
    steps: [
      "Lie face down, then prop yourself onto your forearms with elbows directly under your shoulders.",
      "Tuck your toes and lift your hips so your body forms one straight line from head to heels.",
      "Squeeze your glutes and pull your belly button gently toward your spine.",
      "Hold the position, keeping your neck long and gaze at the floor.",
    ],
    guidance: "3 sets of 20–40 second holds. Rest 45 seconds between sets.",
    frequency: "3–4× per week; fits any core day.",
    breathing: "Breathe slowly and steadily — never hold your breath.",
    feelsLike:
      "A deep, even burn across your abs. It should never ache in your lower back — if it does, reset your hips or shorten the hold.",
    progression:
      "Work holds up to 60 seconds, then try lifting one foot for a few seconds at a time.",
    regression:
      "Drop to your knees, or plank with your hands on a raised surface like a couch armrest.",
    safety:
      "Skip during an acute back-pain flare-up; the Dead Bug is a gentler place to start.",
    tips: [
      "Don’t let your hips sag or pike up — keep a flat line.",
      "Keep shoulders down away from your ears.",
      "Quality over time: stop when your form breaks.",
    ],
  },
  {
    id: "side-plank",
    name: "Side Plank",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Obliques", "Quadratus lumborum", "Shoulders"],
    video: "XeN4pEZZJNI",
    summary:
      "Builds the side-core that protects your lower back and keeps your torso upright.",
    steps: [
      "Lie on one side with your elbow under your shoulder and legs stacked.",
      "Lift your hips until your body is a straight diagonal line.",
      "Reach your top arm to the ceiling or rest it on your hip.",
      "Hold, then switch sides.",
    ],
    guidance: "3 sets of 15–30 seconds per side.",
    frequency:
      "3× per week — it’s part of the McGill Big-3, the classic back-friendly core trio.",
    breathing: "Steady breathing; brace your obliques on each exhale.",
    feelsLike:
      "Strong work along the side of your waist between ribs and hip. Nothing sharp in the shoulder or lower back.",
    progression:
      "Straighten the legs and extend the holds, then add a top-leg raise.",
    regression:
      "Bend your knees and lift from the bottom knee instead of the feet.",
    safety:
      "If your shoulder complains, push the floor away harder or switch to the knee version.",
    tips: [
      "Stack your hips — don’t rotate forward or back.",
      "Push the floor away to keep your shoulder strong.",
      "Drop to your bottom knee to make it easier.",
    ],
  },
  {
    id: "dead-bug",
    name: "Dead Bug",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Transverse abdominis", "Rectus abdominis", "Hip flexors"],
    video: "bxn9FBrt4-A",
    summary:
      "A back-friendly way to train the deep core without straining your spine.",
    steps: [
      "Lie on your back with arms pointing at the ceiling and knees bent over your hips.",
      "Press your lower back flat into the floor.",
      "Slowly lower your right arm overhead and extend your left leg until both hover above the floor.",
      "Return to start and repeat on the opposite side.",
    ],
    guidance: "3 sets of 8–10 reps per side, moving slowly.",
    frequency:
      "Daily if you like — it’s low-stress and ideal for desk workers.",
    breathing: "Exhale as you extend, inhale as you return.",
    feelsLike:
      "Deep tension low in your abs as the limbs extend, while your lower back stays quiet and glued to the floor.",
    progression:
      "Extend the opposite arm and leg together, and slow the lowering phase to a 3-count.",
    regression:
      "Move only the legs (heel taps) and keep both arms resting on the floor.",
    safety:
      "One of the safest core moves for a sore back — the go-to while recovering from a flare-up.",
    tips: [
      "Keep your lower back glued to the floor the whole time.",
      "Move slowly — control beats speed.",
      "Only reach as far as you can without arching.",
    ],
  },
  {
    id: "bird-dog",
    name: "Bird Dog",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Glutes", "Transverse abdominis"],
    video: "ZdAHe9_HeEw",
    summary:
      "Trains core stability and balance — great for a healthy, resilient back.",
    steps: [
      "Start on all fours with hands under shoulders and knees under hips.",
      "Brace your core to keep your spine neutral.",
      "Extend your right arm forward and left leg back until both are level with your torso.",
      "Pause, return, and switch sides.",
    ],
    guidance: "3 sets of 8–10 reps per side.",
    frequency: "3–4× per week — another member of the McGill Big-3.",
    breathing: "Exhale as you extend, inhale as you return.",
    feelsLike:
      "Glute and mid-back work while your torso fights to stay level. No pinching in the lower back.",
    progression:
      "Pause 5 seconds per rep, or draw small squares with the extended hand and foot.",
    regression: "Extend only the leg, keeping both hands on the floor.",
    safety:
      "Reach low and long — lifting the leg too high arches the lower back.",
    tips: [
      "Keep your hips square to the floor — don’t tip.",
      "Reach long rather than high.",
      "Imagine balancing a cup of water on your lower back.",
    ],
  },
  {
    id: "glute-bridge",
    name: "Glute Bridge",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Glutes", "Hamstrings", "Core"],
    video: "wPM8icPu6H8",
    summary:
      "Wakes up the glutes that switch off from sitting and supports your lower back.",
    steps: [
      "Lie on your back with knees bent and feet flat, hip-width apart.",
      "Press through your heels and squeeze your glutes to lift your hips.",
      "Form a straight line from knees to shoulders at the top.",
      "Lower with control and repeat.",
    ],
    guidance: "3 sets of 12–15 reps.",
    frequency: "3–4× per week; daily is fine for desk-bound hips.",
    breathing: "Exhale as you lift, inhale as you lower.",
    feelsLike:
      "A squeeze in your glutes and work in your hamstrings. Cramping hamstrings or a pinching low back mean you’re driving from the wrong place.",
    progression: "Single-leg bridges, or rest one dumbbell across your hips.",
    regression: "Use a smaller range of motion and shorter top holds.",
    safety:
      "Stop at a straight knee-to-shoulder line — hyper-extending past it irritates the lumbar spine.",
    tips: [
      "Drive with your glutes, not your lower back.",
      "Don’t over-arch at the top — keep ribs down.",
      "Pause and squeeze for a second at the top.",
    ],
  },

  // ── Dumbbell (2×10 kg) ───────────────────────────────────────────────
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Quads", "Glutes", "Core", "Upper back"],
    video: "-utXQMqTuVA",
    summary:
      "A full-body strength builder that reinforces upright posture under load.",
    steps: [
      "Hold one dumbbell vertically against your chest with both hands.",
      "Stand with feet slightly wider than hips, toes turned out a little.",
      "Brace your core and sit your hips down between your heels, keeping your chest tall.",
      "Descend until thighs are near parallel, then drive up through your heels.",
    ],
    guidance: "3 sets of 8–12 reps.",
    frequency: "2–3× per week with a rest day in between.",
    breathing: "Inhale on the way down, exhale as you stand up.",
    feelsLike:
      "Effort in your thighs and glutes with weight spread evenly across your feet. Knees may work hard, but they shouldn’t hurt.",
    progression:
      "Slow 3-second descents, extra reps, or a 2-second pause at the bottom.",
    regression: "Squat to a chair or box, or skip the weight entirely.",
    safety:
      "Keep your back flat — if your lower back rounds at the bottom, reduce the depth.",
    tips: [
      "Keep your heels planted and knees tracking over your toes.",
      "Keep the dumbbell close to your chest to stay upright.",
      "Go only as deep as you can with a flat back.",
    ],
  },
  {
    id: "weighted-dead-bug",
    name: "Weighted Dead Bug",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Transverse abdominis", "Rectus abdominis", "Shoulders"],
    video: "WwMiYpyN-PA",
    summary:
      "Adds resistance to the dead bug to challenge anti-extension core strength.",
    steps: [
      "Lie on your back holding a dumbbell in each hand, arms pointing at the ceiling.",
      "Bend your knees over your hips and press your lower back flat.",
      "Keeping arms fixed, slowly extend one leg out until it hovers.",
      "Return and alternate legs, keeping the weights steady above your chest.",
    ],
    guidance: "3 sets of 8 reps per side.",
    frequency:
      "2–3× per week, in place of (not on top of) the bodyweight version.",
    breathing: "Exhale as you extend the leg, inhale to return.",
    feelsLike:
      "A stronger version of the dead-bug tension — abs working hard to keep the back flat under load.",
    progression:
      "Slow the leg lowers further, or extend the arms back overhead and hold them there.",
    regression: "Use one dumbbell, or none.",
    safety:
      "The moment your lower back peels off the floor, the load is too heavy for today.",
    tips: [
      "Start with just body weight if the load pulls your back off the floor.",
      "Keep the dumbbells stacked over your shoulders.",
      "Move slowly and stay in control.",
    ],
  },
  {
    id: "suitcase-carry",
    name: "Suitcase Carry",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Obliques", "Grip", "Shoulders", "Glutes"],
    video: "WhxtwWqb2BQ",
    summary:
      "Carrying weight on one side forces your core to resist leaning — real-world strength.",
    steps: [
      "Hold one dumbbell at your side like a suitcase, the other hand free.",
      "Stand tall with shoulders level and core braced.",
      "Walk slowly with controlled steps, keeping your torso vertical — no side-bending in either direction.",
      "Turn around and repeat, then switch the weight to the other hand.",
    ],
    guidance:
      "3 rounds of 20–30 steps per side (or 30-second holds if space is tight).",
    frequency:
      "2–3× per week — it’s the same anti-lean skill you use when the dog pulls the leash.",
    breathing: "Breathe steadily while keeping your core tight.",
    feelsLike:
      "The side opposite the weight working hard to keep you perfectly vertical.",
    progression:
      "Walk farther and slower, or carry both dumbbells in the same hand.",
    regression: "Use a lighter object, or hold statically without walking.",
    safety:
      "Shoulders stay level and torso tall — stop the set if your lower back starts to tighten up.",
    tips: [
      "Keep both shoulders level — don’t hike or drop the loaded side.",
      "Stand tall — the weight will try to pull you sideways; don’t let it.",
      "Squeeze the handle to engage your whole side.",
    ],
  },
  {
    id: "seated-twist",
    name: "Seated Weighted Twist",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Obliques", "Rectus abdominis"],
    video: "qYym5L-B9hs",
    summary:
      "Trains rotational core strength with a controlled, added-load twist.",
    steps: [
      "Sit on the floor with knees bent and heels lightly touching the ground.",
      "Hold one dumbbell with both hands close to your chest.",
      "Lean back slightly to about 45° and brace your core.",
      "Rotate your torso to touch the weight toward one side, then the other.",
    ],
    guidance: "3 sets of 10–12 total twists (5–6 per side).",
    frequency: "2× per week is plenty.",
    breathing: "Exhale on each rotation, inhale back to center.",
    feelsLike:
      "Obliques working as you rotate. The twist comes from your ribcage, not from yanking with your arms.",
    progression: "Hover your heels off the floor, or slow every rep down.",
    regression: "Drop the weight and keep your heels firmly planted.",
    safety:
      "Skip this one if twisting provokes your back pain — loaded rotation isn’t for an irritated spine.",
    tips: [
      "Turn from your ribs, not just your arms.",
      "Keep your chest lifted — don’t round your back.",
      "Slow the movement to feel your obliques work.",
    ],
  },
  {
    id: "bent-row",
    name: "Bent-Over Row",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Upper back", "Lats", "Rear delts", "Core"],
    video: "VsRqipqJ6ng",
    summary:
      "Strengthens the upper-back muscles that pull your shoulders back and fix slouching.",
    steps: [
      "Hold a dumbbell in each hand and hinge forward at the hips with a flat back.",
      "Let the weights hang below your shoulders, knees softly bent.",
      "Pull both dumbbells toward your ribs, squeezing your shoulder blades together.",
      "Lower with control and repeat.",
    ],
    guidance: "3 sets of 10–12 reps.",
    frequency: "2–3× per week — a key antidote to desk shoulders.",
    breathing: "Exhale as you row up, inhale as you lower.",
    feelsLike:
      "Shoulder blades squeezing together, with the effort between and below them — not in your lower back.",
    progression:
      "Pause 2 seconds at the top of each rep, or row one arm at a time.",
    regression:
      "Row one side at a time with your free hand braced on a chair or bed for support.",
    safety:
      "A flat back is non-negotiable — if tight hamstrings limit the hinge, bend your knees more.",
    tips: [
      "Keep a flat back and braced core throughout — don’t round.",
      "Lead with your elbows, not your hands.",
      "Avoid shrugging; keep your neck relaxed.",
    ],
  },

  // ── Posture (anti-sitting) ───────────────────────────────────────────
  {
    id: "wall-angels",
    name: "Wall Angels",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Mid-trapezius", "Rhomboids", "Rotator cuff"],
    video: "1UU4VvklQ44",
    summary:
      "Opens tight chests and shoulders from hunching over a desk all day.",
    steps: [
      "Stand with your back, head, and hips against a wall, feet a few inches out.",
      "Raise your arms into a goalpost shape with the backs of your hands on the wall.",
      "Slowly slide your arms up overhead, keeping contact with the wall.",
      "Lower back to the start with control.",
    ],
    guidance: "2–3 sets of 8–10 slow reps.",
    frequency: "Daily — ideal between meetings.",
    breathing: "Exhale as you slide up, inhale as you lower.",
    feelsLike:
      "Work between your shoulder blades and a stretch across your chest. The shoulders should never pinch.",
    progression:
      "Press the backs of your hands lightly into the wall as you slide, or hold the top for 5 seconds.",
    regression: "Do them lying on the floor, or shorten the range.",
    safety:
      "Keep it pain-free — don’t force your hands to stay on the wall if your shoulders are too tight yet.",
    tips: [
      "Keep your lower back gently flat — don’t let ribs flare.",
      "Only go as high as you can keep your hands on the wall.",
      "Move slowly and smoothly.",
    ],
  },
  {
    id: "chin-tucks",
    name: "Chin Tucks",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Deep neck flexors", "Suboccipitals"],
    video: "ekJzJTnd43s",
    summary: "Counters the forward-head posture caused by looking at screens.",
    steps: [
      "Sit or stand tall with your shoulders relaxed.",
      "Without tilting your head, gently draw your chin straight back, making a ‘double chin’.",
      "Feel a lengthening at the back of your neck.",
      "Hold briefly, then release forward.",
    ],
    guidance: "2–3 sets of 10 reps, holding 3–5 seconds each.",
    frequency: "Daily — a few times during the workday is even better.",
    breathing: "Exhale gently as you tuck.",
    feelsLike:
      "Gentle effort deep at the front of your neck and a lengthening at the base of your skull.",
    progression:
      "Add light two-finger resistance on the chin, or do them lying on your back against gravity.",
    regression: "Use a smaller range, lying down with your head supported.",
    safety:
      "Never push into pain; stop if you feel dizziness or symptoms radiating into the arm.",
    tips: [
      "Keep your eyes level — don’t nod down.",
      "The movement is small and subtle.",
      "Great to do hourly at your desk.",
    ],
  },
  {
    id: "cat-cow",
    name: "Cat-Cow",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Rectus abdominis", "Lumbar spine"],
    video: "xyNwxiuERXc",
    summary:
      "Mobilizes a stiff spine and relieves the tension of prolonged sitting.",
    steps: [
      "Start on all fours with hands under shoulders and knees under hips.",
      "Cow: drop your belly, lift your chest and tailbone, and gaze slightly up.",
      "Cat: round your spine toward the ceiling and tuck your chin and tailbone.",
      "Flow smoothly between the two.",
    ],
    guidance: "2 sets of 8–10 slow cycles.",
    frequency: "Daily — a great morning reset or pre-workout warm-up.",
    breathing: "Inhale into Cow, exhale into Cat.",
    feelsLike:
      "A wave of gentle motion along the whole spine — no single sharp spot anywhere.",
    progression: "Slow it down further and pause for a breath at each end.",
    regression:
      "Do it seated on a chair, rounding and arching the mid-back only.",
    safety:
      "During a back-pain flare-up keep the arcs small and strictly pain-free — small ranges still help.",
    tips: [
      "Move one vertebra at a time.",
      "Let your breath set the pace.",
      "Keep your arms straight but not locked.",
    ],
  },
  {
    id: "thoracic-ext",
    name: "Thoracic Extension",
    category: "posture",
    equipment: ["roller"],
    target: ["Thoracic spine", "Pecs"],
    video: "dBdlv1sv144",
    summary:
      "Uses the foam roller to restore the upper-back extension lost to slouching.",
    steps: [
      "Place the foam roller across your upper back, under your shoulder blades.",
      "Support your head with your hands and bend your knees, feet flat.",
      "Gently arch back over the roller, opening your chest.",
      "Return to neutral; move the roller to a slightly different spot and repeat.",
    ],
    guidance: "1–2 sets of 8–10 gentle extensions.",
    frequency: "Daily, or at least after every long desk session.",
    breathing: "Inhale as you extend back, exhale as you return.",
    feelsLike:
      "A satisfying opening across the mid-back and chest — nothing in the lower back or neck.",
    progression: "Reach your arms overhead as you extend to add a lat stretch.",
    regression: "Use smaller arcs, or drape a folded towel over the roller.",
    safety:
      "Keep the roller at or above the bottom of the ribcage — never bridge over the lumbar spine.",
    tips: [
      "Support your head so your neck stays relaxed.",
      "Keep the movement in your upper back, not your lower back.",
      "Never force it — small ranges are effective.",
    ],
  },
  {
    id: "hip-flexor",
    name: "Standing Hip-Flexor Stretch",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Hip flexors", "Quads"],
    video: "OCPxQpO-4DE",
    summary:
      "Lengthens the hip flexors that shorten and tighten from hours of sitting.",
    steps: [
      "Step into a staggered stance, one foot well forward.",
      "Tuck your tailbone under and squeeze the glute of the back leg.",
      "Shift your weight gently forward until you feel a stretch at the front of the back hip.",
      "Hold, then switch legs.",
    ],
    guidance: "2 rounds of 20–30 second holds per side.",
    frequency: "Daily — the single best antidote to a chair-bound day.",
    breathing: "Breathe slowly and relax deeper on each exhale.",
    feelsLike:
      "A clear stretch down the front of the back hip and thigh — not an ache in the lower back.",
    progression:
      "Drop the back knee to the floor (half-kneeling) and raise the same-side arm overhead.",
    regression: "Shift forward less, and keep a hand on a wall.",
    safety:
      "Keep the tailbone tucked — arching the lower back fakes the stretch and can irritate it.",
    tips: [
      "Keep your torso upright — don’t lean forward.",
      "The glute squeeze is what deepens the stretch.",
      "Hold a wall for balance if needed.",
    ],
  },
  {
    id: "chest-stretch",
    name: "Doorway Chest Stretch",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Pecs", "Front delts"],
    video: "bZ-eaBPOGiM",
    summary: "Opens the tight chest muscles that pull your shoulders forward.",
    steps: [
      "Stand in a doorway and place your forearm on the frame, elbow at shoulder height.",
      "Step forward gently with the same-side foot.",
      "Rotate your chest away from that arm until you feel a stretch across the chest.",
      "Hold, then switch sides.",
    ],
    guidance: "2 rounds of 20–30 second holds per side.",
    frequency: "Daily, especially after long laptop sessions.",
    breathing: "Breathe slowly, softening into the stretch on each exhale.",
    feelsLike:
      "A broad stretch across the chest and front of the shoulder — never tingling down the arm.",
    progression:
      "Vary the elbow height (low, mid, high) to reach every part of the chest.",
    regression: "Step through less far, or stretch one arm at a time gently.",
    safety:
      "Tingling or numbness in the hand means a nerve is being compressed — ease off immediately.",
    tips: [
      "Keep your shoulder down, not shrugged.",
      "Adjust the elbow height to target different parts of the chest.",
      "Ease off if you feel any pinching in the shoulder.",
    ],
  },

  // ── Lower Back (pain relief & protection) ───────────────────────────
  {
    id: "mcgill-curl-up",
    name: "McGill Curl-Up",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Rectus abdominis", "Transverse abdominis"],
    video: "I_drRVYlHbc",
    summary:
      "The spine-safe crunch replacement from back researcher Stuart McGill — ab strength with zero lumbar bending.",
    steps: [
      "Lie on your back with one knee bent and the other leg straight, hands palm-down under the arch of your lower back.",
      "Keep the natural curve in your lower back — your hands preserve and monitor the gap.",
      "Lift your head and shoulders just a few centimeters as one rigid unit, without bending the neck or lower back.",
      "Hold about 10 seconds, lower slowly, and swap the bent leg halfway through the set.",
    ],
    guidance: "3 sets of 4–5 holds of ~10 seconds.",
    frequency: "Daily is fine — it was designed for backs that hurt.",
    breathing:
      "Keep breathing throughout the hold — don’t brace by trapping air.",
    feelsLike:
      "Isometric ab tension with a completely quiet, unmoving lower back.",
    progression: "Hover your elbows off the floor, then lengthen the holds.",
    regression: "Shorter holds with the head barely leaving the floor.",
    safety:
      "Part of the McGill Big-3 for painful backs. Stop only if it reproduces your symptoms.",
    tips: [
      "Think ‘lift the head an inch’, not ‘sit up’.",
      "Your hands under the arch tell you if the lower back stays still.",
      "No chin-poking — keep the neck as rigid as the torso.",
    ],
  },
  {
    id: "press-up",
    name: "Cobra Press-Up",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Hip flexors"],
    video: "tIZppe-RB0g",
    summary:
      "A gentle McKenzie-style press-up that restores the backward bend a sitting spine loses — a staple of back-pain rehab.",
    steps: [
      "Lie face down with your hands under your shoulders, legs relaxed.",
      "Press your chest up with your arms while your hips stay heavy on the floor.",
      "Let your lower back relax into the arch — no muscle effort below the waist.",
      "Lower slowly and repeat in a smooth rhythm.",
    ],
    guidance: "2–3 sets of 8–10 slow press-ups.",
    frequency:
      "Daily — even several short sessions a day during a flare-up, if it eases symptoms.",
    breathing: "Exhale as you press up, inhale as you lower.",
    feelsLike:
      "Pressure or stretch in the lower back that eases — or moves toward the spine — with each rep. Pain moving further down the leg is your stop signal.",
    progression: "Straighter arms and a relaxed 2–3 second hold at the top.",
    regression: "Prop up on forearms only (sphinx position) instead of hands.",
    safety:
      "If it pushes pain further down your leg instead of toward your back, stop and get assessed by a professional.",
    tips: [
      "Hips stay glued to the floor — the arms do all the lifting.",
      "Keep glutes and legs completely relaxed.",
      "Range grows over days and weeks — don’t force it on day one.",
    ],
  },
  {
    id: "childs-pose",
    name: "Child’s Pose",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Lats", "Hip flexors"],
    video: "kH12QrSGedM",
    summary:
      "A resting stretch that decompresses the lower back and calms everything down.",
    steps: [
      "Kneel with your big toes together and knees about mat-width apart.",
      "Sit your hips back toward your heels.",
      "Walk your hands forward and rest your forehead on the floor.",
      "Relax your whole back and breathe into it.",
    ],
    guidance: "2–3 holds of 30–60 seconds.",
    frequency:
      "Daily — perfect between exercises or as an end-of-day wind-down.",
    breathing: "Slow, deep belly breaths — feel the lower back expand.",
    feelsLike:
      "A gentle, relieving stretch across the lower back and hips. It should feel like rest, not work.",
    progression: "Reach farther, hold longer, and slow the breathing further.",
    regression:
      "Place a cushion between heels and hips, or under your chest, if knees or hips complain.",
    safety:
      "This is a flexion (rounding) stretch — if bending forward is what triggers your pain, favor the Cobra Press-Up instead.",
    tips: [
      "Sink the hips toward the heels — that’s where the low-back stretch comes from.",
      "Walk both hands to one side to stretch each lat.",
      "Let your arms be heavy; there’s nothing to hold up.",
    ],
  },
  {
    id: "knee-to-chest",
    name: "Knee-to-Chest Stretch",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Glutes"],
    video: "1UVIT5G1R2k",
    summary:
      "Eases low-back stiffness by gently opening the back one side at a time.",
    steps: [
      "Lie on your back with both knees bent and feet flat.",
      "Draw one knee toward your chest with both hands.",
      "Keep the other foot on the floor and your back relaxed.",
      "Hold, release slowly, and switch legs.",
    ],
    guidance: "2–3 holds of 20–30 seconds per side.",
    frequency: "Daily — it even works in bed before getting up.",
    breathing: "Exhale to draw the knee gently closer.",
    feelsLike:
      "A mild stretch in the lower back and the glute of the lifted leg.",
    progression: "Hug both knees at once when single-leg feels easy.",
    regression: "A smaller pull and shorter holds.",
    safety:
      "Flexion-biased like Child’s Pose — skip it if forward bending worsens your symptoms.",
    tips: [
      "Grip behind the thigh if the kneecap complains.",
      "Pull to a comfortable stretch, never to pain.",
      "Keep the resting leg heavy and relaxed.",
    ],
  },
  {
    id: "lumbar-rotation",
    name: "Supine Lumbar Rotation",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Obliques", "Lumbar spine"],
    video: "VK75m-l3RSY",
    summary:
      "Gentle rotation that unlocks a stiff lower back after long sitting.",
    steps: [
      "Lie on your back with knees bent, feet flat, arms out in a T.",
      "Let both knees fall slowly to one side while your shoulders stay on the floor.",
      "Rest at the bottom for a breath or two.",
      "Bring the knees back up and repeat to the other side.",
    ],
    guidance: "8–10 slow reps per side, or 20-second holds at the bottom.",
    frequency: "Daily — lovely as an evening wind-down on the floor.",
    breathing: "Exhale as the knees lower toward the floor.",
    feelsLike:
      "A soft stretch across the lower back and outer hip as the knees drop.",
    progression:
      "Longer end-range holds, or knees drawn higher toward the chest before dropping.",
    regression: "Shorten the range by placing a pillow where the knees land.",
    safety:
      "Slow and passive only — skip it if rotation reproduces sharp or radiating pain.",
    tips: [
      "Let gravity do the work — no pushing.",
      "Keep both shoulder blades on the floor.",
      "Turn your head opposite the knees for a bonus stretch.",
    ],
  },

  // ── Mobility (running & walking support) ────────────────────────────
  {
    id: "calf-stretch",
    name: "Standing Calf Stretch",
    category: "mobility",
    equipment: ["bodyweight"],
    target: ["Calves", "Achilles"],
    video: "mafo7o7OnFo",
    summary:
      "Keeps calves and Achilles happy — essential upkeep for runs and daily dog walks.",
    steps: [
      "Face a wall with both hands on it and step one foot well back.",
      "Keep the back knee straight and the heel pressed into the floor.",
      "Lean toward the wall until the calf stretches, and hold.",
      "Repeat with the back knee slightly bent to reach the lower calf, then switch legs.",
    ],
    guidance: "2 rounds of 20–30 seconds per leg, straight-knee and bent-knee.",
    frequency: "Daily, and always after runs.",
    breathing: "Relax and breathe slowly, deepening on exhales.",
    feelsLike:
      "A clear stretch in the calf belly with the knee straight, and lower near the Achilles with it bent.",
    progression: "Drop the heel off the edge of a step for more range.",
    regression: "Stand closer to the wall and lean less.",
    safety: "Ease in gently after runs — never bounce a cold calf.",
    tips: [
      "The back heel stays glued to the floor.",
      "Toes point straight at the wall, not out.",
      "The bent-knee version targets the deeper soleus — don’t skip it.",
    ],
  },
  {
    id: "hamstring-stretch",
    name: "Standing Hamstring Stretch",
    category: "mobility",
    equipment: ["bodyweight"],
    target: ["Hamstrings"],
    video: "LVY692zJK0A",
    summary:
      "Loosens the hamstrings that tighten from sitting and quietly tug on your lower back.",
    steps: [
      "Place one heel on a low step or curb, leg almost straight.",
      "Stand tall on the other leg with a soft knee.",
      "Hinge forward from the hips with a flat back until the stretch appears.",
      "Hold, then switch legs.",
    ],
    guidance: "2 rounds of 20–30 seconds per leg.",
    frequency:
      "Daily, or at least 4–5× per week — tight hamstrings and back pain are close friends.",
    breathing: "Slow breathing; sink slightly deeper on each exhale.",
    feelsLike:
      "Down the back of the raised thigh — not behind the knee, and never a nervy tingle.",
    progression:
      "Use a higher surface, or add a gentle flat-back reach toward the foot.",
    regression: "Use a lower surface and keep your hands on your hips.",
    safety:
      "Sharp pain or tingling down the leg means nerve, not muscle — stop.",
    tips: [
      "Hinge from the hips — don’t round your spine toward the foot.",
      "Keep the raised knee just short of locked.",
      "Flexing the raised ankle intensifies the stretch.",
    ],
  },
  {
    id: "ninety-ninety",
    name: "90/90 Hip Switch",
    category: "mobility",
    equipment: ["bodyweight"],
    target: ["Hip rotators", "Glutes", "Adductors"],
    video: "m51AZSXMvEA",
    summary:
      "Restores the internal and external hip rotation that office chairs slowly delete.",
    steps: [
      "Sit with your front leg bent 90° in front of you and your back leg bent 90° to the side.",
      "Sit tall with your chest up; hands on the floor behind you for support at first.",
      "Lift both knees through the middle and rotate them to the other side.",
      "Settle into the new 90/90 position, then keep alternating slowly.",
    ],
    guidance: "2 sets of 8–10 slow switches.",
    frequency: "4–5× per week; a great warm-up before runs or leg work.",
    breathing: "Exhale during each switch.",
    feelsLike:
      "Deep rotation work and stretch around the hips — outer glute on the front leg, groin on the back leg.",
    progression:
      "Take the hands off the floor and reach forward over the front shin.",
    regression: "Keep leaning back on your hands the entire time.",
    safety:
      "Keep the range comfortable for your knees — smaller, slower arcs are just as useful.",
    tips: [
      "Lead the switch with your knees, not your shoulders.",
      "Stay tall — a slumped chest hides the hip work.",
      "It’s a rotation, not a swing: slow is the point.",
    ],
  },
  {
    id: "ankle-mobility",
    name: "Ankle Dorsiflexion Drill",
    category: "mobility",
    equipment: ["bodyweight"],
    target: ["Ankle stabilizers", "Calves", "Achilles"],
    video: "lwa-rA_xUkc",
    summary:
      "Better ankle bend means deeper squats and a smoother, safer running stride.",
    steps: [
      "Stand facing a wall with your toes about 8 cm away from it.",
      "Drive your knee straight forward over your toes to touch the wall.",
      "Keep the heel pressed into the floor the entire time.",
      "Return and repeat; move the foot back a little once it gets easy.",
    ],
    guidance: "2 sets of 10 slow reps per ankle.",
    frequency: "4–5× per week, and before every squat session.",
    breathing: "Steady, easy breathing.",
    feelsLike:
      "A stretch deep in the back of the ankle and lower calf. The front of the ankle should feel motion, not pinching.",
    progression:
      "Move the foot farther from the wall, and hold the knee at the wall for 2–3 seconds.",
    regression: "Start with the toes nearly touching the wall.",
    safety:
      "A pinching block at the front of the ankle is not a stretch — shorten the range if you feel one.",
    tips: [
      "The heel staying down is the whole drill.",
      "Track the knee over your second toe, not inward.",
      "Measure progress: how far from the wall can you still touch it?",
    ],
  },
  {
    id: "single-leg-balance",
    name: "Single-Leg Balance",
    category: "mobility",
    equipment: ["bodyweight"],
    target: ["Ankle stabilizers", "Glutes", "Core"],
    video: "7SF7AYh2_Yw",
    summary:
      "Trains the small stabilizers that keep runners injury-free and make uneven dog-walk terrain feel easy.",
    steps: [
      "Stand tall and shift your weight fully onto one foot.",
      "Lift the other foot a few centimeters off the floor.",
      "Hold with level hips and a soft standing knee.",
      "Switch legs and repeat.",
    ],
    guidance: "3 holds of 20–30 seconds per leg.",
    frequency: "Daily — while brushing your teeth is the classic time slot.",
    breathing: "Relaxed, normal breathing — don’t hold it.",
    feelsLike:
      "Constant tiny corrections in your foot, ankle, and hip. Wobbling is the exercise working, not failing.",
    progression:
      "Close your eyes, stand on a folded towel, or add slow head turns.",
    regression: "Keep one fingertip on a wall or counter.",
    safety: "Practice near a wall or counter until you’re steady.",
    tips: [
      "Fix your gaze on a single point.",
      "Keep hips level — no leaning tower.",
      "Grip the floor lightly with your toes.",
    ],
  },

  // ── Recovery / Massage (Discovery 100) ───────────────────────────────
  {
    id: "foam-roll-back",
    name: "Foam-Roll Upper Back",
    category: "recovery",
    equipment: ["roller"],
    target: ["Upper back", "Thoracic spine"],
    video: "X8P9KSaYOkE",
    summary:
      "Releases the tension that builds between the shoulder blades from desk work.",
    steps: [
      "Lie back with the foam roller across your upper back.",
      "Cross your arms over your chest and lift your hips slightly.",
      "Push through your feet to roll slowly from the mid-back up to the shoulders.",
      "Pause on any tight spots for a few breaths.",
    ],
    guidance: "1–2 minutes of slow rolling.",
    frequency: "Daily if you like — right after work is ideal.",
    breathing: "Breathe deeply, exhaling on tender spots.",
    feelsLike:
      "‘Good-pain’ pressure that eases as you breathe — tender, never sharp.",
    progression:
      "Hug yourself tighter to expose the muscles between the shoulder blades, and dwell longer on knots.",
    regression: "Keep more weight in your feet and less on the roller.",
    safety:
      "Upper back only — rolling the lumbar spine directly can aggravate back pain.",
    tips: [
      "Stay on the upper back — avoid rolling your lower back.",
      "Move slowly — about an inch per second.",
      "Keep your core lightly engaged for control.",
    ],
  },
  {
    id: "foam-roll-lats",
    name: "Foam-Roll Lats",
    category: "recovery",
    equipment: ["roller"],
    target: ["Lats", "Side of torso"],
    video: "aaoVNwkYi1s",
    summary:
      "Frees up the lats, which get tight and restrict overhead shoulder movement.",
    steps: [
      "Lie on one side with the roller under your armpit, top arm extended overhead.",
      "Keep your bottom leg straight and top foot planted for control.",
      "Roll slowly along the side of your ribcage from the armpit toward the mid-back.",
      "Switch sides and repeat.",
    ],
    guidance: "45–60 seconds per side.",
    frequency: "2–3× per week, or after any upper-body session.",
    breathing: "Slow, deep breaths throughout.",
    feelsLike:
      "Tender pressure along the side of the ribcage that dulls with slow breaths.",
    progression: "Pause on hotspots and slowly raise and lower the top arm.",
    regression: "Shift more weight onto the floor-side leg.",
    safety:
      "Stay on muscle — skip any spot that produces sharp or nervy sensations.",
    tips: [
      "Rotate slightly to find the meatiest part of the lat.",
      "Keep pressure moderate — this area can be sensitive.",
      "Avoid rolling directly on your ribs.",
    ],
  },
  {
    id: "ball-glutes",
    name: "Massage-Ball Glutes",
    category: "recovery",
    equipment: ["ball"],
    target: ["Glutes", "Piriformis"],
    video: "ZjhEN-tRLvs",
    summary:
      "Pinpoints tight glutes that get compressed and stiff from long sitting.",
    steps: [
      "Sit on the floor and place the massage ball under one glute.",
      "Lean your weight onto that side, hands behind you for support.",
      "Slowly roll in small circles to find tender spots.",
      "Rest on each spot for several breaths, then switch sides.",
    ],
    guidance: "45–60 seconds per side.",
    frequency: "3–4× per week — great after long sitting days or a run.",
    breathing: "Exhale slowly into each tight spot to help it release.",
    feelsLike:
      "A deep, dull ache-that-feels-good in the glute, easing as you rest on it.",
    progression:
      "Cross the same-side ankle over the opposite knee for deeper access.",
    regression:
      "Do it standing against a wall instead of the floor for lighter pressure.",
    safety:
      "If you get sciatic tingling down the leg, move the ball away from that spot.",
    tips: [
      "Shift the ball a little at a time rather than rolling in big sweeps.",
      "Keep the pressure tolerable — never sharp.",
      "Move slowly and stay relaxed.",
    ],
  },
  {
    id: "ball-tfl",
    name: "Massage-Ball TFL & Hip",
    category: "recovery",
    equipment: ["ball"],
    target: ["TFL", "Hip flexors"],
    video: "gWVGsnCuQ8E",
    summary:
      "Releases the small hip muscle that gets angry from both sitting and running — a hidden driver of back and knee grumbles.",
    steps: [
      "Lie face down, turned slightly toward one side, propped on your forearms.",
      "Place the ball just below and outside the pointy front hip bone — the ‘jeans pocket’ corner.",
      "Rest your weight onto it and make small, slow circles.",
      "Pause on tender spots for a few breaths, then switch sides.",
    ],
    guidance: "45–60 seconds per side.",
    frequency: "3–4× per week, after runs or long desk days.",
    breathing: "Slow exhales into the tender spots.",
    feelsLike:
      "A concentrated, dull tenderness on a surprisingly small spot that fades over the hold.",
    progression:
      "While resting on the ball, slowly bend and straighten the knee.",
    regression: "Do it standing, pinning the ball against a wall.",
    safety:
      "Stay off the bony hip crest itself and away from the front-inner hip crease where you can feel a pulse.",
    tips: [
      "It’s a small target — about an inch below and outside the hip bone.",
      "Control intensity with how much weight you shift onto it.",
      "Follow it with the hip-flexor stretch for the best effect.",
    ],
  },
  {
    id: "foam-roll-calves",
    name: "Foam-Roll Calves",
    category: "recovery",
    equipment: ["roller"],
    target: ["Calves", "Achilles"],
    video: "AmQuxR1W2sA",
    summary:
      "Post-run calf care — keeps the lower legs supple so walks and runs stay pain-free.",
    steps: [
      "Sit with the roller under one calf, hands on the floor behind you.",
      "Cross the free leg on top for extra pressure if you want it.",
      "Lift your hips and roll slowly from the ankle to just below the knee.",
      "Rotate the leg in and out to reach the inner and outer calf, then switch legs.",
    ],
    guidance: "45–60 seconds per calf.",
    frequency: "After every run; 2–3× per week otherwise.",
    breathing: "Relaxed breathing; exhale on tender spots.",
    feelsLike:
      "Firm, tolerable pressure; tight bands soften after a few slow passes.",
    progression:
      "More top-leg pressure, slower passes, and ankle pumps while resting on a knot.",
    regression:
      "Rest both calves on the roller at once and keep your hips on the floor.",
    safety: "Avoid the Achilles tendon itself and the back of the knee.",
    tips: [
      "Slow beats hard — about an inch per second.",
      "Point and flex the foot while parked on a tender spot.",
      "Rotate the leg to find the tight inner and outer lines.",
    ],
  },

  {
    id: "stick-legs",
    name: "Roller-Stick Quads & Calves",
    category: "recovery",
    equipment: ["stick"],
    target: ["Quads", "Calves"],
    video: "HSpFjmmAFEI",
    summary:
      "Uses the roller stick to loosen the legs — no getting on the floor required.",
    steps: [
      "Sit tall and rest the roller stick across the front of one thigh.",
      "Press down and roll from just above the knee up toward the hip.",
      "Repeat on the calf, rolling from the ankle up to below the knee.",
      "Switch legs and repeat.",
    ],
    guidance: "30–45 seconds per muscle, per leg.",
    frequency: "After runs and long walks; 2–3× per week otherwise.",
    breathing: "Steady, relaxed breathing.",
    feelsLike:
      "Firm, fully controllable pressure along the muscle; tight bands soften with repeated passes.",
    progression:
      "Slower passes with more pressure, dwelling 20–30 seconds on knots.",
    regression: "Lighter pressure and shorter sessions.",
    safety: "Never roll the back of the knee or directly over the shin bone.",
    tips: [
      "Adjust pressure with how hard you push the handles.",
      "Slow down and dwell on tight spots.",
      "Avoid rolling directly over bones or joints.",
    ],
  },
];
