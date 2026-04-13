export type MuscleGroup = "chest" | "abs" | "biceps" | "quads" | "back" | "shoulders" | "calves" | "triceps" | "glutes" | "hamstrings";

export interface ExerciseStep {
  setup: string;
  execution: string;
  safety: string;
}

export interface Exercise {
  name: string;
  image: string;
  steps: ExerciseStep;
  /** When set, UI shows these numbered steps (plus safety from `steps.safety` if you duplicate it in the last step). */
  numberedSteps?: string[];
}

export interface MuscleExercises {
  exercises: Exercise[];
}

export const exerciseData: Record<MuscleGroup, MuscleExercises> = {
  chest: {
    exercises: [
      {
        name: "Bench Press",
        image: "https://static.strengthlevel.com/images/illustrations/bench-press-1000x1000.jpg",
        steps: {
          setup: "Lie flat on a bench with feet planted on the floor. Grip the bar slightly wider than shoulder-width, wrists straight.",
          execution: "Unrack the bar, lower it to mid-chest with controlled tempo, then press up powerfully until arms are extended.",
          safety: "Always use a spotter for heavy sets. Keep your back flat — avoid excessive arching.",
        },
      },
      {
        name: "Incline Dumbbell Press",
        image: "https://static.strengthlevel.com/images/illustrations/incline-dumbbell-bench-press-1000x1000.jpg",
        steps: {
          setup: "Set bench to 30–45° incline. Hold dumbbells at shoulder height with palms facing forward.",
          execution: "Press dumbbells up and slightly inward until arms are extended. Lower slowly to shoulder level.",
          safety: "Don't flare elbows past 75°. Control the negative — don't let the weights drop.",
        },
      },
      {
        name: "Cable Fly",
        image: "https://static.strengthlevel.com/images/illustrations/cable-fly-1000x1000.jpg",
        steps: {
          setup: "Set cables at shoulder height. Stand centered, grab handles with a slight forward lean.",
          execution: "Bring hands together in a wide arc, squeezing chest at the center. Return slowly.",
          safety: "Keep a slight bend in elbows throughout. Don't use momentum — control the movement.",
        },
      },
      {
        name: "Push-Up",
        image: "https://static.strengthlevel.com/images/illustrations/push-ups-1000x1000.jpg",
        steps: {
          setup: "Place hands slightly wider than shoulders, body in a straight line from head to heels.",
          execution: "Lower chest to the floor by bending elbows, then push back up to full extension.",
          safety: "Don't let hips sag or pike up. Keep core braced throughout the movement.",
        },
      },
      {
        name: "Decline Bench Press",
        image: "https://static.strengthlevel.com/images/illustrations/decline-bench-press-1000x1000.jpg",
        steps: {
          setup: "Secure feet on decline bench pads. Grip the bar slightly wider than shoulders, unrack with straight arms.",
          execution: "Lower the bar to lower chest with control, pause briefly, then press back to lockout.",
          safety: "Use a spotter for heavy loads. Don't bounce the bar off your chest.",
        },
      },
      {
        name: "Dumbbell Fly",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-fly-1000x1000.jpg",
        steps: {
          setup: "Lie on a flat bench with dumbbells extended above the chest, slight bend in elbows.",
          execution: "Open arms in a wide arc until you feel a chest stretch, then squeeze back to the top.",
          safety: "Keep the same elbow angle throughout. Use a weight you can control in the stretch.",
        },
      },
      {
        name: "Floor Press",
        image: "https://static.strengthlevel.com/images/illustrations/floor-press-1000x1000.jpg",
        steps: {
          setup: "Lie on the floor, knees bent or legs straight. Hold dumbbells or bar at shoulder level, upper arms on floor.",
          execution: "Press to full extension, pause, then lower until triceps touch the floor without relaxing shoulders.",
          safety: "Great for limiting shoulder range — still keep wrists stacked over elbows.",
        },
      },
      {
        name: "Pike Push-Up",
        image: "https://static.strengthlevel.com/images/illustrations/pike-push-up-1000x1000.jpg",
        steps: {
          setup: "Form an inverted V: hands on floor shoulder-width, hips high, heels lifted.",
          execution: "Bend elbows to lower head toward hands, then push back up keeping hips elevated.",
          safety: "Stop if wrists hurt — use push-up handles. Avoid excessive neck flexion.",
        },
      },
      {
        name: "Smith Machine Bench Press",
        image: "https://static.strengthlevel.com/images/illustrations/bench-press-1000x1000.jpg",
        steps: {
          setup: "Bench centered under Smith bar, feet planted, grip slightly outside shoulders.",
          execution: "Unrack, lower to mid-chest, press up along fixed path, lock out without losing shoulder position.",
          safety: "Set safeties at chest level. Wrists stacked; no bouncing off the chest.",
        },
        numberedSteps: [
          "Set the bench so the bar lines up over mid-chest when arms are extended.",
          "Grip the bar, unrack by rotating wrists, and align elbows under wrists.",
          "Lower with control until the bar hovers just above the chest.",
          "Drive feet into the floor and press to full extension without shrugging.",
        ],
      },
      {
        name: "Pec Deck Fly",
        image: "https://static.strengthlevel.com/images/illustrations/cable-fly-1000x1000.jpg",
        steps: {
          setup: "Seat height so elbows align with machine axis; forearms on pads.",
          execution: "Bring pads together in front of chest, squeeze, return to a comfortable stretch.",
          safety: "Keep head and shoulders back; avoid yanking into end range.",
        },
        numberedSteps: [
          "Adjust seat so elbows sit level with the machine’s pivot.",
          "Sit tall, brace core, and place forearms flush on the pads.",
          "Bring handles together smoothly, pausing at peak chest contraction.",
          "Open with control until you feel a mild stretch, not a sharp pull.",
        ],
      },
      {
        name: "Incline Barbell Bench Press",
        image: "https://static.strengthlevel.com/images/illustrations/incline-dumbbell-bench-press-1000x1000.jpg",
        steps: {
          setup: "Bench 30–45°, bar over upper chest line, feet driving into floor.",
          execution: "Lower to upper chest, press back along the same line, keep shoulder blades pinned.",
          safety: "Use a spotter for heavy sets; avoid flaring elbows excessively.",
        },
        numberedSteps: [
          "Set incline and rack height so you can unrack without losing tight upper back.",
          "Pull shoulder blades down and together before lifting off.",
          "Touch the bar lightly to the upper chest, elbows angled ~45° from torso.",
          "Press up and slightly back toward the rack to finish over shoulders.",
        ],
      },
    ],
  },
  abs: {
    exercises: [
      {
        name: "Hanging Leg Raise",
        image: "https://static.strengthlevel.com/images/illustrations/hanging-leg-raise-1000x1000.jpg",
        steps: {
          setup: "Hang from a pull-up bar with an overhand grip, arms fully extended, shoulders engaged.",
          execution: "Raise both legs together until they're parallel to the floor, pause, then lower slowly.",
          safety: "Avoid swinging. If too difficult, start with bent-knee raises to build up strength.",
        },
      },
      {
        name: "Cable Crunch",
        image: "https://static.strengthlevel.com/images/illustrations/cable-crunch-1000x1000.jpg",
        steps: {
          setup: "Kneel below a high pulley with rope attachment. Hold rope beside your head.",
          execution: "Crunch downward by flexing your spine, bringing elbows toward knees. Return with control.",
          safety: "Move through your spine, not your hips. Keep hips stationary throughout.",
        },
      },
      {
        name: "Plank",
        image: "https://static.strengthlevel.com/images/illustrations/front-plank-1000x1000.jpg",
        steps: {
          setup: "Place forearms on the floor, elbows under shoulders. Extend legs behind, toes on floor.",
          execution: "Hold a rigid straight line from head to heels. Breathe steadily and brace your core.",
          safety: "Don't let hips sag or rise. Stop if lower back pain develops.",
        },
      },
      {
        name: "Bicycle Crunch",
        image: "https://static.strengthlevel.com/images/illustrations/bicycle-crunch-1000x1000.jpg",
        steps: {
          setup: "Lie on your back, hands lightly behind head, knees bent at 90° in tabletop.",
          execution: "Rotate elbow to opposite knee while extending the other leg, alternate sides in a pedaling rhythm.",
          safety: "Don't pull on the neck — let hands support the head only. Move with control.",
        },
      },
      {
        name: "Ab Wheel Rollout",
        image: "https://static.strengthlevel.com/images/illustrations/ab-wheel-rollout-1000x1000.jpg",
        steps: {
          setup: "Kneel holding an ab wheel, shoulders over the wheel, core braced.",
          execution: "Roll forward until body is nearly straight, then use abs to pull back to start without sagging hips.",
          safety: "Limit range if lower back arches. Build depth gradually.",
        },
      },
      {
        name: "Russian Twist",
        image: "https://static.strengthlevel.com/images/illustrations/russian-twist-1000x1000.jpg",
        steps: {
          setup: "Sit with knees bent, lean back slightly, feet off floor or heels down for stability.",
          execution: "Rotate torso side to side, touching the weight or hands near each hip.",
          safety: "Keep chest tall. Reduce lean if you feel lumbar strain.",
        },
      },
      {
        name: "Toes to Bar",
        image: "https://static.strengthlevel.com/images/illustrations/toes-to-bar-1000x1000.jpg",
        steps: {
          setup: "Hang from a bar with full grip, shoulders engaged away from ears.",
          execution: "Posterior pelvic tilt, lift legs until toes touch the bar (or as high as form allows), lower with control.",
          safety: "Avoid excessive swinging. Scale to hanging knee raises if needed.",
        },
      },
      {
        name: "Decline Sit-Up",
        image: "https://static.strengthlevel.com/images/illustrations/bicycle-crunch-1000x1000.jpg",
        steps: {
          setup: "Hook feet on decline pad, lie back with hands across chest or light weight at chest.",
          execution: "Curl torso up toward thighs, exhale at top, lower with control.",
          safety: "Avoid pulling on neck. Reduce angle if lumbar discomfort appears.",
        },
        numberedSteps: [
          "Secure feet and set decline to a mild angle to start.",
          "Cross arms or hold a plate at chest — avoid hands behind head pulling the neck.",
          "Lift shoulder blades off the bench using the abs, not momentum.",
          "Lower slowly for a full two-count before the next rep.",
        ],
      },
      {
        name: "Captain's Chair Leg Raise",
        image: "https://static.strengthlevel.com/images/illustrations/hanging-leg-raise-1000x1000.jpg",
        steps: {
          setup: "Forearms on pads, back against support, legs hanging.",
          execution: "Lift knees toward chest with posterior pelvic tilt, lower without swinging.",
          safety: "Keep shoulders relaxed; stop if grip fails or you feel sharp hip flexor pain.",
        },
        numberedSteps: [
          "Step into the station and place forearms firmly on the pads.",
          "Press lower back gently into the pad and pack shoulders down.",
          "Raise knees toward chest in a controlled arc.",
          "Lower legs until hips are stable again without swinging.",
        ],
      },
      {
        name: "Woodchopper (Cable)",
        image: "https://static.strengthlevel.com/images/illustrations/russian-twist-1000x1000.jpg",
        steps: {
          setup: "Cable high or low; stand sideways, arms extended toward stack.",
          execution: "Rotate torso diagonally across the body, controlling the return.",
          safety: "Pivot feet and hips; keep spine neutral — rotate from hips/torso, not neck.",
        },
        numberedSteps: [
          "Set the handle height and stand in a wide, athletic stance.",
          "Grip with both hands and arms nearly straight toward the pulley.",
          "Brace core and pull diagonally across the body, finishing with hips squared.",
          "Resist the stack on the return — no slack snapping into the shoulder.",
        ],
      },
    ],
  },
  biceps: {
    exercises: [
      {
        name: "Barbell Curl",
        image: "https://static.strengthlevel.com/images/illustrations/barbell-curl-1000x1000.jpg",
        steps: {
          setup: "Stand tall with feet hip-width apart. Hold a barbell with an underhand grip, arms at your sides.",
          execution: "Curl the weight up by flexing at the elbows. Squeeze at the top, then lower under control.",
          safety: "Don't swing the weight. Keep elbows pinned to your sides throughout the movement.",
        },
      },
      {
        name: "Hammer Curl",
        image: "https://static.strengthlevel.com/images/illustrations/hammer-curl-1000x1000.jpg",
        steps: {
          setup: "Stand with dumbbells at your sides, palms facing your body (neutral grip).",
          execution: "Curl both dumbbells up keeping the neutral grip. Squeeze at top, lower slowly.",
          safety: "Don't rock your body. Keep upper arms stationary — only forearms should move.",
        },
      },
      {
        name: "Incline Dumbbell Curl",
        image: "https://static.strengthlevel.com/images/illustrations/incline-dumbbell-curl-1000x1000.jpg",
        steps: {
          setup: "Sit on a bench set to 45°. Let arms hang straight down with dumbbells, palms forward.",
          execution: "Curl the weights up without moving upper arms. Squeeze biceps, then lower with control.",
          safety: "The incline stretches the long head — use lighter weight than standing curls.",
        },
      },
      {
        name: "Preacher Curl",
        image: "https://static.strengthlevel.com/images/illustrations/preacher-curl-1000x1000.jpg",
        steps: {
          setup: "Rest upper arms on the preacher pad, chest tall, grip bar or dumbbells with underhand grip.",
          execution: "Curl toward shoulders, squeeze at the top, lower slowly to full elbow extension.",
          safety: "Don't hyperextend elbows at the bottom. Keep shoulders relaxed on the pad.",
        },
      },
      {
        name: "EZ-Bar Curl",
        image: "https://static.strengthlevel.com/images/illustrations/ez-bar-curl-1000x1000.jpg",
        steps: {
          setup: "Stand with EZ-bar at thighs, medium grip on angled sections, elbows at sides.",
          execution: "Curl the bar without swinging, pause at peak contraction, lower for a 2–3 count.",
          safety: "Neutral wrist angle reduces strain — avoid excessive backward lean.",
        },
      },
      {
        name: "Spider Curl",
        image: "https://static.strengthlevel.com/images/illustrations/spider-curl-1000x1000.jpg",
        steps: {
          setup: "Lie chest-down on an incline bench set steep, arms hanging straight with dumbbells.",
          execution: "Curl weights toward shoulders without moving upper arms from vertical.",
          safety: "Use lighter weight; strict form targets short head. Control the negative.",
        },
      },
      {
        name: "Concentration Curl",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-concentration-curl-1000x1000.jpg",
        steps: {
          setup: "Sit on bench edge, elbow braced inside same-side knee, dumbbell hanging.",
          execution: "Curl dumbbell toward shoulder in a slow arc, squeeze, lower until arm nearly straight.",
          safety: "Keep back flat. Avoid twisting torso to assist the lift.",
        },
      },
      {
        name: "Cable Curl",
        image: "https://static.strengthlevel.com/images/illustrations/barbell-curl-1000x1000.jpg",
        steps: {
          setup: "Stand close to low pulley, bar or EZ attachment, elbows at sides.",
          execution: "Curl toward shoulders keeping upper arms fixed, squeeze, resist the stack on the way down.",
          safety: "Don't lean back; lighten weight if you need to swing.",
        },
        numberedSteps: [
          "Attach a straight or EZ bar to the low pulley and grasp with underhand grip.",
          "Pin elbows to your sides and stand tall with core braced.",
          "Flex elbows to bring the bar toward shoulders without letting elbows drift forward.",
          "Lower slowly until arms are nearly straight while maintaining tension.",
        ],
      },
      {
        name: "Drag Curl",
        image: "https://static.strengthlevel.com/images/illustrations/hammer-curl-1000x1000.jpg",
        steps: {
          setup: "Barbell at thighs, narrow to shoulder grip, shoulders down.",
          execution: "Pull elbows back as you curl the bar up the front of your torso.",
          safety: "Use moderate weight; avoid craning the neck forward.",
        },
        numberedSteps: [
          "Hold the bar against your thighs with soft knees and ribs down.",
          "Initiate by driving elbows behind the body, not just bending them.",
          "Keep the bar in contact with the front of your shirt as it rises.",
          "Squeeze biceps at the top, then reverse with the same bar path.",
        ],
      },
      {
        name: "Zottman Curl",
        image: "https://static.strengthlevel.com/images/illustrations/incline-dumbbell-curl-1000x1000.jpg",
        steps: {
          setup: "Dumbbells at sides, palms forward.",
          execution: "Curl with supination, rotate to palms-down at top, lower slowly with pronated grip.",
          safety: "Control the eccentric — that's the overload phase for brachialis.",
        },
        numberedSteps: [
          "Start with dumbbells at your sides, palms facing forward.",
          "Curl up with a normal supinated curl until shoulders are still.",
          "At the top, rotate wrists so palms face down.",
          "Lower slowly for three seconds with the pronated grip.",
        ],
      },
    ],
  },
  triceps: {
    exercises: [
      {
        name: "Tricep Pushdown",
        image: "https://static.strengthlevel.com/images/illustrations/tricep-pushdown-1000x1000.jpg",
        steps: {
          setup: "Stand at a cable machine with a straight or V-bar at high pulley. Grip with overhand.",
          execution: "Push the bar down by extending elbows until arms are straight. Return slowly.",
          safety: "Keep elbows locked at your sides. Don't lean forward to use body weight.",
        },
      },
      {
        name: "Overhead Tricep Extension",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-tricep-extension-1000x1000.jpg",
        steps: {
          setup: "Hold a dumbbell overhead with both hands, arms extended, elbows close to ears.",
          execution: "Lower the weight behind your head by bending elbows. Extend back up to start.",
          safety: "Keep elbows pointed forward, not flaring out. Use controlled tempo throughout.",
        },
      },
      {
        name: "Close-Grip Bench Press",
        image: "https://static.strengthlevel.com/images/illustrations/close-grip-bench-press-1000x1000.jpg",
        steps: {
          setup: "Lie on bench, grip barbell with hands shoulder-width apart or slightly narrower.",
          execution: "Lower bar to lower chest, keeping elbows close to body. Press back up.",
          safety: "Don't go too narrow — shoulder-width is sufficient. Use a spotter for heavy sets.",
        },
      },
      {
        name: "Lying Tricep Extension",
        image: "https://static.strengthlevel.com/images/illustrations/lying-tricep-extension-1000x1000.jpg",
        steps: {
          setup: "Lie on bench, hold bar or dumbbells extended over chest, arms vertical.",
          execution: "Hinge at elbows to lower weight toward forehead or crown, extend back to start.",
          safety: "Keep elbows pointing toward ceiling. Use moderate weight to protect elbows.",
        },
      },
      {
        name: "JM Press",
        image: "https://static.strengthlevel.com/images/illustrations/jm-press-1000x1000.jpg",
        steps: {
          setup: "Lie on bench with close-to-moderate grip on bar, elbows flared slightly out.",
          execution: "Lower bar toward upper chest/neck line, then press up in a hybrid press-extension path.",
          safety: "Advanced lift — start light. Stop if wrists or elbows ache.",
        },
      },
      {
        name: "Cable Overhead Extension",
        image: "https://static.strengthlevel.com/images/illustrations/cable-overhead-tricep-extension-1000x1000.jpg",
        steps: {
          setup: "Face away from high cable, rope behind head, elbows bent next to ears.",
          execution: "Extend elbows forward and up until arms straight, return with control.",
          safety: "Keep ribs down — don't arch low back excessively.",
        },
      },
      {
        name: "Bench Dips",
        image: "https://static.strengthlevel.com/images/illustrations/bench-dips-1000x1000.jpg",
        steps: {
          setup: "Hands on bench behind you, legs extended or bent, hips off edge.",
          execution: "Lower body by bending elbows to ~90°, press up without locking elbows harshly.",
          safety: "Don't shrug shoulders to ears. For intensity, elevate feet on second bench.",
        },
      },
      {
        name: "Diamond Push-Up",
        image: "https://static.strengthlevel.com/images/illustrations/push-ups-1000x1000.jpg",
        steps: {
          setup: "Hands together forming a diamond under chest, body rigid plank.",
          execution: "Lower chest toward hands, press up locking triceps at top softly.",
          safety: "If wrists hurt, use handles or perform on fists with neutral wrists.",
        },
        numberedSteps: [
          "Form a straight line from head to heels with hands under the sternum.",
          "Touch thumbs and index fingers to make a diamond shape.",
          "Lower until chest is close to hands without flaring elbows straight out.",
          "Press the floor away and finish with triceps engaged, not locked hyperextended.",
        ],
      },
      {
        name: "Single-Arm Cable Pushdown",
        image: "https://static.strengthlevel.com/images/illustrations/tricep-pushdown-1000x1000.jpg",
        steps: {
          setup: "Stand sideways to high cable, single handle, elbow pinned to side.",
          execution: "Extend elbow fully, slight shoulder extension at bottom, control return.",
          safety: "Keep torso upright — don't rotate to cheat.",
        },
        numberedSteps: [
          "Clip a D-handle to the high pulley and stand with a slight stagger stance.",
          "Pin your elbow to your ribs and stack wrist under elbow.",
          "Extend the forearm until the arm is straight beside the body.",
          "Return until forearm is just past 90° without drifting the elbow forward.",
        ],
      },
      {
        name: "Tate Press",
        image: "https://static.strengthlevel.com/images/illustrations/lying-tricep-extension-1000x1000.jpg",
        steps: {
          setup: "Lie on bench, dumbbells together over chest with elbows flared wide.",
          execution: "Flex and extend elbows while keeping bells in contact, targeting long head.",
          safety: "Use light dumbbells first — elbow stress if too heavy.",
        },
        numberedSteps: [
          "Lie back with dumbbells touching over the chest and palms facing feet.",
          "Flare elbows out to the sides while keeping the heads of the dumbbells together.",
          "Bend elbows to lower the weights toward the chest without separating the bells.",
          "Extend elbows to return to the start under control.",
        ],
      },
    ],
  },
  quads: {
    exercises: [
      {
        name: "Barbell Squat",
        image: "https://static.strengthlevel.com/images/illustrations/squat-1000x1000.jpg",
        steps: {
          setup: "Position the bar on your upper traps. Feet shoulder-width apart, toes slightly turned out.",
          execution: "Push hips back and bend knees to descend until thighs are parallel, then drive up through heels.",
          safety: "Keep knees tracking over toes. Don't let your chest cave forward — brace your core.",
        },
      },
      {
        name: "Leg Press",
        image: "https://static.strengthlevel.com/images/illustrations/leg-press-1000x1000.jpg",
        steps: {
          setup: "Sit in the leg press machine, feet shoulder-width on the platform, back flat against pad.",
          execution: "Release safety, lower platform by bending knees to 90°. Press back up without locking knees.",
          safety: "Don't let your lower back round off the pad. Never fully lock out knees at the top.",
        },
      },
      {
        name: "Bulgarian Split Squat",
        image: "https://static.strengthlevel.com/images/illustrations/bulgarian-split-squat-1000x1000.jpg",
        steps: {
          setup: "Stand 2 feet in front of a bench. Place rear foot on the bench, laces down.",
          execution: "Lower until front thigh is parallel to floor. Drive through front heel to return.",
          safety: "Keep front knee behind toes. Hold dumbbells for added resistance once bodyweight is easy.",
        },
      },
      {
        name: "Leg Extension",
        image: "https://static.strengthlevel.com/images/illustrations/leg-extension-1000x1000.jpg",
        steps: {
          setup: "Sit in the machine, pad resting on lower shins. Adjust back support so knees align with pivot.",
          execution: "Extend legs until straight, squeezing quads at top. Lower slowly with control.",
          safety: "Don't use excessive weight. Control the negative — never let the weight slam down.",
        },
      },
      {
        name: "Front Squat",
        image: "https://static.strengthlevel.com/images/illustrations/front-squat-1000x1000.jpg",
        steps: {
          setup: "Bar rests on front delts, elbows high, feet shoulder-width, toes slightly out.",
          execution: "Squat down keeping torso upright, depth where you can maintain form, drive up through mid-foot.",
          safety: "Wrists/elbows must stay high. Reduce weight if you collapse forward.",
        },
      },
      {
        name: "Hack Squat",
        image: "https://static.strengthlevel.com/images/illustrations/hack-squat-1000x1000.jpg",
        steps: {
          setup: "Back and shoulders fixed on pad, feet mid-platform, stance comfortable.",
          execution: "Lower until thighs reach parallel or slightly below, then press platform up without locking knees.",
          safety: "Keep lower back glued to pad. Don't let knees cave inward.",
        },
      },
      {
        name: "Goblet Squat",
        image: "https://static.strengthlevel.com/images/illustrations/goblet-squat-1000x1000.jpg",
        steps: {
          setup: "Hold dumbbell or kettlebell at chest vertically, elbows pointing down.",
          execution: "Squat between hips, elbows track inside knees, stand tall squeezing glutes.",
          safety: "Great for learning depth — stop if heels lift; widen stance or elevate heels slightly.",
        },
      },
      {
        name: "Walking Lunge",
        image: "https://static.strengthlevel.com/images/illustrations/lunge-1000x1000.jpg",
        steps: {
          setup: "Stand tall, optional dumbbells at sides, step forward into a long stride.",
          execution: "Lower back knee toward floor, front thigh parallel, push through front heel to step next rep.",
          safety: "Keep front knee stacked over ankle. Clear space for path of travel.",
        },
      },
      {
        name: "Sissy Squat",
        image: "https://static.strengthlevel.com/images/illustrations/squat-1000x1000.jpg",
        steps: {
          setup: "Hold a post or rack for balance, heels on a wedge or plate optional.",
          execution: "Lean back from knees while keeping hips extended, lowering until thighs burn, then drive knees forward to stand.",
          safety: "Not for acute knee pain — reduce range or skip. Keep ribs down.",
        },
        numberedSteps: [
          "Face a rack post and hold it lightly for balance, feet hip-width.",
          "Rise onto toes or use a small wedge under heels if ankles are tight.",
          "Let knees travel forward as you lean the torso back in one line from knees to shoulders.",
          "Pull with quads to return upright without collapsing at the hips first.",
        ],
      },
      {
        name: "Cyclist Squat",
        image: "https://static.strengthlevel.com/images/illustrations/front-squat-1000x1000.jpg",
        steps: {
          setup: "Heels elevated on plates, narrow stance, hold dumbbell or kettlebell goblet style.",
          execution: "Squat straight down keeping torso upright, knees forward over toes, stand by pushing the floor away.",
          safety: "Elevate only as much as ankles allow — avoid painful knee shear.",
        },
        numberedSteps: [
          "Set two plates or a slant board under heels with a close stance.",
          "Hold a single dumbbell vertically at the chest.",
          "Descend as deep as you can with an upright spine and full foot contact on the plates.",
          "Drive up evenly through mid-foot without letting knees collapse inward.",
        ],
      },
      {
        name: "Wall Sit",
        image: "https://static.strengthlevel.com/images/illustrations/leg-press-1000x1000.jpg",
        steps: {
          setup: "Back flat on wall, feet out so knees reach 90° when slid down.",
          execution: "Hold the seated position, breathing steadily, until time target.",
          safety: "Stop if knees or back ache — slide higher to reduce depth.",
        },
        numberedSteps: [
          "Lean back until shoulders and glutes touch the wall.",
          "Walk feet forward until thighs can reach parallel to the floor.",
          "Slide down until knees are bent at 90° and knees track over toes.",
          "Hold rigid posture — no hands on thighs — for the prescribed time.",
        ],
      },
    ],
  },
  back: {
    exercises: [
      {
        name: "Bent-Over Row",
        image: "https://static.strengthlevel.com/images/illustrations/bent-over-row-1000x1000.jpg",
        steps: {
          setup: "Hinge at the hips holding a barbell, back flat, knees slightly bent.",
          execution: "Pull the bar toward your lower chest, squeezing shoulder blades together, then lower with control.",
          safety: "Keep your spine neutral. Don't round your lower back — reduce weight if form breaks down.",
        },
      },
      {
        name: "Lat Pulldown",
        image: "https://static.strengthlevel.com/images/illustrations/lat-pulldown-1000x1000.jpg",
        steps: {
          setup: "Sit at the pulldown machine, grip the wide bar with overhand grip, thighs secured under pads.",
          execution: "Pull bar to upper chest, leading with elbows. Squeeze lats at bottom, return slowly.",
          safety: "Don't lean too far back. Avoid pulling behind the neck — it stresses the shoulders.",
        },
      },
      {
        name: "Seated Cable Row",
        image: "https://static.strengthlevel.com/images/illustrations/seated-cable-row-1000x1000.jpg",
        steps: {
          setup: "Sit with feet on platform, knees slightly bent. Grab V-handle with both hands.",
          execution: "Pull handle to your lower chest, retracting shoulder blades. Extend arms slowly to return.",
          safety: "Keep torso upright — don't swing back and forth. Maintain neutral spine throughout.",
        },
      },
      {
        name: "Deadlift",
        image: "https://static.strengthlevel.com/images/illustrations/deadlift-1000x1000.jpg",
        steps: {
          setup: "Stand with feet hip-width, bar over mid-foot. Grip bar just outside knees, back flat.",
          execution: "Drive through heels, extending hips and knees simultaneously. Stand tall, then reverse.",
          safety: "Never round your lower back. Keep the bar close to your body throughout the lift.",
        },
      },
      {
        name: "T-Bar Row",
        image: "https://static.strengthlevel.com/images/illustrations/t-bar-row-1000x1000.jpg",
        steps: {
          setup: "Straddle bar or use landmine handle, hinge hips, chest up, neutral spine.",
          execution: "Row handle to sternum, squeeze shoulder blades, lower with control.",
          safety: "Don't jerk with legs — torso angle stays steady.",
        },
      },
      {
        name: "Machine Row",
        image: "https://static.strengthlevel.com/images/illustrations/machine-row-1000x1000.jpg",
        steps: {
          setup: "Adjust seat so handles align with lower chest, feet braced, chest lifted.",
          execution: "Pull handles back leading with elbows, pause, return slowly to full stretch.",
          safety: "Avoid excessive backward lean; keep neck neutral.",
        },
      },
      {
        name: "Pull-Up",
        image: "https://static.strengthlevel.com/images/illustrations/pull-ups-1000x1000.jpg",
        steps: {
          setup: "Hang from bar overhand, full grip, shoulders slightly packed.",
          execution: "Pull chest toward bar until chin clears or close, lower with control to dead hang.",
          safety: "Use bands or assisted machine if form breaks. No kipping for strict strength focus.",
        },
      },
      {
        name: "Pendlay Row",
        image: "https://static.strengthlevel.com/images/illustrations/pendlay-row-1000x1000.jpg",
        steps: {
          setup: "Bar on floor each rep, parallel torso to floor, wide grip optional.",
          execution: "Explosively row bar to lower ribs, lower to floor, reset tension without bouncing hips.",
          safety: "Requires strong hinge pattern — keep back flat; reduce weight if rounding occurs.",
        },
      },
      {
        name: "One-Arm Dumbbell Row",
        image: "https://static.strengthlevel.com/images/illustrations/bent-over-row-1000x1000.jpg",
        steps: {
          setup: "Hand and knee on bench, other foot out, dumbbell hanging straight down.",
          execution: "Row elbow along the rib cage, pause at top, stretch at bottom.",
          safety: "Keep spine neutral — don't rotate open to cheat.",
        },
        numberedSteps: [
          "Plant one knee and hand on the bench with a flat back.",
          "Let the dumbbell hang directly under the working shoulder.",
          "Row the weight toward the hip pocket, not straight up to the armpit.",
          "Lower fully to feel the lat stretch before the next pull.",
        ],
      },
      {
        name: "Straight-Arm Pulldown",
        image: "https://static.strengthlevel.com/images/illustrations/lat-pulldown-1000x1000.jpg",
        steps: {
          setup: "Stand facing high cable with rope or bar, slight hip hinge, arms extended overhead.",
          execution: "Pull handle to thighs with straight arms, lats doing the work, return overhead with control.",
          safety: "Light-to-moderate weight — it's an isolation move for lats.",
        },
        numberedSteps: [
          "Set a straight bar or rope on the high pulley and grasp with overhand grip.",
          "Step back until arms angle slightly in front of the ears.",
          "Initiate by depressing shoulder blades, then sweep the bar down to the thighs.",
          "Raise slowly until arms are beside ears again without shrugging.",
        ],
      },
      {
        name: "Chest-Supported Row",
        image: "https://static.strengthlevel.com/images/illustrations/seated-cable-row-1000x1000.jpg",
        steps: {
          setup: "Lie chest-down on incline bench, dumbbells hanging.",
          execution: "Row weights toward hips, squeeze mid-back, avoid excessive lower-back extension.",
          safety: "Set bench so arms hang without hitting the floor.",
        },
        numberedSteps: [
          "Set an incline bench to ~30° and lie chest-down with feet on the floor.",
          "Let dumbbells hang straight down with neutral wrists.",
          "Pull elbows back toward hips, squeezing shoulder blades together.",
          "Lower until arms are long without relaxing shoulders out of the socket.",
        ],
      },
    ],
  },
  shoulders: {
    exercises: [
      {
        name: "Overhead Press",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/25/How_to_do_an_Overhead_Press.jpg",
        steps: {
          setup: "Stand with feet hip-width apart. Hold barbell at shoulder height with overhand grip.",
          execution: "Press the bar overhead until arms are locked out, then lower back to shoulders.",
          safety: "Brace your core to protect your lower back. Don't lean back excessively.",
        },
      },
      {
        name: "Lateral Raise",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-lateral-raise-1000x1000.jpg",
        steps: {
          setup: "Stand with dumbbells at your sides, slight bend in elbows, palms facing in.",
          execution: "Raise arms out to the sides until parallel with floor. Lower slowly.",
          safety: "Don't swing or use momentum. Lead with elbows, not hands. Use lighter weight for control.",
        },
      },
      {
        name: "Face Pull",
        image: "https://static.strengthlevel.com/images/illustrations/face-pull-1000x1000.jpg",
        steps: {
          setup: "Set cable at face height with rope attachment. Step back to create tension.",
          execution: "Pull rope toward your face, flaring elbows high. Squeeze rear delts, return slowly.",
          safety: "Keep core tight. Don't jerk the weight — slow, controlled reps target rear delts best.",
        },
      },
      {
        name: "Arnold Press",
        image: "https://static.strengthlevel.com/images/illustrations/arnold-press-1000x1000.jpg",
        steps: {
          setup: "Sit on a bench with back support. Hold dumbbells at shoulder height, palms facing you.",
          execution: "Rotate palms outward as you press overhead. Reverse the rotation as you lower.",
          safety: "Use lighter weight than standard press. The rotation adds shoulder stress — control it.",
        },
      },
      {
        name: "Dumbbell Front Raise",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-front-raise-1000x1000.jpg",
        steps: {
          setup: "Stand with dumbbells in front of thighs, palms facing back or neutral.",
          execution: "Raise one or both arms to shoulder height with slight elbow bend, lower slowly.",
          safety: "Avoid swinging — use tempo. Stop if you feel sharp shoulder pain.",
        },
      },
      {
        name: "Reverse Fly",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-reverse-fly-1000x1000.jpg",
        steps: {
          setup: "Hinge forward, dumbbells hanging under chest, soft knees.",
          execution: "Open arms to the sides with slight elbow bend, squeeze rear delts, return with control.",
          safety: "Keep neck neutral. Use light weight for strict rear-delt focus.",
        },
      },
      {
        name: "Cable Lateral Raise",
        image: "https://static.strengthlevel.com/images/illustrations/cable-lateral-raise-1000x1000.jpg",
        steps: {
          setup: "Stand sideways to low cable, handle in outside hand, slight lean away optional.",
          execution: "Raise arm to shoulder height leading with elbow, lower slowly resisting pull.",
          safety: "Don't shrug trap excessively. Keep wrist neutral.",
        },
      },
      {
        name: "Upright Row",
        image: "https://static.strengthlevel.com/images/illustrations/upright-row-1000x1000.jpg",
        steps: {
          setup: "Hold bar or dumbbells at thighs with narrow-to-shoulder grip.",
          execution: "Pull elbows high and wide toward chin level, lower along the same path.",
          safety: "If shoulders impinge, use wider grip or reduce range. Avoid excessive forward head.",
        },
      },
      {
        name: "Y-Raise",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-lateral-raise-1000x1000.jpg",
        steps: {
          setup: "Chest-supported on incline bench or hinge forward, light dumbbells hanging.",
          execution: "Raise arms in a Y path with thumbs leading, pause, lower slowly.",
          safety: "Very light weight — rear delts and lower traps, not traps shrugging.",
        },
        numberedSteps: [
          "Set a bench incline or hinge so torso is near parallel to the floor.",
          "Start with arms hanging and thumbs pointing toward each other.",
          "Lift arms overhead in a Y while rotating thumbs toward the ceiling.",
          "Lower with control to the full hang without rounding the upper back.",
        ],
      },
      {
        name: "Bradford Press",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/25/How_to_do_an_Overhead_Press.jpg",
        steps: {
          setup: "Barbell at shoulder height in rack, grip just outside shoulders.",
          execution: "Press forward, lower behind head, press up, return to front — continuous motion.",
          safety: "Use empty bar first; stop if shoulders feel pinched.",
        },
        numberedSteps: [
          "Unrack the bar to the front rack with elbows under wrists.",
          "Press slightly forward and up to clear the face, then lower behind the head.",
          "Press from the back position to full extension overhead.",
          "Lower to the front rack to complete one full cycle.",
        ],
      },
      {
        name: "Bus Driver (Plate Rotation)",
        image: "https://static.strengthlevel.com/images/illustrations/dumbbell-front-raise-1000x1000.jpg",
        steps: {
          setup: "Hold light plate at chest with arms extended, elbows soft.",
          execution: "Rotate plate like a steering wheel left and right with control.",
          safety: "Keep ribs down — don't arch the low back to hold the plate.",
        },
        numberedSteps: [
          "Grasp a weight plate at 9 and 3 o'clock with arms extended forward.",
          "Brace your core and keep shoulder blades gently pinned.",
          "Turn the plate slowly to one side without shrugging.",
          "Reverse to the other side for the same tempo and repeat.",
        ],
      },
    ],
  },
  glutes: {
    exercises: [
      {
        name: "Hip Thrust",
        image: "https://static.strengthlevel.com/images/illustrations/hip-thrust-1000x1000.jpg",
        steps: {
          setup: "Sit on the floor with upper back against a bench. Roll barbell over hips, feet flat.",
          execution: "Drive hips up by squeezing glutes until body forms a straight line. Lower with control.",
          safety: "Don't hyperextend at the top. Keep chin tucked to maintain neutral spine.",
        },
      },
      {
        name: "Romanian Deadlift",
        image: "https://static.strengthlevel.com/images/illustrations/romanian-deadlift-1000x1000.jpg",
        steps: {
          setup: "Stand tall holding a barbell at hip height, feet hip-width, slight knee bend.",
          execution: "Hinge at hips pushing them back. Lower bar along thighs until you feel hamstring stretch. Return.",
          safety: "Keep the bar close to your legs. Don't round your back — stop before form breaks.",
        },
      },
      {
        name: "Glute Bridge",
        image: "https://static.strengthlevel.com/images/illustrations/glute-bridge-1000x1000.jpg",
        steps: {
          setup: "Lie on your back, knees bent, feet flat on floor hip-width apart.",
          execution: "Push through heels and squeeze glutes to lift hips. Hold at top, lower slowly.",
          safety: "Don't push through your lower back. Focus on glute contraction at the top.",
        },
      },
      {
        name: "Cable Glute Kickback",
        image: "https://static.strengthlevel.com/images/illustrations/cable-kickback-1000x1000.jpg",
        steps: {
          setup: "Attach ankle cuff to low cable, face machine, slight forward lean, support handle.",
          execution: "Kick working leg back and slightly up, squeeze glute, return without touching floor.",
          safety: "Keep spine neutral — don't hyperextend low back. Stand tall through core.",
        },
      },
      {
        name: "Kettlebell Swing",
        image: "https://static.strengthlevel.com/images/illustrations/kettlebell-swing-1000x1000.jpg",
        steps: {
          setup: "Feet wider than hips, kettlebell between legs, hinge grip on handle.",
          execution: "Hike bell back, then drive hips forward to float bell to chest height with relaxed arms.",
          safety: "Power comes from hips, not shoulders. Stop if you round your back.",
        },
      },
      {
        name: "Step-Up",
        image: "https://static.strengthlevel.com/images/illustrations/step-up-1000x1000.jpg",
        steps: {
          setup: "Place full foot on box or bench, other foot hanging, optional dumbbells.",
          execution: "Drive through top foot to stand on box, control lower until back foot taps floor.",
          safety: "Box height should allow knee tracking without knee caving. Use handrail if needed.",
        },
      },
      {
        name: "Sumo Deadlift",
        image: "https://static.strengthlevel.com/images/illustrations/sumo-deadlift-1000x1000.jpg",
        steps: {
          setup: "Wide stance, toes out, grip bar inside knees, hips low chest up.",
          execution: "Push floor away, extend knees and hips together, lock out tall, reverse with flat back.",
          safety: "Keep bar close. If hips shoot up first, reduce weight and drill positions.",
        },
      },
      {
        name: "B-Stance Romanian Deadlift",
        image: "https://static.strengthlevel.com/images/illustrations/romanian-deadlift-1000x1000.jpg",
        steps: {
          setup: "Stagger stance, back toe on floor for balance, most load on front leg.",
          execution: "Hinge on front leg like an RDL, feel stretch in front hamstring, drive hips forward.",
          safety: "Keep hips square — don't rotate open toward the heavy side.",
        },
        numberedSteps: [
          "Set one foot forward and the other back with just the back toe touching for balance.",
          "Shift ~80% of weight onto the front heel.",
          "Push hips back while sliding the dumbbells down the front leg.",
          "Stand tall by squeezing the glute of the front leg without snapping the knee.",
        ],
      },
      {
        name: "Frog Pump",
        image: "https://static.strengthlevel.com/images/illustrations/glute-bridge-1000x1000.jpg",
        steps: {
          setup: "Lie on back, soles of feet together, knees fall out to sides.",
          execution: "Bridge hips up by squeezing glutes, small range, high reps.",
          safety: "Pad under shoulders if needed; avoid cranking the neck.",
        },
        numberedSteps: [
          "Lie on your back and bring soles together so knees open wide.",
          "Scoot heels close to the glutes without letting low back overarch.",
          "Lift hips by contracting glutes, not by pushing through the low back.",
          "Pulse at the top for short ranges to keep tension on the glutes.",
        ],
      },
      {
        name: "Lateral Band Walk",
        image: "https://static.strengthlevel.com/images/illustrations/cable-kickback-1000x1000.jpg",
        steps: {
          setup: "Mini band around ankles or just below knees, athletic stance.",
          execution: "Step sideways keeping tension on the band, feet parallel, repeat both directions.",
          safety: "Don't let knees cave inward — push knees out against the band.",
        },
        numberedSteps: [
          "Place a loop band just above the ankles or below the knees.",
          "Sink into a quarter squat with weight on mid-feet.",
          "Step right with the right foot, then follow with the left without dragging.",
          "After reps, reverse direction to train both hips evenly.",
        ],
      },
    ],
  },
  hamstrings: {
    exercises: [
      {
        name: "Lying Leg Curl",
        image: "https://static.strengthlevel.com/images/illustrations/lying-leg-curl-1000x1000.jpg",
        steps: {
          setup: "Lie face down on the leg curl machine. Adjust pad to sit just above your heels.",
          execution: "Curl your heels toward your glutes by bending knees. Squeeze, then lower slowly.",
          safety: "Don't lift your hips off the pad. Use a controlled tempo — no jerking.",
        },
      },
      {
        name: "Stiff-Leg Deadlift",
        image: "https://static.strengthlevel.com/images/illustrations/stiff-leg-deadlift-1000x1000.jpg",
        steps: {
          setup: "Hold barbell at hip height, feet hip-width apart, legs nearly straight.",
          execution: "Hinge forward from hips lowering bar toward floor. Feel the hamstring stretch, then return.",
          safety: "Keep only a very slight knee bend. Stop when you feel a deep stretch — don't round.",
        },
      },
      {
        name: "Nordic Hamstring Curl",
        image: "https://static.strengthlevel.com/images/illustrations/nordic-hamstring-curl-1000x1000.jpg",
        steps: {
          setup: "Kneel on a pad, have a partner hold your ankles or lock them under a bar.",
          execution: "Slowly lower your body forward, resisting with hamstrings. Push off floor to return if needed.",
          safety: "This is an advanced exercise. Start with partial range of motion and build up gradually.",
        },
      },
      {
        name: "Good Morning",
        image: "https://static.strengthlevel.com/images/illustrations/good-morning-1000x1000.jpg",
        steps: {
          setup: "Bar on upper back as squat, feet hip-width, slight knee bend maintained.",
          execution: "Hinge hips back until torso is near parallel, feel hamstrings load, return by driving hips forward.",
          safety: "Never round lumbar spine. Start with empty bar to own the pattern.",
        },
      },
      {
        name: "Seated Leg Curl",
        image: "https://static.strengthlevel.com/images/illustrations/seated-leg-curl-1000x1000.jpg",
        steps: {
          setup: "Sit with pad on lower shins, back against pad, grab handles for stability.",
          execution: "Curl heels under seat as far as comfortable, squeeze hamstrings, return slowly.",
          safety: "Adjust so pivot aligns with knee joint. Avoid lifting hips off seat.",
        },
      },
      {
        name: "Reverse Lunge",
        image: "https://static.strengthlevel.com/images/illustrations/reverse-lunge-1000x1000.jpg",
        steps: {
          setup: "Stand tall, optional load at sides.",
          execution: "Step back into lunge, front thigh parallel, drive through front foot to return to standing.",
          safety: "Smaller knee stress than forward lunge for many athletes — keep torso stacked over hips.",
        },
      },
      {
        name: "Farmer's Walk",
        image: "https://static.strengthlevel.com/images/illustrations/farmers-walk-1000x1000.jpg",
        steps: {
          setup: "Heavy dumbbells or handles at sides, shoulders down, ribcage stacked over pelvis.",
          execution: "Walk controlled steps, maintaining posture and grip until distance or time goal.",
          safety: "Clear path. Set weights down with legs if grip fails — don't twist spine.",
        },
      },
      {
        name: "Swiss Ball Leg Curl",
        image: "https://static.strengthlevel.com/images/illustrations/lying-leg-curl-1000x1000.jpg",
        steps: {
          setup: "Lie on floor, heels on stability ball, hips bridged.",
          execution: "Roll ball in by bending knees, extend with control.",
          safety: "Keep hips elevated — don't let them crash down between reps.",
        },
        numberedSteps: [
          "Lie supine with calves on a stability ball and arms out for balance.",
          "Bridge hips until body forms a line from shoulders to heels.",
          "Curl the ball toward your glutes by bending the knees.",
          "Extend legs back to the bridge without dropping the hips.",
        ],
      },
      {
        name: "Single-Leg Romanian Deadlift",
        image: "https://static.strengthlevel.com/images/illustrations/stiff-leg-deadlift-1000x1000.jpg",
        steps: {
          setup: "Stand on one leg, soft knee, opposite leg trailing.",
          execution: "Hinge forward reaching dumbbells down, free leg extends back, stand tall.",
          safety: "Use free hand on wall for balance when learning.",
        },
        numberedSteps: [
          "Balance on one leg with a slight bend in the standing knee.",
          "Reach the floor by hinging at the hip while the free leg extends behind.",
          "Keep hips square to the floor — no opening toward the ceiling.",
          "Drive through the heel to return to standing, squeezing glute at the top.",
        ],
      },
      {
        name: "Slider Hamstring Curl",
        image: "https://static.strengthlevel.com/images/illustrations/nordic-hamstring-curl-1000x1000.jpg",
        steps: {
          setup: "Heels on sliders or socks on hard floor, hips bridged.",
          execution: "Extend legs out, pull heels back under hips using hamstrings.",
          safety: "Stop if you feel a pull behind the knee — reduce range.",
        },
        numberedSteps: [
          "Lie on your back and place heels on furniture sliders or a towel on a smooth floor.",
          "Lift hips into a bridge with glutes engaged.",
          "Slide heels away until legs are nearly straight but hips stay up.",
          "Drag heels back under the body using hamstrings and glutes together.",
        ],
      },
    ],
  },
  calves: {
    exercises: [
      {
        name: "Standing Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/standing-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Stand on a calf raise machine or step edge with balls of feet, heels hanging off.",
          execution: "Rise up onto your toes as high as possible. Pause at the top, then lower below the step level.",
          safety: "Use full range of motion. Don't bounce at the bottom — controlled stretch and contraction.",
        },
      },
      {
        name: "Seated Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/seated-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Sit in the seated calf raise machine. Place balls of feet on the platform, knees under pad.",
          execution: "Push through your toes to raise the weight. Squeeze at top, lower slowly for a deep stretch.",
          safety: "This targets the soleus. Use lighter weight with higher reps for best results.",
        },
      },
      {
        name: "Donkey Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/donkey-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Bend at hips resting forearms on a raised surface. Stand on a step edge, heels hanging.",
          execution: "Rise onto toes, squeezing calves hard at the top. Lower slowly below step level.",
          safety: "Keep your back flat. The bent position provides a greater stretch for the gastrocnemius.",
        },
      },
      {
        name: "Smith Machine Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/smith-machine-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Bar on traps as squat, balls of feet on plates or wedge, heels hanging off.",
          execution: "Rise maximally onto toes, pause, lower heels below platform for deep stretch.",
          safety: "Unlock machine correctly. Don't bounce — smooth reps protect Achilles.",
        },
      },
      {
        name: "Barbell Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/barbell-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Bar on back as squat, stand on step, feet hip-width, heels off edge.",
          execution: "Straight-leg calf raise through full range, 1–2 sec pause at top and bottom.",
          safety: "Use rack safeties. Reduce load if balance fails.",
        },
      },
      {
        name: "Leg Press Calf Press",
        image: "https://static.strengthlevel.com/images/illustrations/leg-press-1000x1000.jpg",
        steps: {
          setup: "High foot placement on platform, only balls of feet contact, heels free in space.",
          execution: "Press sled slightly unlocked, extend ankles to push platform, stretch calves at bottom safely.",
          safety: "Never lock knees fully under load. Use controlled range — avoid dangerous bottoming out.",
        },
      },
      {
        name: "Tempo Seated Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/seated-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Same seated calf setup — balls of feet on block, thighs under pad.",
          execution: "3-second lower, 2-second hold in stretch, explode up, 1-second squeeze at top.",
          safety: "Soleus-focused — higher reps, moderate weight. Stop if knee joint pinches.",
        },
      },
      {
        name: "Single-Leg Standing Calf Raise",
        image: "https://static.strengthlevel.com/images/illustrations/standing-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Stand on one leg on a step, heel hanging off, optional light support for balance.",
          execution: "Rise onto the ball of the foot, pause, lower past neutral for a stretch.",
          safety: "Don't bounce — smooth reps; switch legs each set or alternate.",
        },
        numberedSteps: [
          "Stand with the ball of one foot on a step and heel free in space.",
          "Use a fingertip on the wall for balance only if needed.",
          "Press through the big toe joint to lift as high as possible.",
          "Lower until you feel a strong stretch in the calf, then repeat all reps before switching.",
        ],
      },
      {
        name: "Tibialis Raise",
        image: "https://static.strengthlevel.com/images/illustrations/seated-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Stand with back against wall, feet slightly in front, heels on floor.",
          execution: "Lift toes toward shins, pause, lower with control for high reps.",
          safety: "Simple bodyweight — add band over toes later for progression.",
        },
        numberedSteps: [
          "Lean back against a wall with feet planted a foot-length away.",
          "Keep heels down and lift the fronts of both feet toward your shins.",
          "Pause briefly with toes elevated to feel the front of the lower leg work.",
          "Lower slowly and repeat for higher repetitions to build tibialis endurance.",
        ],
      },
      {
        name: "Jump Rope (Calf Emphasis)",
        image: "https://static.strengthlevel.com/images/illustrations/donkey-calf-raise-1000x1000.jpg",
        steps: {
          setup: "Short rope, elbows in, wrists doing the spin.",
          execution: "Small hops on the balls of feet, minimal knee bend, steady rhythm.",
          safety: "Land softly; stop if Achilles or shins flare up.",
        },
        numberedSteps: [
          "Size the rope so handles reach armpits when stepping on the center.",
          "Spin from the wrists with relaxed shoulders and a tall torso.",
          "Hop just high enough to clear the rope, landing on the forefoot.",
          "Keep ankles stiff like springs — let calves absorb each landing quietly.",
        ],
      },
    ],
  },
};

// Hotspot positions mapped to the anatomy images
export interface Hotspot {
  muscle: MuscleGroup;
  label: string;
  top: string;
  left: string;
  width: string;
  height: string;
}

/** Front view — male (image 4-male-front) */
export const maleFrontHotspots: Hotspot[] = [
  { muscle: "shoulders", label: "Shoulders", top: "15%", left: "11%", width: "18%", height: "8%" },
  { muscle: "shoulders", label: "Shoulders", top: "15%", left: "71%", width: "18%", height: "8%" },
  { muscle: "chest", label: "Chest", top: "22%", left: "27%", width: "46%", height: "10%" },
  { muscle: "biceps", label: "Biceps", top: "29%", left: "7%", width: "17%", height: "10%" },
  { muscle: "biceps", label: "Biceps", top: "29%", left: "76%", width: "17%", height: "10%" },
  { muscle: "abs", label: "Abs", top: "35%", left: "33%", width: "34%", height: "14%" },
  { muscle: "quads", label: "Quads", top: "51%", left: "20%", width: "24%", height: "17%" },
  { muscle: "quads", label: "Quads", top: "51%", left: "56%", width: "24%", height: "17%" },
];

/** Front view — female (image 2-female-front) */
export const femaleFrontHotspots: Hotspot[] = [
  { muscle: "shoulders", label: "Shoulders", top: "14%", left: "13%", width: "16%", height: "7%" },
  { muscle: "shoulders", label: "Shoulders", top: "14%", left: "71%", width: "16%", height: "7%" },
  { muscle: "chest", label: "Chest", top: "21%", left: "29%", width: "42%", height: "9%" },
  { muscle: "biceps", label: "Biceps", top: "27%", left: "9%", width: "15%", height: "9%" },
  { muscle: "biceps", label: "Biceps", top: "27%", left: "76%", width: "15%", height: "9%" },
  { muscle: "abs", label: "Abs", top: "32%", left: "35%", width: "30%", height: "13%" },
  { muscle: "quads", label: "Quads", top: "50%", left: "22%", width: "23%", height: "16%" },
  { muscle: "quads", label: "Quads", top: "50%", left: "55%", width: "23%", height: "16%" },
];

/** Back view — male (image 3-male-back) — hamstrings & calves */
export const maleBackHotspots: Hotspot[] = [
  { muscle: "shoulders", label: "Shoulders", top: "13%", left: "9%", width: "19%", height: "7%" },
  { muscle: "shoulders", label: "Shoulders", top: "13%", left: "72%", width: "19%", height: "7%" },
  { muscle: "back", label: "Back / Lats", top: "21%", left: "25%", width: "50%", height: "15%" },
  { muscle: "triceps", label: "Triceps", top: "27%", left: "7%", width: "16%", height: "10%" },
  { muscle: "triceps", label: "Triceps", top: "27%", left: "77%", width: "16%", height: "10%" },
  { muscle: "glutes", label: "Glutes", top: "39%", left: "27%", width: "46%", height: "11%" },
  { muscle: "hamstrings", label: "Hamstrings", top: "51%", left: "20%", width: "24%", height: "15%" },
  { muscle: "hamstrings", label: "Hamstrings", top: "51%", left: "56%", width: "24%", height: "15%" },
  { muscle: "calves", label: "Calves", top: "69%", left: "22%", width: "20%", height: "13%" },
  { muscle: "calves", label: "Calves", top: "69%", left: "58%", width: "20%", height: "13%" },
];

/** Back view — female (image 1-female-back) — hamstrings & calves */
export const femaleBackHotspots: Hotspot[] = [
  { muscle: "shoulders", label: "Shoulders", top: "12%", left: "11%", width: "17%", height: "7%" },
  { muscle: "shoulders", label: "Shoulders", top: "12%", left: "72%", width: "17%", height: "7%" },
  { muscle: "back", label: "Back / Lats", top: "20%", left: "27%", width: "46%", height: "14%" },
  { muscle: "triceps", label: "Triceps", top: "26%", left: "9%", width: "14%", height: "9%" },
  { muscle: "triceps", label: "Triceps", top: "26%", left: "77%", width: "14%", height: "9%" },
  { muscle: "glutes", label: "Glutes", top: "38%", left: "28%", width: "44%", height: "10%" },
  { muscle: "hamstrings", label: "Hamstrings", top: "50%", left: "21%", width: "23%", height: "14%" },
  { muscle: "hamstrings", label: "Hamstrings", top: "50%", left: "56%", width: "23%", height: "14%" },
  { muscle: "calves", label: "Calves", top: "68%", left: "23%", width: "19%", height: "13%" },
  { muscle: "calves", label: "Calves", top: "68%", left: "58%", width: "19%", height: "13%" },
];

export function getBodyHotspots(gender: "male" | "female", view: "front" | "back"): Hotspot[] {
  if (view === "front") {
    return gender === "female" ? femaleFrontHotspots : maleFrontHotspots;
  }
  return gender === "female" ? femaleBackHotspots : maleBackHotspots;
}

/** @deprecated use getBodyHotspots */
export const frontHotspots = maleFrontHotspots;
export const backHotspots = maleBackHotspots;
