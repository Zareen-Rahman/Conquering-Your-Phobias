const LOADING_DURATION_MS = 1600;
const fears = {
  spiders: {
    title: "Meet your spider",
    fact: "Most common house spiders are shy and help control insects. If you’re unsure what kind it is, give it space.",
    detail: "A tiny, eight-legged neighbor",
    icon: "🕸️"
  },
  heights: {
    title: "Explore a little height",
    fact: "Heights can feel scary because your body is designed to protect you from falling.",
    detail: "Your balance system is on high alert",
    icon: "🏔️"
  },
  needles: {
    title: "Meet the tiny needle",
    fact: "Needles are much smaller than they look, and the discomfort usually lasts only seconds.",
    detail: "One quick moment of courage",
    icon: "✚"
  },
  flying: {
    title: "Take a virtual flight",
    fact: "Commercial flying is exceptionally safe, and turbulence is usually uncomfortable—not dangerous.",
    detail: "Pilots train for every kind of motion",
    icon: "✈"
  },
  dogs: {
    title: "Meet a gentle dog",
    fact: "Dogs communicate clearly through relaxed posture, soft eyes, and a loose wagging tail.",
    detail: "Body language makes a big difference",
    icon: "🐕"
  },
  clowns: {
    title: "Meet a friendly clown",
    fact: "Fear of clowns is common and often comes from exaggerated faces that feel hard to read.",
    detail: "Familiarity can soften uncertainty",
    icon: "🎪"
  },
  darkness: {
    title: "Explore a gentle evening",
    fact: "Darkness itself isn’t dangerous—your brain just has less information and becomes more alert.",
    detail: "A dim room can feel safe",
    icon: "🌙"
  }
};

const prevalenceEstimates = {
  spiders: {
    label: "Fear of spiders",
    min: 2.7,
    max: 6.1,
    context: "Published estimates of arachnophobia; estimates vary across populations and definitions.",
    source: "Polák et al. (2022), BMC Psychiatry",
    url: "https://doi.org/10.1186/s12888-021-03672-7"
  },
  heights: {
    label: "Specific phobia: fear of heights",
    min: 4.9,
    max: 4.9,
    context: "NEMESIS survey of the Dutch general population, ages 18–65 (n = 7,076).",
    source: "Depla et al. (2008), Social Psychiatry and Psychiatric Epidemiology",
    url: "https://doi.org/10.1007/s00127-007-0291-z"
  }
};

const form = document.querySelector("#fear-form");
const input = document.querySelector("#fear-input");
const themeToggle = document.querySelector("#theme-toggle");
const appShell = document.querySelector("#app-shell");
const hero = document.querySelector("#hero");
const loadingScreen = document.querySelector("#loading-screen");
const experience = document.querySelector("#experience");
const slider = document.querySelector("#size-slider");
const fearArt = document.querySelector("#fear-art");
const artworkTemplates = {
  spiders: document.querySelector("#art-spiders"),
  heights: document.querySelector("#art-heights"),
  needles: document.querySelector("#art-needles"),
  flying: document.querySelector("#art-flying"),
  dogs: document.querySelector("#art-dogs"),
  clowns: document.querySelector("#art-clowns"),
  darkness: document.querySelector("#art-darkness"),
  generic: document.querySelector("#art-generic")
};
const artworkLabels = {
  spiders: "Simple green spider illustration without a face",
  heights: "Calm mountain lookout illustration",
  needles: "Soft-colored capped syringe illustration",
  flying: "Airplane flying among clouds illustration",
  dogs: "Calm dog silhouette illustration",
  clowns: "Circus hat and ruffle illustration",
  darkness: "Moonlit night with a small lamp illustration",
  generic: "Calm leaf illustration"
};
const spiderScenes = [
  {
    step: "SCENE 1 · ARRIVAL",
    image: "scene-arrival",
    imageLabel: "A quiet bathroom with a tiny spider on the wall",
    text: "Imagine a quiet house. You notice a tiny spider on the bathroom wall, a few steps away. You can stay exactly where you feel comfortable.",
    actions: [{ label: "Take a look from here", next: 1 }]
  },
  {
    step: "SCENE 2 · A FUN FACT",
    image: "scene-fact",
    imageLabel: "A small spider resting in a simple web",
    text: "Many common house spiders are shy and eat small insects. In this made-up scene, the little spider is simply staying still. There’s no need to rush.",
    actions: [
      { label: "Help it outside in our pretend scene", next: 2 },
      { label: "I’d rather ask someone to help", next: 3 }
    ]
  },
  {
    step: "SCENE 3 · YOUR CHOICE",
    image: "scene-cup-outside",
    imageLabel: "A cup and card beside an open window",
    text: "In our pretend scene, you choose to approach only when you feel ready, then gently guide the tiny spider outside with a cup and a stiff card. You can pause or stop at any point.",
    actions: [{ label: "Finish the scene", next: 4 }]
  },
  {
    step: "SCENE 3 · YOUR CHOICE",
    image: "scene-helper",
    imageLabel: "A trusted helper in the room",
    text: "You step out and ask someone you trust to help. In our pretend scene, they gently guide the spider outside while you wait somewhere comfortable.",
    actions: [{ label: "Finish the scene", next: 4 }]
  },
  {
    step: "SCENE COMPLETE",
    image: "scene-outdoors",
    imageLabel: "A small spider outside among leaves",
    text: "The spider is outside, and you handled the moment at your own pace. There’s no single right way to feel, and you can replay or leave the scene whenever you like.",
    actions: [{ label: "Play the scene again", next: 0 }]
  },
  {
    step: "SCENE PAUSED",
    image: "scene-pause",
    imageLabel: "A quiet room with an open doorway",
    text: "You chose to stop here, and that’s okay. You can return to the scene whenever you feel ready.",
    actions: [{ label: "Start again", next: 0 }]
  }
];
const roleplayScenarios = {
  spiders: {
    title: "A little visitor at home",
    image: "scene-arrival",
    safety: "This is an imaginary practice scene. If you see a real spider and feel unsure, keep your distance and ask someone you trust for help.",
    scenes: spiderScenes
  },
  heights: {
    title: "A view from a safe place",
    image: "scene-heights",
    imageLabel: "A quiet mountain view through a wide window",
    safety: "This is only an imaginary scene. Stay on safe, level ground in real life; you never need to approach an edge or climb.",
    scenes: [
      {
        step: "SCENE 1 · ARRIVAL",
        text: "Imagine arriving at a quiet visitor center with a wide window looking out at distant hills. You’re inside, both feet on the floor, and there’s no need to go anywhere.",
        actions: [{ label: "Look at the hills from here", next: 1 }]
      },
      {
        step: "SCENE 2 · YOUR CHOICE",
        image: "scene-heights-window",
        imageLabel: "Distant hills framed by a broad visitor-center window",
        text: "The view is still there whenever you want to notice it. You can stay by the window, look at something in the room, or take a break.",
        actions: [
          { label: "Stay by the window", next: 2 },
          { label: "Choose a quiet seat instead", next: 3 }
        ]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-heights-view",
        imageLabel: "A peaceful view of hills from a safe indoor seat",
        text: "You enjoyed the view from the place that felt right for you. There was no pressure to move closer. You can replay this imagined visit or head home.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-heights-seat",
        imageLabel: "A comfortable chair inside the visitor center",
        text: "You chose a comfortable seat and let the view stay in the background. Taking a gentler route is a choice you’re allowed to make.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE PAUSED",
        image: "scene-heights-pause",
        imageLabel: "A quiet visitor-center room with a closed book",
        text: "You chose to pause here. Stay somewhere comfortable and return only if you want to.",
        actions: [{ label: "Start again", next: 0 }]
      }
    ]
  },
  needles: {
    title: "A calm clinic visit",
    image: "scene-needles",
    imageLabel: "A calm clinic room with a covered tray and a plant",
    safety: "This is an imaginary scene, not medical advice. For real medical questions or needle worries, talk with a qualified healthcare professional; never handle medical equipment yourself.",
    scenes: [
      {
        step: "SCENE 1 · ARRIVAL",
        text: "Imagine sitting in a calm clinic waiting room. There’s a plant by the window and a friendly staff member nearby. Nothing is happening yet, and you can take your time.",
        actions: [{ label: "Notice the calm room", next: 1 }]
      },
      {
        step: "SCENE 2 · YOUR CHOICE",
        image: "scene-needles-question",
        imageLabel: "A patient clinician answering a question in a calm room",
        text: "In this made-up visit, you can ask questions before deciding what you need. You can also ask someone you trust to stay with you.",
        actions: [
          { label: "Imagine asking a question", next: 2 },
          { label: "Imagine bringing a support person", next: 3 }
        ]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-needles-plan",
        imageLabel: "A simple care plan and a glass of water on a desk",
        text: "You asked what you needed to know and took a moment to breathe. The next step is always a conversation with your care team—you’re allowed to speak up.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-needles-support",
        imageLabel: "A trusted support person sitting beside a patient",
        text: "You pictured having someone supportive beside you. You can decide what feels manageable with your healthcare professional, one step at a time.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE PAUSED",
        image: "scene-needles-pause",
        imageLabel: "A calm clinic waiting room with an open book",
        text: "You chose to pause here. That’s okay. Return to this imaginary visit whenever you feel ready.",
        actions: [{ label: "Start again", next: 0 }]
      }
    ]
  },
  flying: {
    title: "A flight from your seat",
    image: "scene-flying",
    imageLabel: "A passenger seated inside a plane at the gate",
    safety: "This is an imaginary practice flight. You can pause or stop at any time; you never need to take a real flight to finish the scene.",
    scenes: [
      {
        step: "SCENE 1 · SETTLING IN",
        visualLabel: "AT THE GATE",
        text: "Imagine you’re sitting in your seat inside a plane at the gate. You can see the seat in front of you, the aisle, and a small window. The plane is parked. Notice how the seat supports you and take all the time you need.",
        actions: [{ label: "Notice my seat and the cabin", next: 1 }]
      },
      {
        step: "SCENE 2 · TAXIING",
        image: "scene-flying-clouds",
        visualLabel: "TAXIING",
        imageLabel: "The view from an airplane seat as the plane taxis",
        text: "The cabin door is closed, and the plane begins moving slowly away from the gate. You might notice a low engine sound and gentle movement under your seat. You can focus on the cabin or imagine the next part of the trip.",
        actions: [
          { label: "Imagine taxiing toward the runway", next: 2 },
          { label: "Focus on familiar things in the cabin", next: 4 }
        ]
      },
      {
        step: "SCENE 3 · A FUN FACT",
        image: "scene-flying-clouds",
        visualLabel: "DID YOU KNOW?",
        imageLabel: "A view of soft clouds from an airplane window",
        text: "Fun fact: Airplane wings are designed to flex a little in flight. That built-in flexibility helps them handle changing forces in the air.",
        actions: [{ label: "Continue to takeoff", next: 3 }]
      },
      {
        step: "SCENE 4 · TAKEOFF",
        image: "scene-flying-seat",
        visualLabel: "TAKEOFF",
        imageLabel: "A plane flying above soft clouds",
        text: "In your imagination, the plane speeds up and lifts into the air. You may hear a louder engine and feel yourself gently pressed back into the seat. These sensations can feel intense; notice the seat beneath you and remember you can pause this scene.",
        actions: [{ label: "Continue to cruising", next: 5 }]
      },
      {
        step: "SCENE 4 · FIND AN ANCHOR",
        image: "scene-flying-lounge",
        visualLabel: "FINDING AN ANCHOR",
        imageLabel: "A passenger seated beside a book on an airplane tray table",
        text: "While the plane moves, let your attention rest on something familiar inside the cabin: the shape of the seat, a book on the fold-down tray, or a trusted person beside you. You can take this one moment at a time.",
        actions: [{ label: "Continue to cruising", next: 5 }]
      },
      {
        step: "SCENE 5 · CRUISING",
        image: "scene-flying-turbulence",
        visualLabel: "A LITTLE BUMP",
        imageLabel: "A passenger in their seat as the plane cruises above the clouds",
        text: "The plane is now cruising above the clouds. Imagine a small, brief bump, then a return to steady movement. A change in motion can feel unsettling; you can notice your reaction without needing to do anything about it right away.",
        actions: [
          { label: "Look out at the clouds", next: 6 },
          { label: "Focus on my seat and breathing", next: 7 }
        ]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-flying-cruise",
        visualLabel: "ABOVE THE CLOUDS",
        imageLabel: "Soft clouds seen through an airplane window from the cabin",
        text: "You stayed with the imagined flight and watched the clouds from your seat. Whatever feelings came up, you moved through this moment at your own pace.",
        actions: [{ label: "Replay the flight", next: 0 }]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-flying-cabin",
        visualLabel: "STEADY BREATH",
        imageLabel: "A calm airplane cabin with a passenger resting in their seat",
        text: "You focused on the support of your seat and took a slow breath while the plane continued its imagined journey. You can replay the flight, or stop here.",
        actions: [{ label: "Replay the flight", next: 0 }]
      },
      {
        step: "SCENE PAUSED",
        image: "scene-flying-pause",
        visualLabel: "PAUSE ANYTIME",
        imageLabel: "A passenger pausing in their airplane seat",
        text: "You chose to pause the imagined flight. You’re in control of the scene and can return whenever you want.",
        actions: [{ label: "Start the flight again", next: 0 }]
      }
    ]
  },
  dogs: {
    title: "A dog at a comfortable distance",
    image: "scene-dogs",
    imageLabel: "A relaxed dog beside its handler in a leafy park",
    safety: "This is an imaginary scene. In real life, give unfamiliar dogs space and don’t approach or touch one without clear permission from its handler.",
    scenes: [
      {
        step: "SCENE 1 · ARRIVAL",
        text: "Imagine sitting on a park bench. Across the path, a calm dog is resting beside its handler on a leash. You have plenty of space and can stay right where you are.",
        actions: [{ label: "Notice the dog from here", next: 1 }]
      },
      {
        step: "SCENE 2 · YOUR CHOICE",
        image: "scene-dogs-bench",
        imageLabel: "A calm dog resting beside its handler across a park path",
        text: "The handler keeps the dog nearby. You can watch from the bench, focus on the trees, or imagine leaving with someone you trust.",
        actions: [
          { label: "Stay on the bench", next: 2 },
          { label: "Imagine walking away with my companion", next: 3 }
        ]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-dogs-watch",
        imageLabel: "A person sitting on a bench watching a dog from a comfortable distance",
        text: "You watched from a distance that felt comfortable. The dog stayed with its handler, and you didn’t need to interact.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-dogs-leave",
        imageLabel: "A person walking with a companion along a leafy park path",
        text: "You chose to leave with your companion. Not approaching is a perfectly good choice, and you stayed in control of the scene.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE PAUSED",
        image: "scene-dogs-pause",
        imageLabel: "A peaceful empty park bench beneath a tree",
        text: "You chose to pause here. You can stop for now and return only if you want to.",
        actions: [{ label: "Start again", next: 0 }]
      }
    ]
  },
  clowns: {
    title: "A quiet moment at the theater",
    image: "scene-clowns",
    imageLabel: "A friendly performer on a distant theater stage",
    safety: "This is an imaginary scene. You never have to approach or interact with a performer; choose the distance and pace that feel right for you.",
    scenes: [
      {
        step: "SCENE 1 · ARRIVAL",
        text: "Imagine sitting near the back of a small theater before a show. The lights are warm, the exit is easy to find, and a friendly performer is far away on stage.",
        actions: [{ label: "Look at the stage from here", next: 1 }]
      },
      {
        step: "SCENE 2 · YOUR CHOICE",
        image: "scene-clowns-stage",
        imageLabel: "A distant performer on a warmly lit theater stage",
        text: "You can keep your seat, look at the stage decorations instead, or imagine stepping into the quiet lobby. You decide what happens next.",
        actions: [
          { label: "Stay in my seat", next: 2 },
          { label: "Take a break in the lobby", next: 3 }
        ]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-clowns-seat",
        imageLabel: "A quiet theater seat near the back of the room",
        text: "You watched from the back of the theater, at a distance you chose. You can end the imagined show whenever you like.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-clowns-lobby",
        imageLabel: "A calm theater lobby with a comfortable chair",
        text: "You took a quiet break in the lobby. You were in charge of the scene the whole time.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE PAUSED",
        image: "scene-clowns-pause",
        imageLabel: "A quiet theater lobby with the exit clearly visible",
        text: "You chose to pause here. That’s okay; you can return to the imaginary theater another time.",
        actions: [{ label: "Start again", next: 0 }]
      }
    ]
  },
  darkness: {
    title: "A cozy evening with the light on",
    image: "scene-darkness",
    imageLabel: "A cozy bedroom with a glowing lamp and moonlit window",
    safety: "This is an imaginary scene. Keep your room as bright as you like in real life; there’s no need to turn off lights or do anything that feels uncomfortable.",
    scenes: [
      {
        step: "SCENE 1 · ARRIVAL",
        text: "Imagine settling into a cozy room in the evening. A warm lamp is on, the door is open, and you can see familiar things around you.",
        actions: [{ label: "Notice the warm light", next: 1 }]
      },
      {
        step: "SCENE 2 · YOUR CHOICE",
        image: "scene-darkness-room",
        imageLabel: "A warm lamp lighting a familiar room at night",
        text: "The lamp can stay on for the whole scene. You might notice the soft glow, look toward the moonlit window, or pause whenever you choose.",
        actions: [
          { label: "Stay with the lamp on", next: 2 },
          { label: "Imagine a night-light nearby", next: 3 }
        ]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-darkness-cozy",
        imageLabel: "A cozy, softly lit room with familiar books and a lamp",
        text: "You spent a quiet moment with the lamp on and familiar things in view. The scene ends gently, with the room still feeling like yours.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE COMPLETE",
        image: "scene-darkness-nightlight",
        imageLabel: "A small night-light glowing beside a comfortable bed",
        text: "You pictured a soft night-light and kept the room comfortable. You can choose as much light as you want.",
        actions: [{ label: "Replay the scene", next: 0 }]
      },
      {
        step: "SCENE PAUSED",
        image: "scene-darkness-pause",
        imageLabel: "A familiar room with the main light still on",
        text: "You chose to pause here. Keep the lights however you like, and return only if you want to.",
        actions: [{ label: "Start again", next: 0 }]
      }
    ]
  }
};
const calmButton = document.querySelector("#calm-button");
const calmText = document.querySelector("#calm-text");
const soundButton = document.querySelector("#sound-button");
const practiceRoleplay = document.querySelector("#practice-roleplay");
const roleplayHeading = document.querySelector("#roleplay-heading");
const roleplayStep = document.querySelector("#roleplay-step");
const roleplayViewTag = document.querySelector("#roleplay-view-tag");
const roleplayText = document.querySelector("#roleplay-text");
const roleplayIllustration = document.querySelector("#roleplay-illustration");
const airplaneCabinIllustration = document.querySelector("#airplane-cabin-illustration");
const roleplayActions = document.querySelector("#roleplay-actions");
const roleplayPause = document.querySelector("#roleplay-pause");
const roleplayEnd = document.querySelector("#roleplay-end");
const roleplaySafety = document.querySelector("#roleplay-safety");
const prevalenceTitle = document.querySelector("#prevalence-title");
const prevalenceChart = document.querySelector("#prevalence-chart");
const prevalenceFill = document.querySelector("#prevalence-fill");
const prevalenceValue = document.querySelector("#prevalence-value");
const prevalenceContext = document.querySelector("#prevalence-context");
const prevalenceSource = document.querySelector("#prevalence-source");
const prevalenceCaveat = document.querySelector("#prevalence-caveat");
let activeScenario = roleplayScenarios.spiders;
let roleplayIndex = 0;
let roleplayPaused = false;

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.querySelector(".theme-toggle-icon").textContent = isDark ? "☀" : "☾";
  themeToggle.querySelector(".theme-toggle-label").textContent = isDark ? "Light mode" : "Dark mode";
});

function findFear(value) {
  const normalized = value.toLowerCase().trim();
  if (normalized.includes("spider")) return "spiders";
  if (normalized.includes("height") || normalized.includes("acrophobia")) return "heights";
  if (normalized.includes("needle") || normalized.includes("syringe") || normalized.includes("injection")) return "needles";
  if (normalized.includes("fly") || normalized.includes("plane") || normalized.includes("flight")) return "flying";
  if (normalized.includes("dog") || normalized.includes("puppy")) return "dogs";
  if (normalized.includes("clown")) return "clowns";
  if (normalized.includes("dark") || normalized.includes("night")) return "darkness";
  return null;
}

function getFallback(value) {
  const clean = value.trim() || "This fear";
  const label = clean.charAt(0).toUpperCase() + clean.slice(1);
  return {
    title: `Explore ${label.toLowerCase()} safely`,
    fact: "Fear often grows in uncertainty. Learning one small fact can help make the unknown feel manageable.",
    detail: "A little knowledge creates space",
    icon: "🌱"
  };
}

function updatePrevalence(value) {
  const key = findFear(value);
  const estimate = key ? prevalenceEstimates[key] : null;

  prevalenceTitle.textContent = estimate?.label || `Fear of ${value.trim()}`;
  if (!estimate) {
    prevalenceChart.hidden = true;
    prevalenceContext.textContent = "No cited prevalence estimate is available for this fear yet.";
    prevalenceSource.hidden = true;
    prevalenceCaveat.textContent = "Available studies do not cover every fear or population.";
    return;
  }

  prevalenceChart.hidden = false;
  prevalenceChart.setAttribute(
    "aria-label",
    `${estimate.label}: ${estimate.min === estimate.max ? estimate.min : `${estimate.min} to ${estimate.max}`} percent`
  );
  prevalenceFill.style.left = "0";
  prevalenceFill.style.width = `${(estimate.max / 30) * 100}%`;
  const rangeStart = (estimate.min / estimate.max) * 100;
  prevalenceFill.style.background = estimate.min === estimate.max
    ? "#819985"
    : `linear-gradient(to right, #819985 0 ${rangeStart}%, #b3c2b0 ${rangeStart}% 100%)`;
  prevalenceValue.textContent = estimate.min === estimate.max
    ? `${estimate.max}%`
    : `${estimate.min}–${estimate.max}%`;
  prevalenceContext.textContent = estimate.context;
  prevalenceSource.href = estimate.url;
  prevalenceSource.textContent = estimate.source;
  prevalenceSource.hidden = false;
  prevalenceCaveat.textContent = "Published estimates vary by study and definition; they are not worldwide rates.";
}

function updateArtwork(key) {
  const artworkKey = key || "generic";
  fearArt.replaceChildren(artworkTemplates[artworkKey].content.cloneNode(true));
  fearArt.setAttribute("aria-label", artworkLabels[artworkKey]);
}

function renderRoleplay() {
  const scene = activeScenario.scenes[roleplayIndex];
  const image = scene.image || activeScenario.image;
  if (activeScenario === roleplayScenarios.flying) {
    if (image === "scene-flying-seat" || image === "scene-flying-lounge") {
      const imageTemplate = document.querySelector(`#${image}`);
      if (!imageTemplate) throw new Error(`Missing flight scene: ${image}`);
      roleplayIllustration.replaceChildren(imageTemplate.content.cloneNode(true));
    } else {
      const illustration = airplaneCabinIllustration.content.cloneNode(true);
      const sceneArtwork = illustration.querySelectorAll(`[data-flight-scene="${image}"]`);
      if (!sceneArtwork.length) throw new Error(`Missing airplane illustration for ${image}`);
      sceneArtwork.forEach((element) => element.setAttribute("display", "inline"));
      roleplayIllustration.replaceChildren(illustration);
    }
  } else {
    const imageTemplate = document.querySelector(`#${image}`);
    roleplayIllustration.replaceChildren(imageTemplate.content.cloneNode(true));
  }
  roleplayIllustration.setAttribute("aria-label", scene.imageLabel || activeScenario.imageLabel);
  roleplayViewTag.textContent = scene.visualLabel || "YOUR POV";
  roleplayHeading.textContent = activeScenario.title;
  roleplayStep.textContent = scene.step;
  roleplayText.textContent = roleplayPaused
    ? "Paused. Take your time; continue only if and when you want to."
    : scene.text;
  roleplayPause.textContent = roleplayPaused ? "Resume" : "Pause";
  roleplayPause.setAttribute("aria-pressed", String(roleplayPaused));
  const sceneFinished = scene.step.startsWith("SCENE COMPLETE") || scene.step.startsWith("SCENE PAUSED");
  roleplayPause.hidden = sceneFinished;
  roleplayEnd.hidden = sceneFinished;
  roleplaySafety.textContent = activeScenario.safety;
  roleplayActions.replaceChildren();

  if (!roleplayPaused) {
    scene.actions.forEach((action) => {
      const button = document.createElement("button");
      button.className = "roleplay-choice";
      button.type = "button";
      button.textContent = action.label;
      button.addEventListener("click", () => {
        roleplayIndex = action.next;
        renderRoleplay();
      });
      roleplayActions.append(button);
    });
  }
}

updateArtwork("spiders");
renderRoleplay();
updatePrevalence("spiders");

function updateExperience(value) {
  const key = findFear(value);
  const data = key ? fears[key] : getFallback(value);

  updateArtwork(key);
  activeScenario = key ? roleplayScenarios[key] : null;
  practiceRoleplay.hidden = !activeScenario;
  document.body.classList.toggle("roleplay-open", Boolean(activeScenario));
  if (activeScenario) {
    roleplayIndex = 0;
    roleplayPaused = false;
    renderRoleplay();
  }
  document.querySelector("#fear-title").textContent = data.title;
  document.querySelector("#fact-text").textContent = data.fact;
  document.querySelector("#fact-detail").textContent = data.detail;
  document.querySelector("#fact-icon").textContent = data.icon;
  updatePrevalence(value);
  experience.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function startExperience(value) {
  hero.hidden = true;
  experience.hidden = true;
  loadingScreen.hidden = false;
  input.blur();

  window.setTimeout(() => {
    loadingScreen.hidden = true;
    appShell.classList.remove("landing");
    experience.hidden = false;
    updateExperience(value);
  }, LOADING_DURATION_MS);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (input.value.trim()) startExperience(input.value.trim());
});

document.querySelectorAll("[data-fear]").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.fear;
    startExperience(button.dataset.fear);
  });
});

roleplayPause.addEventListener("click", () => {
  roleplayPaused = !roleplayPaused;
  renderRoleplay();
});

roleplayEnd.addEventListener("click", () => {
  roleplayIndex = activeScenario.scenes.length - 1;
  roleplayPaused = false;
  renderRoleplay();
});

slider.addEventListener("input", () => {
  const value = Number(slider.value);
  fearArt.style.setProperty("--size", (value / 100).toString());
  document.querySelector("#size-value").textContent =
    value < 60 ? "Extra small" : value < 82 ? "Getting smaller" : "Friendly size";
});

calmButton.addEventListener("click", () => {
  calmButton.classList.add("active");
  calmText.textContent = "Breathe in… and out";
  window.setTimeout(() => {
    calmButton.classList.remove("active");
    calmText.textContent = "Take another calm breath";
  }, 4000);
});

soundButton.addEventListener("click", () => {
  soundButton.classList.toggle("muted");
  const muted = soundButton.classList.contains("muted");
  soundButton.setAttribute("aria-label", muted ? "Turn gentle sounds on" : "Mute gentle sounds");
});
