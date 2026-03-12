import { ImageHub } from "./help_classes/image-hub.js";
import { World } from "../models/world.class.js";

let canvas;
let world;
let keyboard = new Keyboard();

function init() {
  canvas = document.getElementById("canvas");
  world = new World(canvas, keyboard);
  console.log("my char is", world.character);
}

init();

