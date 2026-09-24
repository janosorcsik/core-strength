// Exercise catalog for Core Strength, a beginner core-training library.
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
    blurb: "Bodyweight basics for a stable midsection.",
  },
  dumbbell: {
    label: "Dumbbell",
    blurb: "Add load with your 2×10 kg dumbbells.",
  },
  posture: {
    label: "Posture",
    blurb: "Counter the effects of sitting all day.",
  },
  lowerback: {
    label: "Lower Back",
    blurb: "Gentle moves to ease and protect the lower back.",
  },
  mobility: {
    label: "Mobility",
    blurb:
      "Hip, hamstring, calf and ankle work to support your runs and walks.",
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
    "The deepest ab layer. It wraps the midsection like a corset and stabilizes the spine.",
  "Rectus abdominis":
    "The ‘six-pack’ muscle running down the front of the abdomen.",
  Obliques: "Side abs that rotate the torso and resist side-bending.",
  "Quadratus lumborum":
    "A deep low-back muscle that connects the ribs to the pelvis. It’s a common source of back pain.",
  "Erector spinae": "Long muscles along the spine that hold you upright.",
  "Hip flexors":
    "Muscles at the front of the hip that get short and tight from sitting.",
  Piriformis:
    "A small, deep glute muscle. When it’s tight, it can irritate the sciatic nerve.",
  TFL: "Tensor fasciae latae, a small muscle at the front and outside of the hip. It tends to overwork in people who sit a lot and in runners.",
  Lats: "Large back muscles that run from the armpit to the lower spine. Tight lats limit how far you can reach overhead.",
  Rhomboids:
    "Muscles between the shoulder blades that pull the blades together.",
  "Mid-trapezius":
    "The middle part of the trapezius. It holds the shoulder blades back and down.",
  "Rotator cuff": "Four small muscles that stabilize the shoulder joint.",
  "Deep neck flexors":
    "Small muscles at the front of the neck that counteract forward-head posture.",
  Suboccipitals:
    "Small muscles at the base of the skull that tighten when the head juts forward.",
  "Thoracic spine":
    "The mid-back. Its twelve vertebrae stiffen with desk work.",
  "Lumbar spine":
    "The lower back. Its five vertebrae take the most load during long sitting.",
  "Front delts":
    "The front of the shoulder. In desk workers it’s often tight and pulls the shoulders forward.",
  "Rear delts":
    "The back of the shoulder. In desk workers it’s usually weaker than the front.",
  Pecs: "The chest muscles. When they’re tight, they pull the shoulders forward.",
  Hamstrings:
    "The muscles at the back of the thigh. Sitting keeps them short, and tight hamstrings pull on the lower back.",
  Glutes:
    "The main hip muscles. They tend to ‘switch off’ when you sit for long periods.",
  Adductors: "Inner-thigh muscles that steady the legs.",
  "Hip rotators": "Deep hip muscles that turn the thigh in and out.",
  "Ankle stabilizers":
    "Small foot and ankle muscles that keep you balanced on uneven ground.",
  Achilles: "The tendon connecting the calf to the heel.",
  Quads: "The muscles at the front of the thigh.",
  Calves:
    "The muscles at the back of the lower leg. They push off in every running and walking stride.",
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
    summary: "Trains the whole core to brace as one unit.",
    steps: [
      "Lie face down and prop yourself on your forearms, elbows under your shoulders.",
      "Tuck your toes and lift your hips so your body forms a straight line from head to heels.",
      "Squeeze your glutes and pull your belly button gently toward your spine.",
      "Hold the position. Keep your neck long and look at the floor.",
    ],
    guidance: "3 sets of 20–40 second holds. Rest 45 seconds between sets.",
    frequency: "3–4× per week.",
    breathing: "Breathe slowly and steadily. Don’t hold your breath.",
    feelsLike:
      "An even burn across the abs. Your lower back should never ache. If it does, reset your hips or shorten the hold.",
    progression:
      "Build up to 60-second holds, then lift one foot for a few seconds at a time.",
    regression:
      "Drop to your knees, or plank with your hands on a raised surface such as a couch armrest.",
    safety:
      "Skip this during an acute back-pain flare-up. Start with the Dead Bug instead.",
    tips: [
      "Don’t let your hips sag or stick up. Keep a flat line.",
      "Keep your shoulders down, away from your ears.",
      "Stop the set when your form breaks.",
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
      "Strengthens the side of your core, which stabilizes the lower back and torso.",
    steps: [
      "Lie on one side with your elbow under your shoulder and legs stacked.",
      "Lift your hips until your body forms a straight diagonal line.",
      "Reach your top arm to the ceiling or rest it on your hip.",
      "Hold, then switch sides.",
    ],
    guidance: "3 sets of 15–30 seconds per side.",
    frequency: "3× per week. It’s part of the McGill Big-3.",
    breathing: "Breathe steadily; brace your obliques on each exhale.",
    feelsLike:
      "You should feel it along the side of your waist, between ribs and hip. You shouldn’t feel anything sharp in the shoulder or lower back.",
    progression:
      "Straighten your legs and hold longer. Then lift your top leg.",
    regression:
      "Bend your knees and lift from the bottom knee instead of the feet.",
    safety:
      "If your shoulder hurts, push the floor away harder or switch to the knee version.",
    tips: ["Stack your hips. Don’t let them roll forward or back."],
  },
  {
    id: "dead-bug",
    name: "Dead Bug",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Transverse abdominis", "Rectus abdominis", "Hip flexors"],
    video: "bxn9FBrt4-A",
    summary: "Trains the deep core without straining the spine.",
    steps: [
      "Lie on your back with your arms pointing at the ceiling and your knees bent over your hips.",
      "Press your lower back flat into the floor.",
      "Slowly lower your right arm overhead and extend your left leg until both hover above the floor.",
      "Return to start and repeat on the opposite side.",
    ],
    guidance: "3 sets of 8–10 reps per side, moving slowly.",
    frequency: "Up to daily. It’s gentle on the body.",
    breathing: "Exhale as you extend, inhale as you return.",
    feelsLike:
      "Deep tension low in the abs as your arm and leg extend, while your lower back stays flat on the floor.",
    progression:
      "Extend the opposite arm and leg together, and count to 3 as you lower them.",
    regression:
      "Move only the legs (heel taps) and keep both arms resting on the floor.",
    safety:
      "This is one of the safest core moves for a sore back, and a good choice while you recover from a flare-up.",
    tips: ["Only reach as far as you can without arching."],
  },
  {
    id: "bird-dog",
    name: "Bird Dog",
    category: "core",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Glutes", "Transverse abdominis"],
    video: "ZdAHe9_HeEw",
    summary: "Trains core stability and balance to support the back.",
    steps: [
      "Start on all fours with hands under shoulders and knees under hips.",
      "Brace your core to keep your spine neutral.",
      "Extend your right arm forward and left leg back until both are level with your torso.",
      "Pause, return, and switch sides.",
    ],
    guidance: "3 sets of 8–10 reps per side.",
    frequency: "3–4× per week. It’s part of the McGill Big-3.",
    breathing: "Exhale as you extend, inhale as you return.",
    feelsLike:
      "You should feel your glutes and mid-back working while your torso stays level. You shouldn’t feel any pinching in the lower back.",
    progression:
      "Pause for 5 seconds on each rep, or draw small squares with the extended hand and foot.",
    regression: "Extend only the leg, keeping both hands on the floor.",
    safety:
      "Reach long, not high. Lifting the leg too high arches the lower back.",
    tips: [
      "Keep your hips square to the floor. Don’t let them tip to one side.",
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
      "Activates the glutes, which switch off from sitting, and supports the lower back.",
    steps: [
      "Lie on your back with knees bent and feet flat, hip-width apart.",
      "Press through your heels and squeeze your glutes to lift your hips.",
      "Form a straight line from knees to shoulders at the top.",
      "Lower with control and repeat.",
    ],
    guidance: "3 sets of 12–15 reps.",
    frequency: "3–4× per week; daily is fine.",
    breathing: "Exhale as you lift, inhale as you lower.",
    feelsLike:
      "You should feel a squeeze in your glutes and some work in your hamstrings. If your hamstrings cramp or your lower back pinches, you’re lifting with the wrong muscles.",
    progression:
      "Do single-leg bridges, or rest one dumbbell across your hips.",
    regression: "Lift your hips less high and hold the top for less time.",
    safety:
      "Stop when your knees, hips and shoulders form a straight line. Arching higher than that irritates the lower back.",
    tips: [
      "Lift with your glutes, not your lower back.",
      "Keep your ribs down at the top.",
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
      "Builds full-body strength and trains you to stay upright while holding weight.",
    steps: [
      "Hold one dumbbell vertically against your chest with both hands.",
      "Stand with feet slightly wider than hips, toes turned out a little.",
      "Brace your core and sit your hips down between your heels, keeping your chest tall.",
      "Lower until your thighs are nearly parallel to the floor, then push up through your heels.",
    ],
    guidance: "3 sets of 8–12 reps.",
    frequency: "2–3× per week with a rest day in between.",
    breathing: "Inhale on the way down, exhale as you stand up.",
    feelsLike:
      "You should feel your thighs and glutes working, with your weight spread evenly across your feet. Your knees may work hard, but they shouldn’t hurt.",
    progression:
      "Take 3 seconds to lower, add reps, or pause for 2 seconds at the bottom.",
    regression: "Squat to a chair or box, or skip the weight.",
    safety:
      "Keep your back flat. If your lower back rounds at the bottom, don’t squat as deep.",
    tips: [
      "Keep your heels planted and knees tracking over your toes.",
      "Keep the dumbbell close to your chest to stay upright.",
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
      "Adds weight to the dead bug to build core strength that stops your lower back from arching.",
    steps: [
      "Lie on your back holding a dumbbell in each hand, arms pointing at the ceiling.",
      "Bend your knees over your hips and press your lower back flat.",
      "Keep your arms still and slowly extend one leg until it hovers above the floor.",
      "Bring it back and switch legs. Keep the weights steady above your chest.",
    ],
    guidance: "3 sets of 8 reps per side.",
    frequency:
      "2–3× per week. Do it instead of the bodyweight version, not in addition to it.",
    breathing: "Exhale as you extend the leg, inhale as you return.",
    feelsLike:
      "Like the dead bug, but harder. Your abs work to keep your back flat under the weight.",
    progression:
      "Lower your legs even more slowly, or reach your arms back overhead and hold them there.",
    regression: "Use one dumbbell, or none.",
    safety:
      "If your lower back lifts off the floor, the weight is too heavy for today.",
    tips: ["Keep the dumbbells stacked over your shoulders."],
  },
  {
    id: "suitcase-carry",
    name: "Suitcase Carry",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Obliques", "Grip", "Shoulders", "Glutes"],
    video: "WhxtwWqb2BQ",
    summary:
      "Trains your core to keep you from leaning while you carry weight on one side.",
    steps: [
      "Hold one dumbbell at your side like a suitcase, the other hand free.",
      "Stand tall with shoulders level and core braced.",
      "Walk slowly and keep your torso upright. Don’t lean to either side.",
      "Turn around and repeat, then switch the weight to the other hand.",
    ],
    guidance:
      "3 rounds of 20–30 steps per side (or 30-second holds if space is tight).",
    frequency: "2–3× per week.",
    breathing: "Breathe steadily with your core braced.",
    feelsLike: "The side opposite the weight works to keep you upright.",
    progression:
      "Walk farther and slower, or carry both dumbbells in the same hand.",
    regression: "Use a lighter object, or stand still and hold it.",
    safety:
      "Keep your shoulders level and your torso tall. Stop the set if your lower back starts to tighten.",
    tips: [
      "Don’t lift or drop the shoulder on the weighted side.",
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
    summary: "Trains rotational core strength with added load.",
    steps: [
      "Sit on the floor with knees bent and heels lightly touching the ground.",
      "Hold one dumbbell with both hands close to your chest.",
      "Lean back to about 45° and brace your core.",
      "Rotate your torso to bring the weight toward one side, then the other.",
    ],
    guidance: "3 sets of 10–12 total twists (5–6 per side).",
    frequency: "2× per week.",
    breathing: "Exhale on each rotation, inhale back to center.",
    feelsLike:
      "Your obliques work as you rotate. The twist comes from your ribcage, not from yanking with your arms.",
    progression: "Hover your heels off the floor, or slow every rep down.",
    regression: "Drop the weight and keep your heels planted.",
    safety:
      "Skip this if twisting triggers your back pain. Twisting with weight isn’t suitable for an irritated spine.",
    tips: ["Keep your chest lifted and don’t round your back."],
  },
  {
    id: "bent-row",
    name: "Bent-Over Row",
    category: "dumbbell",
    equipment: ["dumbbells"],
    target: ["Upper back", "Lats", "Rear delts", "Core"],
    video: "VsRqipqJ6ng",
    summary:
      "Strengthens the upper-back muscles that pull the shoulders back and counter slouching.",
    steps: [
      "Hold a dumbbell in each hand and hinge forward at the hips with a flat back.",
      "Let the weights hang below your shoulders, with your knees slightly bent.",
      "Pull both dumbbells toward your ribs, squeezing your shoulder blades together.",
      "Lower with control and repeat.",
    ],
    guidance: "3 sets of 10–12 reps.",
    frequency: "2–3× per week.",
    breathing: "Exhale as you row up, inhale as you lower.",
    feelsLike:
      "Your shoulder blades squeeze together, and you feel the effort between and below them. You shouldn’t feel it in your lower back.",
    progression:
      "Pause 2 seconds at the top of each rep, or row one arm at a time.",
    regression:
      "Row one side at a time with your free hand braced on a chair or bed.",
    safety:
      "Keep your back flat. If tight hamstrings stop you from leaning forward far enough, bend your knees more.",
    tips: [
      "Lead with your elbows, not your hands.",
      "Don’t shrug; keep your neck relaxed.",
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
      "Opens a chest and shoulders that are tight from hunching over a desk.",
    steps: [
      "Stand with your back, head, and hips against a wall, feet a few inches out.",
      "Raise your arms into a goalpost shape with the backs of your hands on the wall.",
      "Slowly slide your arms up overhead, keeping contact with the wall.",
      "Slowly lower your arms back to the start.",
    ],
    guidance: "2–3 sets of 8–10 slow reps.",
    frequency: "Daily; easy to fit between meetings.",
    breathing: "Exhale as you slide up, inhale as you lower.",
    feelsLike:
      "You should feel work between your shoulder blades and a stretch across your chest. Your shoulders should never pinch.",
    progression:
      "Press the backs of your hands lightly into the wall as you slide, or hold the top for 5 seconds.",
    regression: "Do them lying on the floor, or don’t slide as far.",
    safety:
      "Keep it pain-free. If your shoulders are too tight, don’t force your hands to stay on the wall.",
    tips: [
      "Keep your lower back gently flat, and don’t let your ribs flare out.",
    ],
  },
  {
    id: "chin-tucks",
    name: "Chin Tucks",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Deep neck flexors", "Suboccipitals"],
    video: "ekJzJTnd43s",
    summary: "Counters forward-head posture from looking at screens.",
    steps: [
      "Sit or stand tall with your shoulders relaxed.",
      "Without tilting your head, draw your chin straight back to make a ‘double chin’.",
      "You should feel the back of your neck lengthen.",
      "Hold briefly, then release forward.",
    ],
    guidance: "2–3 sets of 10 reps, holding 3–5 seconds each.",
    frequency: "Daily, ideally a few times during the workday.",
    breathing: "Exhale gently as you tuck.",
    feelsLike:
      "Gentle effort deep in the front of your neck, and a lengthening at the base of your skull.",
    progression:
      "Press lightly on your chin with two fingers for resistance, or do them lying on your back so you work against gravity.",
    regression:
      "Lie down with your head supported and make the movement smaller.",
    safety:
      "Never push into pain. Stop if you feel dizzy or have symptoms that spread into your arm.",
    tips: [
      "Keep your eyes level and don’t nod down.",
      "The movement is small.",
    ],
  },
  {
    id: "cat-cow",
    name: "Cat-Cow",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Rectus abdominis", "Lumbar spine"],
    video: "xyNwxiuERXc",
    summary: "Loosens a stiff spine and relieves tension from long sitting.",
    steps: [
      "Start on all fours with hands under shoulders and knees under hips.",
      "Cow: drop your belly, lift your chest and tailbone, and gaze slightly up.",
      "Cat: round your spine toward the ceiling and tuck your chin and tailbone.",
      "Move smoothly between the two.",
    ],
    guidance: "2 sets of 8–10 slow cycles.",
    frequency:
      "Daily. It works as a morning reset or a warm-up before training.",
    breathing: "Inhale into Cow, exhale into Cat.",
    feelsLike:
      "Gentle movement along your whole spine, with no sharp pain anywhere.",
    progression: "Slow it down further and pause for a breath at each end.",
    regression:
      "Do it seated on a chair, rounding and arching the mid-back only.",
    safety:
      "During a back-pain flare-up, keep the arcs small and strictly pain-free.",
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
      "Uses the foam roller to restore the backward bend in your upper back that slouching takes away.",
    steps: [
      "Place the foam roller across your upper back, under your shoulder blades.",
      "Support your head with your hands and bend your knees, feet flat.",
      "Gently arch back over the roller, opening your chest.",
      "Return to neutral. Move the roller to a slightly different spot and repeat.",
    ],
    guidance: "1–2 sets of 8–10 gentle extensions.",
    frequency: "Daily, or after long desk sessions.",
    breathing: "Inhale as you extend back, exhale as you return.",
    feelsLike:
      "An opening across the mid-back and chest. You shouldn’t feel it in your lower back or neck.",
    progression:
      "Reach your arms overhead as you arch back to add a lat stretch.",
    regression: "Use smaller arcs, or drape a folded towel over the roller.",
    safety:
      "Keep the roller at or above the bottom of your ribcage. Never put it under your lower back.",
    tips: [
      "Let your hands take the weight of your head so your neck stays relaxed.",
      "Don’t force it. Small movements still work.",
    ],
  },
  {
    id: "hip-flexor",
    name: "Standing Hip-Flexor Stretch",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Hip flexors", "Quads"],
    video: "OCPxQpO-4DE",
    summary: "Lengthens the hip flexors that shorten and tighten from sitting.",
    steps: [
      "Step into a staggered stance, one foot well forward.",
      "Tuck your tailbone under and squeeze the glute of the back leg.",
      "Shift your weight forward until you feel a stretch at the front of the back hip.",
      "Hold, then switch legs.",
    ],
    guidance: "2 rounds of 20–30 second holds per side.",
    frequency: "Daily, especially on long sitting days.",
    breathing: "Breathe slowly and relax a little deeper on each exhale.",
    feelsLike:
      "A stretch down the front of the back hip and thigh. You shouldn’t feel an ache in your lower back.",
    progression:
      "Drop the back knee to the floor (half-kneeling) and raise the same-side arm overhead.",
    regression: "Shift forward less, and keep a hand on a wall.",
    safety:
      "Keep your tailbone tucked. Arching your lower back fakes the stretch and can irritate the lower back.",
    tips: [
      "Keep your torso upright and don’t lean forward.",
      "Squeezing your glute deepens the stretch.",
    ],
  },
  {
    id: "chest-stretch",
    name: "Doorway Chest Stretch",
    category: "posture",
    equipment: ["bodyweight"],
    target: ["Pecs", "Front delts"],
    video: "bZ-eaBPOGiM",
    summary:
      "Stretches the tight chest muscles that pull your shoulders forward.",
    steps: [
      "Stand in a doorway and place your forearm on the frame, elbow at shoulder height.",
      "Step forward with the same-side foot.",
      "Rotate your chest away from that arm until you feel a stretch across the chest.",
      "Hold, then switch sides.",
    ],
    guidance: "2 rounds of 20–30 second holds per side.",
    frequency: "Daily, especially after long laptop sessions.",
    breathing: "Breathe slowly, easing into the stretch on each exhale.",
    feelsLike:
      "A broad stretch across the chest and front of the shoulder. You should never feel tingling down your arm.",
    progression:
      "Vary the elbow height (low, mid, high) to reach every part of the chest.",
    regression: "Step forward less, or stretch one arm at a time.",
    safety:
      "Tingling or numbness in your hand means a nerve is being squeezed. Ease off immediately.",
    tips: [
      "Keep your shoulder down, not shrugged.",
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
      "A crunch replacement that trains the abs without bending the lower back.",
    steps: [
      "Lie on your back with one knee bent and the other leg straight, hands palm-down under the arch of your lower back.",
      "Keep the natural curve in your lower back. Your hands support the gap and let you feel if it changes.",
      "Lift your head and shoulders a few centimeters as one rigid unit, without bending the neck or lower back.",
      "Hold about 10 seconds, lower slowly, and swap the bent leg halfway through the set.",
    ],
    guidance: "3 sets of 4–5 holds, about 10 seconds each.",
    frequency: "Daily is fine. It was designed for painful backs.",
    breathing:
      "Keep breathing during the hold. Don’t hold your breath to brace.",
    feelsLike:
      "Your abs tense without moving while your lower back stays still.",
    progression: "Lift your elbows off the floor, then hold longer.",
    regression:
      "Hold for less time, and lift your head only barely off the floor.",
    safety:
      "Part of the McGill Big-3 for painful backs. Stop only if it reproduces your symptoms.",
    tips: [
      "Think ‘lift the head an inch’, not ‘sit up’.",
      "Don’t poke your chin forward. Keep your neck as rigid as your torso.",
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
      "A McKenzie-style press-up that restores the backward bend lost to sitting. It’s common in back-pain rehab.",
    steps: [
      "Lie face down with your hands under your shoulders, legs relaxed.",
      "Press your chest up with your arms while your hips stay on the floor.",
      "Let your lower back relax into the arch. Don’t use any muscles below your waist.",
      "Lower slowly and repeat in a smooth rhythm.",
    ],
    guidance: "2–3 sets of 8–10 slow press-ups.",
    frequency:
      "Daily. During a flare-up, do several short sessions a day if it eases your symptoms.",
    breathing: "Exhale as you press up, inhale as you lower.",
    feelsLike:
      "Pressure or stretch in the lower back that eases or moves toward the spine with each rep. If pain moves further down your leg, stop.",
    progression:
      "Straighten your arms more and relax at the top for 2–3 seconds.",
    regression:
      "Prop yourself up on your forearms instead of your hands (sphinx position).",
    safety:
      "If it pushes pain further down your leg instead of toward your back, stop and have a professional assess you.",
    tips: ["Your range improves over days and weeks. Don’t force it."],
  },
  {
    id: "childs-pose",
    name: "Child’s Pose",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Lats", "Hip flexors"],
    video: "kH12QrSGedM",
    summary: "A resting stretch that decompresses the lower back.",
    steps: [
      "Kneel with your big toes together and knees about mat-width apart.",
      "Sit your hips back toward your heels.",
      "Walk your hands forward and rest your forehead on the floor.",
      "Relax your whole back and breathe into it.",
    ],
    guidance: "2–3 holds of 30–60 seconds.",
    frequency: "Daily, between exercises or at the end of the day.",
    breathing: "Take slow, deep belly breaths and feel your lower back expand.",
    feelsLike:
      "A gentle stretch across the lower back and hips. It should feel like rest, not work.",
    progression: "Reach farther, hold longer, and slow the breathing further.",
    regression:
      "If your knees or hips feel uncomfortable, place a cushion between your heels and hips, or under your chest.",
    safety:
      "This stretch rounds your back forward. If bending forward triggers your pain, do the Cobra Press-Up instead.",
    tips: [
      "Walk both hands to one side to stretch each lat.",
      "Let your arms rest heavy.",
    ],
  },
  {
    id: "knee-to-chest",
    name: "Knee-to-Chest Stretch",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Glutes"],
    video: "1UVIT5G1R2k",
    summary: "Eases low-back stiffness by stretching one side at a time.",
    steps: [
      "Lie on your back with both knees bent and feet flat.",
      "Draw one knee toward your chest with both hands.",
      "Keep the other foot on the floor and your back relaxed.",
      "Hold, release slowly, and switch legs.",
    ],
    guidance: "2–3 holds of 20–30 seconds per side.",
    frequency: "Daily. You can do it in bed before you get up.",
    breathing: "Exhale to draw the knee closer.",
    feelsLike:
      "A mild stretch in the lower back and the glute of the lifted leg.",
    progression: "Once one leg at a time feels easy, hug both knees at once.",
    regression: "Pull less and hold for less time.",
    safety:
      "Like Child’s Pose, this rounds your back forward. Skip it if bending forward makes your symptoms worse.",
    tips: [
      "Hold behind your thigh if your kneecap feels uncomfortable.",
      "Pull to a comfortable stretch, never to pain.",
    ],
  },
  {
    id: "lumbar-rotation",
    name: "Supine Lumbar Rotation",
    category: "lowerback",
    equipment: ["bodyweight"],
    target: ["Erector spinae", "Obliques", "Lumbar spine"],
    video: "VK75m-l3RSY",
    summary: "Gentle rotation for a stiff lower back after long sitting.",
    steps: [
      "Lie on your back with knees bent, feet flat, arms out in a T.",
      "Let both knees fall slowly to one side while your shoulders stay on the floor.",
      "Rest at the bottom for a breath or two.",
      "Bring the knees back up and repeat to the other side.",
    ],
    guidance: "8–10 slow reps per side, or 20-second holds at the bottom.",
    frequency: "Daily. It works well as an evening wind-down.",
    breathing: "Exhale as the knees lower toward the floor.",
    feelsLike: "A soft stretch across the lower back and outer hip.",
    progression:
      "Hold longer at the bottom, or draw your knees higher toward your chest before lowering them.",
    regression: "Shorten the range by placing a pillow where the knees land.",
    safety:
      "Keep it slow and let gravity move your knees; don’t force the twist. Skip it if twisting brings on sharp pain or pain that spreads.",
    tips: [
      "Let gravity do the work. Don’t push.",
      "Turn your head opposite the knees for extra stretch.",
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
    summary: "Keeps the calves and Achilles flexible for runs and walks.",
    steps: [
      "Face a wall with both hands on it and step one foot well back.",
      "Keep the back knee straight and the heel pressed into the floor.",
      "Lean toward the wall until you feel the calf stretch, then hold.",
      "Repeat with the back knee slightly bent to reach the lower calf, then switch legs.",
    ],
    guidance:
      "2 rounds of 20–30 seconds per leg, with the knee straight and then bent.",
    frequency: "Daily, and always after runs.",
    breathing: "Breathe slowly, relaxing on each exhale.",
    feelsLike:
      "With the knee straight, you feel a stretch in the middle of the calf. With the knee bent, you feel it lower, near the Achilles.",
    progression: "Drop the heel off the edge of a step for more range.",
    regression: "Stand closer to the wall and lean less.",
    safety:
      "Ease in gently after runs. Never bounce into the stretch when your calf is cold.",
    tips: [
      "Point your toes straight at the wall, not out.",
      "The bent-knee version works the deeper soleus muscle, so don’t skip it.",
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
      "Loosens hamstrings that are tight from sitting. Tight hamstrings can pull on the lower back.",
    steps: [
      "Place one heel on a low step or curb, leg almost straight.",
      "Stand tall on the other leg with the knee slightly bent.",
      "Hinge forward from the hips with a flat back until you feel the stretch.",
      "Hold, then switch legs.",
    ],
    guidance: "2 rounds of 20–30 seconds per leg.",
    frequency:
      "Daily, or at least 4–5× per week. Tight hamstrings often go along with back pain.",
    breathing: "Breathe slowly; sink slightly deeper on each exhale.",
    feelsLike:
      "Down the back of the raised thigh. You shouldn’t feel it behind the knee, and you should never feel a nervy tingle.",
    progression:
      "Use a higher surface, or add a gentle flat-back reach toward the foot.",
    regression: "Use a lower surface and keep your hands on your hips.",
    safety:
      "Sharp pain or tingling down the leg means a nerve is involved, not a muscle. Stop.",
    tips: [
      "Don’t round your spine toward the foot.",
      "Keep the raised knee just short of locked.",
      "Pulling the toes of the raised foot toward you deepens the stretch.",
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
      "Restores the internal and external hip rotation lost to long sitting.",
    steps: [
      "Sit with your front leg bent 90° in front of you and your back leg bent 90° to the side.",
      "Sit tall with your chest up. At first, put your hands on the floor behind you for support.",
      "Lift both knees through the middle and rotate them to the other side.",
      "Settle into the new 90/90 position, then keep alternating slowly.",
    ],
    guidance: "2 sets of 8–10 slow switches.",
    frequency:
      "4–5× per week. It also works as a warm-up before runs or leg workouts.",
    breathing: "Exhale during each switch.",
    feelsLike:
      "Rotation and stretch around the hips. You feel it in the outer glute of the front leg and the groin of the back leg.",
    progression:
      "Take the hands off the floor and reach forward over the front shin.",
    regression: "Keep leaning back on your hands the entire time.",
    safety:
      "Keep the range comfortable for your knees. Smaller, slower arcs still work.",
    tips: [
      "Lead the switch with your knees, not your shoulders.",
      "Stay tall. Slumping takes the work away from your hips.",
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
      "Improves ankle bend for deeper squats and a smoother running stride.",
    steps: [
      "Stand facing a wall with your toes about 8 cm away from it.",
      "Drive your knee straight forward over your toes to touch the wall.",
      "Keep the heel pressed into the floor the entire time.",
      "Return and repeat. Once it gets easy, move your foot back a little.",
    ],
    guidance: "2 sets of 10 slow reps per ankle.",
    frequency: "4–5× per week, and before every squat session.",
    breathing: "Breathe steadily.",
    feelsLike:
      "A stretch in the back of the ankle and lower calf. The front of the ankle should feel motion, not pinching.",
    progression:
      "Move the foot farther from the wall, and hold the knee at the wall for 2–3 seconds.",
    regression: "Start with the toes nearly touching the wall.",
    safety:
      "A pinching block at the front of the ankle is not a stretch. If you feel one, don’t push your knee as far.",
    tips: [
      "Track the knee over your second toe, not inward.",
      "Measure progress by how far from the wall you can still touch it.",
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
      "Trains the small foot, ankle and hip stabilizers used in running and on uneven ground.",
    steps: [
      "Stand tall and shift your weight fully onto one foot.",
      "Lift the other foot a few centimeters off the floor.",
      "Hold with your hips level and your standing knee slightly bent.",
      "Switch legs and repeat.",
    ],
    guidance: "3 holds of 20–30 seconds per leg.",
    frequency: "Daily, for example while brushing your teeth.",
    breathing: "Breathe normally. Don’t hold your breath.",
    feelsLike:
      "Constant small corrections in your foot, ankle, and hip. Wobbling is part of the exercise, not failure.",
    progression:
      "Close your eyes, stand on a folded towel, or add slow head turns.",
    regression: "Keep one fingertip on a wall or counter.",
    safety: "Practice near a wall or counter until you’re steady.",
    tips: [
      "Fix your gaze on a single point.",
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
    summary: "Releases tension between the shoulder blades from desk work.",
    steps: [
      "Lie back with the foam roller across your upper back.",
      "Cross your arms over your chest and lift your hips slightly.",
      "Push through your feet to roll slowly from the mid-back up to the shoulders.",
      "Pause on tight spots for a few breaths.",
    ],
    guidance: "1–2 minutes of slow rolling.",
    frequency: "Up to daily. Right after work is a good time.",
    breathing: "Breathe deeply, exhaling on tender spots.",
    feelsLike:
      "Tender pressure that eases as you breathe. It should never feel sharp.",
    progression:
      "Hug yourself tighter to expose the muscles between the shoulder blades, and stay longer on knots.",
    regression: "Keep more weight in your feet and less on the roller.",
    safety:
      "Roll the upper back only. Rolling directly on the lower back can make back pain worse.",
    tips: [
      "Move slowly, about an inch per second.",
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
    summary: "Loosens tight lats that restrict overhead shoulder movement.",
    steps: [
      "Lie on one side with the roller under your armpit, top arm extended overhead.",
      "Keep your bottom leg straight and top foot planted for control.",
      "Roll slowly along the side of your ribcage from the armpit toward the mid-back.",
      "Switch sides and repeat.",
    ],
    guidance: "45–60 seconds per side.",
    frequency: "2–3× per week, or after any upper-body session.",
    breathing: "Take slow, deep breaths throughout.",
    feelsLike:
      "Tender pressure along the side of the ribcage that eases with slow breaths.",
    progression:
      "Pause on tender spots and slowly raise and lower the top arm.",
    regression: "Shift more weight onto the floor-side leg.",
    safety:
      "Stay on muscle. Skip any spot that causes sharp or nervy sensations.",
    tips: [
      "Rotate slightly to find the thickest part of the lat.",
      "Keep the pressure moderate, because this area can be sensitive.",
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
    summary: "Targets glutes that get compressed and stiff from long sitting.",
    steps: [
      "Sit on the floor and place the massage ball under one glute.",
      "Lean your weight onto that side, hands behind you for support.",
      "Roll slowly in small circles to find tender spots.",
      "Rest on each spot for several breaths, then switch sides.",
    ],
    guidance: "45–60 seconds per side.",
    frequency: "3–4× per week, after long sitting days or a run.",
    breathing: "Exhale slowly into each tight spot.",
    feelsLike: "A deep, dull ache in the glute that eases as you rest on it.",
    progression:
      "Cross the same-side ankle over the opposite knee for deeper access.",
    regression: "Do it standing against a wall for lighter pressure.",
    safety:
      "If you get sciatic tingling down the leg, move the ball away from that spot.",
    tips: [
      "Move the ball a little at a time instead of rolling in big sweeps.",
      "Keep the pressure tolerable. It should never feel sharp.",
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
      "Releases a small muscle at the front and outside of the hip. It tightens from both sitting and running, and can contribute to back and knee aches.",
    steps: [
      "Lie face down, turned slightly toward one side, propped on your forearms.",
      "Place the ball just below and outside the pointy bone at the front of your hip, where the corner of a jeans pocket sits.",
      "Rest your weight on it and make small, slow circles.",
      "Pause on tender spots for a few breaths, then switch sides.",
    ],
    guidance: "45–60 seconds per side.",
    frequency: "3–4× per week, after runs or long desk days.",
    breathing: "Exhale slowly into the tender spots.",
    feelsLike: "Dull tenderness on a small spot that fades over the hold.",
    progression:
      "While resting on the ball, slowly bend and straighten the knee.",
    regression: "Do it standing, pinning the ball against a wall.",
    safety:
      "Stay off the bony hip crest itself and away from the front-inner hip crease where you can feel a pulse.",
    tips: [
      "The target is small. It sits about an inch below and outside the hip bone.",
      "Control the intensity by how much weight you shift onto the ball.",
      "Follow it with the Standing Hip-Flexor Stretch.",
    ],
  },
  {
    id: "foam-roll-calves",
    name: "Foam-Roll Calves",
    category: "recovery",
    equipment: ["roller"],
    target: ["Calves", "Achilles"],
    video: "AmQuxR1W2sA",
    summary: "Post-run calf care that keeps the lower legs supple.",
    steps: [
      "Sit with the roller under one calf, hands on the floor behind you.",
      "Cross the free leg on top for extra pressure if you want it.",
      "Lift your hips and roll slowly from the ankle to just below the knee.",
      "Rotate the leg in and out to reach the inner and outer calf, then switch legs.",
    ],
    guidance: "45–60 seconds per calf.",
    frequency: "After every run, and 2–3× per week otherwise.",
    breathing: "Breathe calmly and exhale on tender spots.",
    feelsLike:
      "Firm, tolerable pressure. Tight bands soften after a few slow passes.",
    progression:
      "Press down harder with the top leg, roll more slowly, and pump your ankle up and down while resting on a knot.",
    regression:
      "Rest both calves on the roller at once and keep your hips on the floor.",
    safety: "Avoid the Achilles tendon itself and the back of the knee.",
    tips: [
      "Rolling slowly works better than pressing hard. Aim for about an inch per second.",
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
      "Uses the roller stick to loosen the legs without getting on the floor.",
    steps: [
      "Sit tall and rest the roller stick across the front of one thigh.",
      "Press down and roll from just above the knee up toward the hip.",
      "Repeat on the calf, rolling from the ankle up to below the knee.",
      "Switch legs and repeat.",
    ],
    guidance: "30–45 seconds per muscle, per leg.",
    frequency: "After runs and long walks, and 2–3× per week otherwise.",
    breathing: "Breathe steadily and stay relaxed.",
    feelsLike:
      "Firm, controllable pressure along the muscle. Tight bands soften with repeated passes.",
    progression:
      "Roll more slowly with more pressure, and stay on knots for 20–30 seconds.",
    regression: "Use lighter pressure and shorter sessions.",
    safety: "Never roll the back of the knee or directly over the shin bone.",
    tips: [
      "Adjust pressure with how hard you push the handles.",
      "Avoid rolling directly over bones or joints.",
    ],
  },
];
