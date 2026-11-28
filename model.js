const explorer = document.querySelector(".model-explorer");
const stage = explorer.querySelector(".model-stage");
const hotspots = explorer.querySelector(".model-hotspots");
const controls = explorer.querySelector(".explorer-controls");
const partButtons = [...controls.querySelectorAll("[data-part]")];
const reset = controls.querySelector(".model-reset");
const title = controls.querySelector(".part-summary h4");
const description = controls.querySelector(".part-summary p");

const parts = {
  scoop: ["Front scoop", "The scoop guides a loose coral fragment toward the collection basket."],
  basket: ["Collection basket", "The holes let water pass through while the basket holds the fragment during transport."],
  thrusters: ["Guarded thrusters", "The model shows two guarded thrusters. The current prototype uses a wired tether for operator commands."],
  camera: ["Underwater camera", "A front-facing camera would feed images to the laptop for the planned YOLO and DINOv2 pipeline."],
  flotation: ["Flotation covers", "Foam covers are intended to help balance the robot in the water."]
};

const photographedParts = {
  "laptop": [
    "Laptop controller",
    "The laptop runs the Python controller used to send commands during bench testing."
  ],
  "tether": [
    "USB tether",
    "The blue USB cable is the wired link from the laptop to the ESP32."
  ],
  "electronics": [
    "ESP32 and motor electronics",
    "The ESP32 receives commands from the laptop. The electronics beside it connect to the motors."
  ],
  "power": [
    "Battery packs",
    "These rechargeable packs supply power to the bench setup."
  ],
  "basket": [
    "Perforated tray",
    "The center tray is the area intended to hold a fragment. The holes allow water to pass through."
  ],
  "flotation": [
    "Side housings",
    "The white side housings are part of the printed body and are designed to accommodate flotation."
  ],
  "thrusters": [
    "Twin thrusters",
    "Two rear motor-and-propeller assemblies provide thrust. These are the assemblies visible on the bench build."
  ]
};
const showsPhoto = stage.querySelector("img").src.startsWith("data:");

function showPart(part) {
  const marker = hotspots.querySelector(`[data-part="${part}"]`);
  if (marker) {
    stage.style.setProperty("--zoom-x", marker.style.getPropertyValue("--x"));
    stage.style.setProperty("--zoom-y", marker.style.getPropertyValue("--y"));
  }

  const [name, detail] = part ? (showsPhoto ? photographedParts : parts)[part] : [showsPhoto ? "Full prototype" : "Full model", "Select a part to see how it fits into SEED."];
  title.textContent = name;
  description.textContent = detail;
  stage.classList.toggle("is-zoomed", Boolean(part));
  hotspots.hidden = Boolean(part);
  reset.setAttribute("aria-disabled", String(!part));
  for (const button of partButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.part === part));
  }
}

for (const button of explorer.querySelectorAll("[data-part]")) {
  button.addEventListener("click", () => {
    const part = button.dataset.part;
    if (hotspots.contains(button)) {
      partButtons.find((control) => control.dataset.part === part).focus({ preventScroll: true });
    }
    showPart(part);
  });
}
reset.addEventListener("click", () => showPart());
hotspots.hidden = false;
controls.hidden = false;
